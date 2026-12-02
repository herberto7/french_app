/* Vocabulary shares recall history between EN and RO in the same direction. */
const DAY=86400000, REVIEW_DAYS=[0,1,3,7,14,30,90];
const skillKey=(id,d)=>'v:'+id+':'+(['fe','fr','r'].includes(d)?'r':'p');
const wordKey=k=>k.startsWith('v:')?k.slice(0,k.lastIndexOf(':')):k;
const otherSkill=k=>k.slice(0,-1)+(k.endsWith(':r')?'p':'r');
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function migrateProgress(input, now=Date.now()){
  const s={...input,cards:{},version:2}, groups=new Map();
  for(const [key,c] of Object.entries(input.cards||{})){
    if(!c||!['level','miss','tries','due'].every(k=>Number.isFinite(c[k])))continue;
    const m=key.match(/^v:(.+):(fe|fr|ef|rf)$/);
    if(!m){s.cards[key]={...c,updated:Number.isFinite(c.updated)?c.updated:Math.max(0,c.due-DAY)};continue}
    const k=skillKey(m[1],m[2]);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(c);
  }
  for(const [k,cs] of groups){
    if(s.cards[k])continue;
    const best=cs.reduce((a,b)=>b.level>a.level||(b.level===a.level&&b.due>a.due)?b:a);
    s.cards[k]={level:best.level,miss:cs.reduce((n,c)=>n+c.miss,0),tries:cs.reduce((n,c)=>n+c.tries,0),due:best.level>0?Math.max(best.due,now+DAY):Math.min(best.due,now),updated:Math.max(0,...cs.map(c=>c.due-([0,10,1440,4320,10080,43200,86400][c.level]||2)*60000))};
  }
  return s;
}
function mergeProgress(a,b){
  const out={...a,cards:{...a.cards},version:2};
  for(const [k,c] of Object.entries(b.cards||{})){const old=out.cards[k];if(!old||(c.updated||0)>(old.updated||0)||((c.updated||0)===(old.updated||0)&&c.tries>old.tries))out.cards[k]={...c};}
  return out;
}
function recomputeTotals(s){const cs=Object.values(s.cards);s.total=cs.reduce((n,c)=>n+(c.tries||0),0);s.right=cs.reduce((n,c)=>n+Math.max(0,(c.tries||0)-(c.miss||0)),0);}
function reviewCount(s){const day=todayKey();return Object.entries(s.cards).reduce((n,[k,c])=>n+(k.startsWith('v:')&&c.reviewDate===day?(c.reviewCount||0):0),0);}
const retryQueue=new Map(),retried=new Set();
let previousWord=null,smartNew=0,smartReview=0;
function chooseCard(p,mode,s,session,ratio,limit){
  const now=Date.now(),c=x=>s.cards[x.key],v=x=>x.key.startsWith('v:'),w=x=>wordKey(x.key);
  const unique=new Map();for(const x of p){if(!unique.has(x.key)||Math.random()<0.5)unique.set(x.key,x)}p=[...unique.values()];
  if(mode==='mistakes')p=p.filter(x=>c(x)&&c(x).miss>0&&c(x).level<3);
  if(mode==='new')p=p.filter(x=>!c(x));
  if(!p.length)return null;
  if(p.length>1)p=p.filter(x=>w(x)!==previousWord);
  if(!p.length)return null;
  const pick=xs=>xs[Math.floor(Math.random()*xs.length)];
  if(mode!=='smart'){const x=pick(p);return {...x,kind:c(x)||(v(x)&&s.cards[otherSkill(x.key)])?'review':'new'};}
  const fresh=p.filter(x=>!c(x)&&(!v(x)||!s.cards[otherSkill(x.key)]));
  const due=p.filter(x=>{const own=c(x),other=v(x)&&s.cards[otherSkill(x.key)];return own?own.due<=now||(retryQueue.has(x.key)&&!retried.has(x.key)&&session>=retryQueue.get(x.key)):other&&((other.updated||0)+DAY<=now);});
  const allowed=!p.some(v)||reviewCount(s)<limit;
  const reviews=allowed?due:[];
  if(!fresh.length&&!reviews.length)return null;
  const wantNew=fresh.length&&(!reviews.length||((smartNew+smartReview+1)*ratio/100>smartNew));
  let x;if(wantNew){const shortlist=fresh.slice(0,80);x=pick(shortlist);return {...x,kind:'new',smart:true};}
  const eligible=reviews.sort((a,b)=>(c(a)?.due||0)-(c(b)?.due||0)).slice(0,40);x=pick(eligible);return {...x,kind:'review',smart:true};
}
function recordCard(s,q,ok,session,now=Date.now()){
  const old=s.cards[q.key],c={...(old||{level:0,miss:0,tries:0,due:0})};
  c.tries++;if(ok)c.level=Math.min(6,c.level+1);else{c.level=Math.max(0,c.level-1);c.miss++;}
  c.due=now+DAY*(ok?REVIEW_DAYS[c.level]:1);c.updated=Math.max(now,(c.updated||0)+1);
  if(q.key.startsWith('v:')&&q.kind==='review'){const day=todayKey();c.reviewCount=c.reviewDate===day?(c.reviewCount||0)+1:1;c.reviewDate=day;}
  if(ok)retryQueue.delete(q.key);else if(retryQueue.has(q.key)){retried.add(q.key);retryQueue.delete(q.key);}else if(!retried.has(q.key))retryQueue.set(q.key,session+11);
  s.cards[q.key]=c;if(q.smart){if(q.kind==='new')smartNew++;else smartReview++;}
  recomputeTotals(s);return old?{...old}:null;
}
