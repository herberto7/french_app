(()=>{
const configKey='recall-cloud-config',sessionKey='recall-cloud-session',ownerKey='recall-progress-owner';
const project={url:"https://rlbqvhvspnegjjdeckxk.supabase.co",key:"sb_publishable_EgPodmw5PpC_rfIYAlutmA_2-yhbYOB"};
let cfg={...project,email:''},auth=null,busy=false,queued=false,timer=null;
try{const old=JSON.parse(localStorage.getItem(configKey)||'{}');cfg.email=old.email||'';if(old.url===project.url)auth=JSON.parse(localStorage.getItem(sessionKey)||'null')}catch{}
const status=t=>{ $('syncstatus').textContent=t; const b=$('cloudbadge');if(b)b.textContent=t; };
$('syncurl').value=cfg.url;$('synckey').value=cfg.key;$('syncemail').value=cfg.email||'';
function persist(){localStorage.setItem(configKey,JSON.stringify(cfg));if(auth)localStorage.setItem(sessionKey,JSON.stringify(auth));else localStorage.removeItem(sessionKey)}
function bindAccount(a){const id=a?.user?.id;if(!id)throw Error('No account ID returned');const owner=localStorage.getItem(ownerKey);if(owner&&owner!==id&&Object.keys(state.cards).length)throw Error('This device contains another account’s progress. Export it, sign out, and reset local progress before switching accounts.');localStorage.setItem(ownerKey,id)}
async function request(path,method='GET',body,token){
 const res=await fetch(project.url+path,{method,headers:{apikey:project.key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 if(!res.ok){let msg;try{const j=await res.json();msg=j.message||j.msg||j.error_description||j.error}catch{}throw Error(msg||'HTTP '+res.status)}
 return res.status===204?null:res.json().catch(()=>null);
}
async function token(){if(!auth)throw Error('Sign in first');if((auth.expires_at||0)<Date.now()/1000+90){const refreshed=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:auth.refresh_token});bindAccount(refreshed);auth=refreshed;persist()}return auth.access_token}
async function sync(){
 if(!auth)return;if(busy){queued=true;return}busy=true;status('Synchronising…');
 try{
 const t=await token();bindAccount(auth);const snapshot={...state.cards},keys=Object.keys(snapshot);
 for(let i=0;i<keys.length;i+=200){const payload=Object.fromEntries(keys.slice(i,i+200).map(k=>[k,snapshot[k]]));await request('/rest/v1/rpc/merge_recall_cards','POST',{payload},t)}
 const remote={cards:{}};let offset=0;
 for(;;){const rows=await request('/rest/v1/recall_cards?select=card_key,card&order=card_key&limit=200&offset='+offset,'GET',undefined,t);if(!Array.isArray(rows))throw Error('Invalid server response');for(const row of rows)remote.cards[row.card_key]=row.card;if(rows.length<200)break;offset+=rows.length}
 state=mergeProgress(state,remote);recomputeTotals(state);localStorage.setItem('french-recall-v1',JSON.stringify(state));stats();if(page==='library')renderLibrary();status('Synced · '+Object.keys(remote.cards).length+' skills · '+new Date().toLocaleTimeString());
 }catch(e){status('Sync failed — local progress retained. '+e.message)}finally{busy=false;if(queued){queued=false;clearTimeout(timer);timer=setTimeout(sync,1000)}}
}
window.cloudLinked=()=>!!auth;
window.queueProgressSync=()=>{if(auth){clearTimeout(timer);timer=setTimeout(sync,700)}};
async function credentials(signup){
 if(busy)return;if(auth){status('Already signed in.');return}
 const email=$('syncemail').value.trim(),password=$('syncpassword').value;
 if(!email||!password){status('Enter your email and password.');return}
 if(signup&&password.length<8){status('Use at least 8 characters.');return}
 if(Object.keys(state.cards).length&&!confirm('Merge this device’s local study history into this account?'))return;
 busy=true;status(signup?'Creating account…':'Signing in…');
 try{
 cfg.email=email;
 const response=await request(signup?'/auth/v1/signup':'/auth/v1/token?grant_type=password','POST',{email,password});
 $('syncpassword').value='';
 if(!response?.access_token){persist();status('Account request sent. Confirm your email if required, then sign in.');return}
 bindAccount(response);auth=response;persist();status('Signed in.');queued=true;
 }catch(e){status(e.message)}finally{busy=false;if(queued){queued=false;await sync()}}
}
$('signin').onclick=()=>credentials(false);
$('signup').onclick=()=>credentials(true);
$('syncnow').onclick=()=>auth?sync():status('Sign in first.');
$('signout').onclick=async()=>{if(busy)return;if(!confirm('Sign out? Local history remains on this device.'))return;clearTimeout(timer);auth=null;persist();status('Signed out. Local history retained.')};
window.addEventListener('online',sync);window.addEventListener('focus',sync);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync()});setInterval(()=>{if(document.visibilityState==='visible')sync()},30000);
if(auth)sync();else status('Not signed in · progress saved on this device only');
})();