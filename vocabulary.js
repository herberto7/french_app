// Stable card IDs: never renumber existing entries. Edit translations or append new IDs.
const WORDS = [
  [
    "être",
    "to be",
    "a fi",
    1,
    "core"
  ],
  [
    "avoir",
    "to have",
    "a avea",
    4,
    "core"
  ],
  [
    "faire",
    "to do",
    "a face",
    16,
    "core"
  ],
  [
    "dire",
    "to say",
    "a spune",
    24,
    "core"
  ],
  [
    "pouvoir",
    "to can",
    "a putea",
    25,
    "core"
  ],
  [
    "aller",
    "to go",
    "a merge",
    26,
    "core"
  ],
  [
    "voir",
    "to see",
    "a vedea",
    28,
    "core"
  ],
  [
    "mais",
    "but",
    "dar",
    29,
    "core"
  ],
  [
    "bien",
    "well",
    "bine",
    32,
    "core"
  ],
  [
    "tout",
    "all",
    "tot",
    33,
    "core"
  ],
  [
    "plus",
    "more",
    "mai mult",
    34,
    "core"
  ],
  [
    "savoir",
    "to know (a fact)",
    "a ști",
    37,
    "core"
  ],
  [
    "vouloir",
    "to want",
    "a vrea",
    40,
    "core"
  ],
  [
    "avec",
    "with",
    "cu",
    41,
    "core"
  ],
  [
    "devoir",
    "to must",
    "a trebui",
    49,
    "core"
  ],
  [
    "prendre",
    "to take",
    "a lua",
    50,
    "core"
  ],
  [
    "venir",
    "to come",
    "a veni",
    52,
    "core"
  ],
  [
    "parler",
    "to speak",
    "a vorbi",
    54,
    "core"
  ],
  [
    "très",
    "very",
    "foarte",
    58,
    "core"
  ],
  [
    "alors",
    "so / then (consequence)",
    "atunci / așadar",
    60,
    "knowt"
  ],
  [
    "rien",
    "nothing",
    "nimic",
    62,
    "core"
  ],
  [
    "où",
    "where",
    "unde",
    63,
    "core"
  ],
  [
    "aussi",
    "also",
    "și",
    65,
    "core"
  ],
  [
    "aimer",
    "to like",
    "a-i plăcea",
    66,
    "core"
  ],
  [
    "penser",
    "to think",
    "a gândi",
    67,
    "core"
  ],
  [
    "croire",
    "to believe",
    "a crede",
    68,
    "core"
  ],
  [
    "trouver",
    "to find",
    "a găsi",
    69,
    "core"
  ],
  [
    "laisser",
    "to leave something behind",
    "a lăsa",
    70,
    "core"
  ],
  [
    "arriver",
    "to arrive",
    "a ajunge",
    71,
    "core"
  ],
  [
    "partir",
    "to depart",
    "a pleca",
    72,
    "core"
  ],
  [
    "demander",
    "to ask",
    "a întreba",
    73,
    "core"
  ],
  [
    "rester",
    "to stay",
    "a rămâne",
    74,
    "core"
  ],
  [
    "comprendre",
    "to understand",
    "a înțelege",
    75,
    "core"
  ],
  [
    "connaître",
    "to know",
    "a cunoaște",
    76,
    "core"
  ],
  [
    "entendre",
    "to hear",
    "a auzi",
    77,
    "core"
  ],
  [
    "regarder",
    "to look at",
    "a privi",
    78,
    "core"
  ],
  [
    "attendre",
    "to wait",
    "a aștepta",
    79,
    "core"
  ],
  [
    "sortir",
    "to go out",
    "a ieși",
    80,
    "core"
  ],
  [
    "rendre",
    "to give back",
    "a restitui",
    81,
    "core"
  ],
  [
    "répondre",
    "to answer",
    "a răspunde",
    82,
    "core"
  ],
  [
    "vivre",
    "to live",
    "a trăi",
    83,
    "core"
  ],
  [
    "tenir",
    "to hold",
    "a ține",
    84,
    "core"
  ],
  [
    "porter",
    "to carry",
    "a purta",
    85,
    "core"
  ],
  [
    "chercher",
    "to look for",
    "a căuta",
    86,
    "core"
  ],
  [
    "entrer",
    "to enter",
    "a intra",
    87,
    "core"
  ],
  [
    "revenir",
    "to come back",
    "a reveni",
    88,
    "core"
  ],
  [
    "appeler",
    "to call",
    "a suna",
    89,
    "core"
  ],
  [
    "suivre",
    "to follow",
    "a urma",
    90,
    "knowt"
  ],
  [
    "montrer",
    "to show",
    "a arăta",
    91,
    "core"
  ],
  [
    "continuer",
    "to continue",
    "a continua",
    92,
    "core"
  ],
  [
    "commencer",
    "to begin",
    "a începe",
    93,
    "core"
  ],
  [
    "jouer",
    "to play",
    "a se juca",
    94,
    "core"
  ],
  [
    "travailler",
    "to work",
    "a lucra",
    95,
    "core"
  ],
  [
    "écrire",
    "to write",
    "a scrie",
    96,
    "core"
  ],
  [
    "perdre",
    "to lose",
    "a pierde",
    97,
    "core"
  ],
  [
    "ouvrir",
    "to open",
    "a deschide",
    98,
    "core"
  ],
  [
    "mourir",
    "to die",
    "a muri",
    99,
    "core"
  ],
  [
    "lire",
    "to read",
    "a citi",
    100,
    "core"
  ],
  [
    "changer",
    "to change",
    "a schimba",
    101,
    "core"
  ],
  [
    "servir",
    "to serve",
    "a servi",
    102,
    "core"
  ],
  [
    "finir",
    "to finish",
    "a termina",
    103,
    "core"
  ],
  [
    "recevoir",
    "to receive",
    "a primi",
    104,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "reçus",
      "note": "reçus = received (masculine plural past participle); je reçus = I received (passé simple).",
      "expression": false
    }
  ],
  [
    "apprendre",
    "to learn",
    "a învăța",
    105,
    "core"
  ],
  [
    "marcher",
    "to walk",
    "a merge pe jos",
    106,
    "core"
  ],
  [
    "manger",
    "to eat",
    "a mânca",
    107,
    "core"
  ],
  [
    "boire",
    "to drink",
    "a bea",
    108,
    "core"
  ],
  [
    "dormir",
    "to sleep",
    "a dormi",
    109,
    "core"
  ],
  [
    "écouter",
    "to listen",
    "a asculta",
    110,
    "core"
  ],
  [
    "essayer",
    "to try",
    "a încerca",
    111,
    "core"
  ],
  [
    "aider",
    "to help",
    "a ajuta",
    112,
    "core"
  ],
  [
    "sentir",
    "to feel",
    "a simți",
    113,
    "core"
  ],
  [
    "le temps",
    "time",
    "timp",
    114,
    "core"
  ],
  [
    "le jour",
    "day",
    "zi",
    115,
    "core"
  ],
  [
    "la nuit",
    "night",
    "noapte",
    116,
    "core"
  ],
  [
    "la vie",
    "life",
    "viață",
    117,
    "core"
  ],
  [
    "le monde",
    "world",
    "lume",
    118,
    "core"
  ],
  [
    "la femme",
    "woman",
    "femeie",
    119,
    "core"
  ],
  [
    "l'homme",
    "man",
    "bărbat",
    120,
    "core"
  ],
  [
    "l'enfant",
    "child",
    "copil",
    121,
    "core"
  ],
  [
    "la fille",
    "girl",
    "fată",
    122,
    "core"
  ],
  [
    "le père",
    "father",
    "tată",
    123,
    "core"
  ],
  [
    "la mère",
    "mother",
    "mamă",
    124,
    "core"
  ],
  [
    "la maison",
    "house",
    "casă",
    125,
    "core"
  ],
  [
    "la fois",
    "occasion",
    "dată",
    126,
    "core"
  ],
  [
    "le moment",
    "moment",
    "moment",
    127,
    "core"
  ],
  [
    "maintenant",
    "now",
    "acum",
    128,
    "core"
  ],
  [
    "toujours",
    "always",
    "mereu",
    129,
    "core"
  ],
  [
    "jamais",
    "never",
    "niciodată",
    130,
    "core"
  ],
  [
    "encore",
    "still",
    "încă",
    131,
    "core"
  ],
  [
    "déjà",
    "already",
    "deja",
    132,
    "core"
  ],
  [
    "après",
    "after",
    "după",
    133,
    "core"
  ],
  [
    "avant",
    "before",
    "înainte",
    134,
    "core"
  ],
  [
    "sans",
    "without",
    "fără",
    135,
    "core"
  ],
  [
    "trop",
    "too",
    "prea",
    136,
    "core"
  ],
  [
    "beaucoup",
    "a lot",
    "mult",
    137,
    "core"
  ],
  [
    "peu",
    "little",
    "puțin",
    138,
    "core"
  ],
  [
    "peut-être",
    "maybe",
    "poate",
    139,
    "core"
  ],
  [
    "donc",
    "therefore",
    "deci",
    140,
    "core"
  ],
  [
    "parce que",
    "because",
    "pentru că",
    141,
    "core",
    {
      "expression": true
    }
  ],
  [
    "depuis",
    "since",
    "de când",
    142,
    "core"
  ],
  [
    "grand",
    "big",
    "mare (dimensiune)",
    144,
    "core"
  ],
  [
    "petit",
    "small",
    "mic",
    145,
    "core"
  ],
  [
    "bon",
    "good",
    "bun",
    146,
    "core"
  ],
  [
    "mauvais",
    "bad",
    "rău (adjectiv)",
    147,
    "core"
  ],
  [
    "nouveau",
    "new",
    "nou",
    148,
    "core"
  ],
  [
    "vieux",
    "old",
    "bătrân",
    149,
    "core"
  ],
  [
    "seul",
    "alone",
    "singur",
    150,
    "knowt"
  ],
  [
    "autre",
    "other",
    "alt",
    151,
    "core"
  ],
  [
    "chaque",
    "each",
    "fiecare",
    152,
    "core"
  ],
  [
    "quelque",
    "some (singular determiner)",
    "vreun",
    153,
    "core"
  ],
  [
    "personne",
    "nobody",
    "nimeni",
    154,
    "core"
  ],
  [
    "aucun",
    "none",
    "niciun",
    155,
    "core"
  ],
  [
    "chacun",
    "each one",
    "fiecare",
    156,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "chacun",
      "note": "",
      "expression": false
    }
  ],
  [
    "ici",
    "here",
    "aici",
    164,
    "core"
  ],
  [
    "là",
    "there",
    "acolo",
    165,
    "core"
  ],
  [
    "comment",
    "how",
    "cum",
    166,
    "core"
  ],
  [
    "pourquoi",
    "why",
    "de ce",
    167,
    "core"
  ],
  [
    "quand",
    "when",
    "când",
    168,
    "core"
  ],
  [
    "combien",
    "how much",
    "cât",
    169,
    "core"
  ],
  [
    "aujourd'hui",
    "today",
    "astăzi",
    171,
    "core"
  ],
  [
    "demain",
    "tomorrow",
    "mâine",
    172,
    "core"
  ],
  [
    "hier",
    "yesterday",
    "ieri",
    173,
    "core"
  ],
  [
    "le travail",
    "work (noun)",
    "muncă",
    174,
    "core"
  ],
  [
    "l'argent",
    "money",
    "bani",
    175,
    "core"
  ],
  [
    "le problème",
    "problem",
    "problemă",
    176,
    "core"
  ],
  [
    "la chose",
    "thing",
    "lucru",
    177,
    "core"
  ],
  [
    "la main",
    "hand",
    "mână",
    178,
    "core"
  ],
  [
    "la tête",
    "head",
    "cap",
    179,
    "core"
  ],
  [
    "le nom",
    "name",
    "nume",
    180,
    "core"
  ],
  [
    "le pays",
    "country",
    "țară",
    181,
    "core"
  ],
  [
    "l'heure",
    "hour",
    "oră",
    182,
    "core"
  ],
  [
    "l'année",
    "year (duration)",
    "an",
    183,
    "core"
  ],
  [
    "la question",
    "question",
    "întrebare",
    184,
    "core"
  ],
  [
    "la raison",
    "reason",
    "motiv",
    185,
    "core"
  ],
  [
    "le cas",
    "case",
    "caz",
    186,
    "core"
  ],
  [
    "le besoin",
    "need",
    "nevoie",
    187,
    "core"
  ],
  [
    "la place",
    "seat",
    "loc de stat",
    188,
    "core"
  ],
  [
    "l'ami",
    "friend (male)",
    "prieten",
    189,
    "core"
  ],
  [
    "la porte",
    "door",
    "ușă",
    190,
    "core"
  ],
  [
    "la route",
    "road",
    "șosea",
    191,
    "core"
  ],
  [
    "la ville",
    "city",
    "oraș",
    192,
    "core"
  ],
  [
    "la famille",
    "family",
    "familie",
    193,
    "core"
  ],
  [
    "le cœur",
    "heart",
    "inimă",
    194,
    "core"
  ],
  [
    "le mot",
    "word",
    "cuvânt",
    195,
    "core"
  ],
  [
    "le côté",
    "side",
    "latură",
    196,
    "core"
  ],
  [
    "la fin",
    "end",
    "sfârșit",
    197,
    "core"
  ],
  [
    "le début",
    "beginning",
    "început",
    198,
    "core"
  ],
  [
    "le droit",
    "right (entitlement)",
    "drept",
    199,
    "core"
  ],
  [
    "le prix",
    "price",
    "preț",
    200,
    "core"
  ],
  [
    "le point",
    "point",
    "punct",
    201,
    "core"
  ],
  [
    "le corps",
    "body",
    "corp",
    202,
    "core"
  ],
  [
    "la voix",
    "voice",
    "voce",
    203,
    "core"
  ],
  [
    "le soir",
    "evening",
    "seară",
    204,
    "core"
  ],
  [
    "le matin",
    "morning",
    "dimineață",
    205,
    "core"
  ],
  [
    "la semaine",
    "week",
    "săptămână",
    206,
    "core"
  ],
  [
    "le mois",
    "month",
    "lună calendaristică",
    207,
    "core"
  ],
  [
    "la mort",
    "death",
    "moarte",
    208,
    "core"
  ],
  [
    "la peur",
    "fear (noun)",
    "frică",
    209,
    "core"
  ],
  [
    "la force",
    "strength",
    "forță",
    210,
    "core"
  ],
  [
    "la manière",
    "manner",
    "manieră",
    211,
    "core"
  ],
  [
    "le moyen",
    "means",
    "mijloc",
    212,
    "core"
  ],
  [
    "le fait",
    "fact",
    "fapt",
    213,
    "core"
  ],
  [
    "l'idée",
    "idea",
    "idee",
    214,
    "core"
  ],
  [
    "le choix",
    "choice",
    "alegere",
    215,
    "core"
  ],
  [
    "la chance",
    "luck",
    "noroc",
    216,
    "core"
  ],
  [
    "le coup",
    "blow (a hit)",
    "lovitură",
    217,
    "core"
  ],
  [
    "le service",
    "service",
    "serviciu",
    218,
    "core"
  ],
  [
    "l'affaire",
    "matter",
    "afacere",
    219,
    "core"
  ],
  [
    "le compte",
    "account",
    "cont",
    220,
    "core"
  ],
  [
    "l'esprit",
    "mind",
    "minte",
    221,
    "knowt"
  ],
  [
    "le livre",
    "book",
    "carte",
    222,
    "core"
  ],
  [
    "la voiture",
    "car",
    "mașină",
    223,
    "core"
  ],
  [
    "le groupe",
    "group",
    "grup",
    224,
    "core"
  ],
  [
    "la guerre",
    "war",
    "război",
    225,
    "core"
  ],
  [
    "l'état",
    "state",
    "stat",
    226,
    "core"
  ],
  [
    "l'eau",
    "water",
    "apă",
    227,
    "core"
  ],
  [
    "le feu",
    "fire",
    "foc",
    228,
    "core"
  ],
  [
    "le chemin",
    "path",
    "drum",
    229,
    "core"
  ],
  [
    "le bureau",
    "office",
    "birou",
    230,
    "core"
  ],
  [
    "l'école",
    "school",
    "școală",
    231,
    "core"
  ],
  [
    "le jeu",
    "game",
    "joc",
    232,
    "core"
  ],
  [
    "le regard",
    "look",
    "privire",
    233,
    "core"
  ],
  [
    "la lumière",
    "light",
    "lumină",
    234,
    "core"
  ],
  [
    "le bruit",
    "noise",
    "zgomot",
    235,
    "core"
  ],
  [
    "vivant",
    "alive",
    "viu",
    236,
    "core"
  ],
  [
    "la minute",
    "minute",
    "minut",
    238,
    "core"
  ],
  [
    "le garçon",
    "boy",
    "băiat",
    240,
    "core"
  ],
  [
    "mettre",
    "to put",
    "a pune",
    241,
    "core"
  ],
  [
    "falloir",
    "to be necessary",
    "a fi necesar",
    242,
    "core"
  ],
  [
    "le frère",
    "brother",
    "frate",
    245,
    "core"
  ],
  [
    "la sœur",
    "sister",
    "soră",
    246,
    "core"
  ],
  [
    "donner",
    "to give",
    "a da",
    248,
    "core"
  ],
  [
    "passer",
    "to spend time",
    "a petrece timp",
    249,
    "core"
  ],
  [
    "les gens",
    "people",
    "oameni",
    252,
    "core"
  ],
  [
    "le prénom",
    "first name",
    "prenume",
    253,
    "core"
  ],
  [
    "la fenêtre",
    "window",
    "fereastră",
    254,
    "core"
  ],
  [
    "conduire",
    "to drive",
    "a conduce o mașină",
    255,
    "core"
  ],
  [
    "choisir",
    "to choose",
    "a alege",
    256,
    "core"
  ],
  [
    "la chambre",
    "bedroom",
    "dormitor",
    259,
    "core"
  ],
  [
    "la rue",
    "street",
    "stradă",
    260,
    "core"
  ],
  [
    "le lieu",
    "location",
    "locație",
    261,
    "core"
  ],
  [
    "acheter",
    "to buy",
    "a cumpăra",
    262,
    "core"
  ],
  [
    "vendre",
    "to sell",
    "a vinde",
    263,
    "core"
  ],
  [
    "le train",
    "train",
    "tren",
    266,
    "core"
  ],
  [
    "le bus",
    "bus",
    "autobuz",
    267,
    "core"
  ],
  [
    "l'avion",
    "plane",
    "avion",
    268,
    "core"
  ],
  [
    "payer",
    "to pay",
    "a plăti",
    269,
    "core"
  ],
  [
    "envoyer",
    "to send",
    "a trimite",
    270,
    "core"
  ],
  [
    "le bateau",
    "boat",
    "barcă",
    273,
    "core"
  ],
  [
    "le pied",
    "foot",
    "labă a piciorului",
    274,
    "core"
  ],
  [
    "le bras",
    "arm",
    "braț",
    275,
    "core"
  ],
  [
    "courir",
    "to run",
    "a alerga",
    276,
    "core"
  ],
  [
    "tomber",
    "to fall",
    "a cădea",
    277,
    "core"
  ],
  [
    "la jambe",
    "leg",
    "picior",
    280,
    "core"
  ],
  [
    "le visage",
    "face",
    "față",
    281,
    "core"
  ],
  [
    "l'œil",
    "eye",
    "ochi",
    282,
    "core"
  ],
  [
    "monter",
    "to go up",
    "a urca",
    283,
    "core"
  ],
  [
    "descendre",
    "to go down",
    "a coborî",
    284,
    "core"
  ],
  [
    "la bouche",
    "mouth",
    "gură",
    288,
    "core"
  ],
  [
    "le nez",
    "nose",
    "nas",
    289,
    "core"
  ],
  [
    "rentrer",
    "to go home",
    "a se întoarce acasă",
    290,
    "core"
  ],
  [
    "arrêter",
    "to stop",
    "a opri",
    291,
    "core"
  ],
  [
    "moins",
    "less",
    "mai puțin",
    292,
    "core"
  ],
  [
    "assez",
    "enough",
    "suficient",
    293,
    "knowt"
  ],
  [
    "l'oreille",
    "ear",
    "ureche",
    294,
    "core"
  ],
  [
    "le dos",
    "back",
    "spate",
    295,
    "core"
  ],
  [
    "le sang",
    "blood",
    "sânge",
    296,
    "core"
  ],
  [
    "devenir",
    "to become",
    "a deveni",
    297,
    "core"
  ],
  [
    "oublier",
    "to forget",
    "a uita",
    298,
    "core"
  ],
  [
    "mal",
    "badly",
    "rău (adverb)",
    299,
    "core"
  ],
  [
    "mieux",
    "better (adverb)",
    "mai bine",
    300,
    "core"
  ],
  [
    "la peau",
    "skin",
    "piele",
    301,
    "knowt"
  ],
  [
    "les cheveux",
    "hair",
    "păr",
    302,
    "core"
  ],
  [
    "l'air",
    "air",
    "aer",
    303,
    "core"
  ],
  [
    "expliquer",
    "to explain",
    "a explica",
    304,
    "core"
  ],
  [
    "décider",
    "to decide",
    "a decide",
    305,
    "core"
  ],
  [
    "souvent",
    "often",
    "adesea",
    306,
    "core"
  ],
  [
    "parfois",
    "sometimes",
    "uneori",
    307,
    "core"
  ],
  [
    "la terre",
    "earth",
    "pământ",
    308,
    "core"
  ],
  [
    "le ciel",
    "sky",
    "cer",
    309,
    "core"
  ],
  [
    "le soleil",
    "sun",
    "soare",
    310,
    "core"
  ],
  [
    "espérer",
    "to hope",
    "a spera",
    311,
    "core"
  ],
  [
    "gagner",
    "to win",
    "a câștiga",
    312,
    "core"
  ],
  [
    "seulement",
    "only",
    "doar",
    313,
    "knowt"
  ],
  [
    "vraiment",
    "really",
    "cu adevărat",
    314,
    "core"
  ],
  [
    "la lune",
    "moon",
    "Lună (astru)",
    315,
    "core"
  ],
  [
    "la mer",
    "sea",
    "mare",
    316,
    "core"
  ],
  [
    "la montagne",
    "mountain",
    "munte",
    317,
    "core"
  ],
  [
    "rencontrer",
    "to meet",
    "a întâlni",
    318,
    "core"
  ],
  [
    "sembler",
    "to seem",
    "a părea",
    319,
    "knowt"
  ],
  [
    "ailleurs",
    "elsewhere",
    "în altă parte",
    320,
    "core"
  ],
  [
    "partout",
    "everywhere",
    "peste tot",
    321,
    "core"
  ],
  [
    "le vent",
    "wind",
    "vânt",
    322,
    "core"
  ],
  [
    "la pluie",
    "rain",
    "ploaie",
    323,
    "core"
  ],
  [
    "la neige",
    "snow",
    "zăpadă",
    324,
    "core"
  ],
  [
    "permettre",
    "to allow",
    "a permite",
    325,
    "core"
  ],
  [
    "poser",
    "to put down",
    "a așeza",
    326,
    "core"
  ],
  [
    "loin",
    "far",
    "departe",
    327,
    "core"
  ],
  [
    "près",
    "near",
    "în apropiere",
    328,
    "core"
  ],
  [
    "l'ombre",
    "shadow",
    "umbră",
    329,
    "core"
  ],
  [
    "la parole",
    "speech",
    "vorbire",
    330,
    "core"
  ],
  [
    "la langue",
    "language",
    "limbă",
    331,
    "core"
  ],
  [
    "apporter",
    "to bring",
    "a aduce",
    332,
    "core"
  ],
  [
    "emmener",
    "to take someone along",
    "a lua pe cineva cu tine",
    333,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "emmènent",
      "note": "Ils emmènent = they take someone along.",
      "expression": false
    }
  ],
  [
    "autour",
    "around",
    "în jur",
    334,
    "core"
  ],
  [
    "pendant",
    "during",
    "în timpul",
    335,
    "core"
  ],
  [
    "la lettre",
    "letter (mail)",
    "scrisoare",
    336,
    "core"
  ],
  [
    "le journal",
    "newspaper",
    "ziar",
    337,
    "core"
  ],
  [
    "le papier",
    "paper",
    "hârtie",
    338,
    "core"
  ],
  [
    "tourner",
    "to turn",
    "a roti",
    339,
    "core"
  ],
  [
    "lever",
    "to raise",
    "a ridica",
    340,
    "core"
  ],
  [
    "jusque",
    "until",
    "până",
    341,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "jusque",
      "note": "Often jusqu’à / jusqu’au / jusqu’en.",
      "expression": false
    }
  ],
  [
    "sous",
    "under",
    "sub",
    342,
    "core"
  ],
  [
    "l'histoire",
    "story",
    "poveste",
    343,
    "core"
  ],
  [
    "la réponse",
    "answer (noun)",
    "răspuns",
    344,
    "core"
  ],
  [
    "la façon",
    "way",
    "mod",
    345,
    "core"
  ],
  [
    "quitter",
    "to leave a place or person",
    "a părăsi",
    346,
    "core"
  ],
  [
    "retrouver",
    "to find again",
    "a regăsi",
    347,
    "core"
  ],
  [
    "entre",
    "between",
    "între",
    348,
    "core"
  ],
  [
    "contre",
    "against",
    "împotriva",
    349,
    "core"
  ],
  [
    "le sens",
    "meaning",
    "sens",
    350,
    "core"
  ],
  [
    "l'exemple",
    "example",
    "exemplu",
    351,
    "core"
  ],
  [
    "l'envie",
    "desire",
    "dorință",
    352,
    "core"
  ],
  [
    "utiliser",
    "to use",
    "a folosi",
    353,
    "core"
  ],
  [
    "attirer",
    "to attract",
    "a atrage",
    354,
    "core"
  ],
  [
    "vers",
    "towards",
    "spre",
    355,
    "core"
  ],
  [
    "selon",
    "according to",
    "conform",
    356,
    "core"
  ],
  [
    "le gouvernement",
    "government",
    "guvern",
    358,
    "core"
  ],
  [
    "la paix",
    "peace",
    "pace",
    359,
    "core"
  ],
  [
    "compter",
    "to count",
    "a număra",
    360,
    "core"
  ],
  [
    "préparer",
    "to prepare",
    "a pregăti",
    361,
    "core"
  ],
  [
    "car",
    "because",
    "căci",
    362,
    "core"
  ],
  [
    "puisque",
    "since",
    "deoarece",
    363,
    "core"
  ],
  [
    "la police",
    "police",
    "poliție",
    364,
    "core"
  ],
  [
    "le chef",
    "boss",
    "șef",
    365,
    "core"
  ],
  [
    "la société",
    "society",
    "societate",
    366,
    "core"
  ],
  [
    "fermer",
    "to close",
    "a închide",
    367,
    "core"
  ],
  [
    "accepter",
    "to accept",
    "a accepta",
    368,
    "core"
  ],
  [
    "dont",
    "whose",
    "al cărui",
    369,
    "core"
  ],
  [
    "l'équipe",
    "team",
    "echipă",
    371,
    "core"
  ],
  [
    "la classe",
    "class",
    "clasă",
    372,
    "core"
  ],
  [
    "le cours",
    "lesson",
    "curs",
    373,
    "core"
  ],
  [
    "refuser",
    "to refuse",
    "a refuza",
    374,
    "core"
  ],
  [
    "offrir",
    "to offer",
    "a oferi",
    375,
    "core"
  ],
  [
    "le professeur",
    "teacher",
    "profesor",
    378,
    "core"
  ],
  [
    "l'étudiant",
    "student",
    "student",
    379,
    "core"
  ],
  [
    "l'élève",
    "pupil",
    "elev",
    380,
    "core"
  ],
  [
    "proposer",
    "to suggest",
    "a propune",
    381,
    "core"
  ],
  [
    "présenter",
    "to introduce",
    "a prezenta",
    382,
    "core"
  ],
  [
    "le sport",
    "sport",
    "sport",
    385,
    "core"
  ],
  [
    "la musique",
    "music",
    "muzică",
    386,
    "core"
  ],
  [
    "le film",
    "film",
    "film",
    387,
    "core"
  ],
  [
    "ajouter",
    "to add",
    "a adăuga",
    388,
    "core"
  ],
  [
    "retirer",
    "to withdraw",
    "a retrage",
    389,
    "core"
  ],
  [
    "la photo",
    "photo",
    "fotografie",
    392,
    "core"
  ],
  [
    "l'image",
    "image",
    "imagine",
    393,
    "core"
  ],
  [
    "la couleur",
    "colour",
    "culoare",
    394,
    "core"
  ],
  [
    "baisser",
    "to lower",
    "a reduce",
    395,
    "core"
  ],
  [
    "augmenter",
    "to increase",
    "a crește",
    396,
    "core"
  ],
  [
    "quelqu'un",
    "someone",
    "cineva",
    398,
    "core"
  ],
  [
    "la table",
    "table",
    "masă (mobilier)",
    399,
    "core"
  ],
  [
    "la chaise",
    "chair",
    "scaun",
    400,
    "core"
  ],
  [
    "le lit",
    "bed",
    "pat",
    401,
    "core"
  ],
  [
    "réduire",
    "to reduce",
    "a reduce",
    402,
    "core"
  ],
  [
    "remplir",
    "to fill",
    "a umple",
    403,
    "core"
  ],
  [
    "quelque chose",
    "something",
    "ceva",
    404,
    "core"
  ],
  [
    "plusieurs",
    "several",
    "mai mulți",
    405,
    "core"
  ],
  [
    "la cuisine",
    "kitchen",
    "bucătărie",
    406,
    "core"
  ],
  [
    "le repas",
    "meal",
    "masă (mâncare)",
    407,
    "core"
  ],
  [
    "le pain",
    "bread",
    "pâine",
    408,
    "core"
  ],
  [
    "vider",
    "to empty",
    "a goli",
    409,
    "core"
  ],
  [
    "couper",
    "to cut",
    "a tăia",
    410,
    "core"
  ],
  [
    "ensemble",
    "together",
    "împreună",
    411,
    "core"
  ],
  [
    "le café",
    "coffee",
    "cafea",
    413,
    "core"
  ],
  [
    "le thé",
    "tea",
    "ceai",
    414,
    "core"
  ],
  [
    "le lait",
    "milk",
    "lapte",
    415,
    "core"
  ],
  [
    "casser",
    "to break an object",
    "a sparge",
    416,
    "core"
  ],
  [
    "le vin",
    "wine",
    "vin",
    420,
    "core"
  ],
  [
    "le fruit",
    "fruit",
    "fruct",
    421,
    "core"
  ],
  [
    "la viande",
    "meat",
    "carne",
    422,
    "core"
  ],
  [
    "construire",
    "to build",
    "a construi",
    423,
    "core"
  ],
  [
    "détruire",
    "to destroy",
    "a distruge",
    424,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "détruit",
      "note": "détruit = destroyed (past participle), or il détruit = he destroys.",
      "expression": false
    }
  ],
  [
    "voici",
    "here is",
    "iată",
    426,
    "core"
  ],
  [
    "le poisson",
    "fish",
    "pește",
    427,
    "core"
  ],
  [
    "le chien",
    "dog",
    "câine",
    428,
    "core"
  ],
  [
    "le chat",
    "cat",
    "pisică",
    429,
    "core"
  ],
  [
    "créer",
    "to create",
    "a crea",
    430,
    "core"
  ],
  [
    "produire",
    "to produce",
    "a produce",
    431,
    "core"
  ],
  [
    "voilà",
    "there is",
    "iată",
    432,
    "core"
  ],
  [
    "tôt",
    "early",
    "devreme",
    433,
    "core"
  ],
  [
    "l'animal",
    "animal",
    "animal",
    434,
    "core"
  ],
  [
    "l'arbre",
    "tree",
    "copac",
    435,
    "core"
  ],
  [
    "la fleur",
    "flower",
    "floare",
    436,
    "core"
  ],
  [
    "établir",
    "to establish",
    "a stabili",
    437,
    "core"
  ],
  [
    "développer",
    "to develop",
    "a dezvolta",
    438,
    "core"
  ],
  [
    "tard",
    "late",
    "târziu",
    439,
    "core"
  ],
  [
    "bientôt",
    "soon",
    "în curând",
    440,
    "core"
  ],
  [
    "le jardin",
    "garden",
    "grădină",
    441,
    "core"
  ],
  [
    "le bois",
    "wood",
    "lemn",
    442,
    "core"
  ],
  [
    "la forêt",
    "forest",
    "pădure",
    443,
    "core"
  ],
  [
    "obtenir",
    "to get",
    "a obține",
    444,
    "core"
  ],
  [
    "atteindre",
    "to reach",
    "a ajunge la",
    445,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "atteignent",
      "note": "Ils atteignent = they reach.",
      "expression": false
    }
  ],
  [
    "ensuite",
    "afterwards",
    "după aceea",
    446,
    "core"
  ],
  [
    "puis",
    "then (sequence)",
    "apoi",
    447,
    "core"
  ],
  [
    "la campagne",
    "countryside",
    "zonă rurală",
    448,
    "core"
  ],
  [
    "le champ",
    "field",
    "câmp",
    449,
    "core"
  ],
  [
    "le coin",
    "corner",
    "colț",
    450,
    "core"
  ],
  [
    "réussir",
    "to succeed",
    "a reuși",
    451,
    "core"
  ],
  [
    "échouer",
    "to fail",
    "a eșua",
    452,
    "core"
  ],
  [
    "enfin",
    "finally",
    "în sfârșit",
    453,
    "core"
  ],
  [
    "pourtant",
    "yet / despite that",
    "și totuși",
    454,
    "core"
  ],
  [
    "le bout",
    "tip / end of an object",
    "capăt",
    455,
    "core"
  ],
  [
    "le départ",
    "departure",
    "plecare",
    456,
    "core"
  ],
  [
    "l'arrivée",
    "arrival",
    "sosire",
    457,
    "core"
  ],
  [
    "manquer",
    "to miss",
    "a rata",
    458,
    "core"
  ],
  [
    "éviter",
    "to avoid",
    "a evita",
    459,
    "core"
  ],
  [
    "cependant",
    "however",
    "totuși",
    460,
    "core"
  ],
  [
    "ainsi",
    "in this way",
    "astfel",
    461,
    "knowt"
  ],
  [
    "le retour",
    "return (noun)",
    "întoarcere",
    462,
    "core"
  ],
  [
    "la suite",
    "continuation",
    "continuare",
    463,
    "core"
  ],
  [
    "le reste",
    "rest",
    "rest",
    464,
    "core"
  ],
  [
    "protéger",
    "to protect",
    "a proteja",
    465,
    "core"
  ],
  [
    "sauver",
    "to rescue",
    "a salva",
    466,
    "knowt"
  ],
  [
    "plutôt",
    "rather",
    "mai degrabă",
    467,
    "knowt"
  ],
  [
    "presque",
    "almost",
    "aproape",
    468,
    "core"
  ],
  [
    "l'avenir",
    "future",
    "viitor",
    469,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "avenir",
      "note": "",
      "expression": false
    }
  ],
  [
    "le passé",
    "past",
    "trecut",
    470,
    "core"
  ],
  [
    "le présent",
    "present time",
    "prezent",
    471,
    "core"
  ],
  [
    "empêcher",
    "to prevent",
    "a împiedica",
    472,
    "core"
  ],
  [
    "forcer",
    "to force",
    "a forța",
    473,
    "core"
  ],
  [
    "davantage",
    "more (often after a verb)",
    "mai mult (după verb)",
    474,
    "core"
  ],
  [
    "exactement",
    "exactly",
    "exact",
    475,
    "core"
  ],
  [
    "la mémoire",
    "memory",
    "memorie",
    476,
    "core"
  ],
  [
    "la pensée",
    "thought",
    "gând",
    477,
    "core"
  ],
  [
    "l'âme",
    "soul",
    "suflet",
    478,
    "core"
  ],
  [
    "obliger",
    "to oblige",
    "a obliga",
    479,
    "core"
  ],
  [
    "interdire",
    "to forbid",
    "a interzice",
    480,
    "core"
  ],
  [
    "simplement",
    "simply",
    "pur și simplu",
    481,
    "core"
  ],
  [
    "surtout",
    "especially",
    "mai ales",
    482,
    "core"
  ],
  [
    "l'amour",
    "love",
    "iubire",
    483,
    "core"
  ],
  [
    "la joie",
    "joy",
    "bucurie",
    484,
    "core"
  ],
  [
    "le bonheur",
    "happiness",
    "fericire",
    485,
    "core"
  ],
  [
    "autoriser",
    "to authorize",
    "a autoriza",
    486,
    "core"
  ],
  [
    "assurer",
    "to assure",
    "a asigura",
    487,
    "core"
  ],
  [
    "certainement",
    "certainly",
    "cu siguranță",
    489,
    "core"
  ],
  [
    "la douleur",
    "pain",
    "durere",
    490,
    "core"
  ],
  [
    "la colère",
    "anger",
    "furie",
    491,
    "core"
  ],
  [
    "le plaisir",
    "pleasure",
    "plăcere",
    492,
    "core"
  ],
  [
    "risquer",
    "to risk",
    "a risca",
    493,
    "core"
  ],
  [
    "craindre",
    "to fear",
    "a se teme",
    494,
    "core"
  ],
  [
    "absolument",
    "absolutely",
    "absolut",
    495,
    "core"
  ],
  [
    "heureusement",
    "fortunately",
    "din fericire",
    496,
    "core"
  ],
  [
    "le rêve",
    "dream (noun)",
    "vis",
    497,
    "core"
  ],
  [
    "la vérité",
    "truth",
    "adevăr",
    498,
    "core"
  ],
  [
    "le mensonge",
    "lie (noun)",
    "minciună",
    499,
    "core"
  ],
  [
    "souffrir",
    "to suffer",
    "a suferi",
    500,
    "core"
  ],
  [
    "soigner",
    "to treat",
    "a trata",
    501,
    "core"
  ],
  [
    "malheureusement",
    "unfortunately",
    "din păcate",
    502,
    "knowt"
  ],
  [
    "normalement",
    "normally",
    "în mod normal",
    503,
    "core"
  ],
  [
    "le doute",
    "doubt (noun)",
    "îndoială",
    504,
    "core"
  ],
  [
    "l'espoir",
    "hope",
    "speranță",
    505,
    "core"
  ],
  [
    "la confiance",
    "trust",
    "încredere",
    506,
    "core"
  ],
  [
    "guérir",
    "to heal",
    "a vindeca",
    507,
    "core"
  ],
  [
    "blesser",
    "to injure",
    "a răni",
    508,
    "core"
  ],
  [
    "soudain",
    "suddenly",
    "brusc",
    509,
    "core"
  ],
  [
    "vite",
    "quickly",
    "repede",
    510,
    "core"
  ],
  [
    "le courage",
    "courage",
    "curaj",
    511,
    "core"
  ],
  [
    "l'attention",
    "attention",
    "atenție",
    512,
    "core"
  ],
  [
    "le silence",
    "silence",
    "liniște",
    513,
    "core"
  ],
  [
    "tuer",
    "to kill",
    "a ucide",
    514,
    "core"
  ],
  [
    "frapper",
    "to hit",
    "a lovi",
    515,
    "core"
  ],
  [
    "lentement",
    "slowly",
    "încet",
    516,
    "core"
  ],
  [
    "longtemps",
    "a long time",
    "mult timp",
    517,
    "core"
  ],
  [
    "le secret",
    "secret",
    "secret",
    518,
    "core"
  ],
  [
    "le danger",
    "danger",
    "pericol",
    519,
    "core"
  ],
  [
    "la faute",
    "fault",
    "vină",
    520,
    "core"
  ],
  [
    "battre",
    "to beat",
    "a bate",
    521,
    "core"
  ],
  [
    "attaquer",
    "to attack",
    "a ataca",
    522,
    "core"
  ],
  [
    "dedans",
    "inside",
    "înăuntru",
    523,
    "core"
  ],
  [
    "dehors",
    "outside",
    "afară",
    524,
    "core"
  ],
  [
    "l'erreur",
    "mistake",
    "greșeală",
    525,
    "core"
  ],
  [
    "le conseil",
    "advice",
    "sfat",
    526,
    "core"
  ],
  [
    "la décision",
    "decision",
    "decizie",
    527,
    "core"
  ],
  [
    "défendre",
    "to defend",
    "a apăra",
    528,
    "core"
  ],
  [
    "lutter",
    "to struggle",
    "a lupta",
    529,
    "core"
  ],
  [
    "dessus",
    "on top",
    "deasupra",
    530,
    "core"
  ],
  [
    "dessous",
    "underneath",
    "dedesubt",
    531,
    "core"
  ],
  [
    "la loi",
    "law",
    "lege",
    532,
    "core"
  ],
  [
    "la règle",
    "rule",
    "regulă",
    533,
    "core"
  ],
  [
    "l'ordre",
    "order",
    "ordine",
    534,
    "core"
  ],
  [
    "combattre",
    "to fight",
    "a combate",
    535,
    "core"
  ],
  [
    "sauter",
    "to jump",
    "a sări",
    536,
    "core"
  ],
  [
    "devant",
    "in front of",
    "în fața",
    537,
    "core"
  ],
  [
    "derrière",
    "behind",
    "în spatele",
    538,
    "core"
  ],
  [
    "le nombre",
    "number",
    "număr",
    539,
    "core"
  ],
  [
    "la moitié",
    "half",
    "jumătate",
    540,
    "core"
  ],
  [
    "bouger",
    "to move",
    "a mișca",
    542,
    "core"
  ],
  [
    "pousser",
    "to push",
    "a împinge",
    543,
    "core"
  ],
  [
    "parmi",
    "among",
    "printre",
    544,
    "knowt"
  ],
  [
    "malgré",
    "despite",
    "în ciuda",
    545,
    "core"
  ],
  [
    "la partie",
    "part",
    "parte",
    546,
    "core"
  ],
  [
    "le morceau",
    "piece (of food or material)",
    "bucată",
    547,
    "core"
  ],
  [
    "la ligne",
    "line",
    "linie",
    548,
    "core"
  ],
  [
    "tirer",
    "to pull",
    "a trage",
    549,
    "core"
  ],
  [
    "jeter",
    "to throw",
    "a arunca",
    550,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "jeté",
      "note": "jeté = thrown (past participle).",
      "expression": false
    }
  ],
  [
    "hors",
    "outside",
    "în afara",
    551,
    "core"
  ],
  [
    "dès",
    "from",
    "încă de la",
    552,
    "core"
  ],
  [
    "la forme",
    "shape",
    "formă",
    553,
    "core"
  ],
  [
    "le fond",
    "bottom",
    "fund",
    554,
    "core"
  ],
  [
    "le centre",
    "centre",
    "centru",
    555,
    "core"
  ],
  [
    "lancer",
    "to launch",
    "a lansa",
    556,
    "core"
  ],
  [
    "attraper",
    "to catch",
    "a prinde",
    557,
    "core"
  ],
  [
    "sauf",
    "except",
    "cu excepția",
    558,
    "core"
  ],
  [
    "afin de",
    "in order to",
    "cu scopul de a",
    559,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "la surface",
    "surface",
    "suprafață",
    560,
    "core"
  ],
  [
    "la taille",
    "size",
    "mărime",
    561,
    "core"
  ],
  [
    "le niveau",
    "level",
    "nivel",
    562,
    "core"
  ],
  [
    "toucher",
    "to touch",
    "a atinge",
    563,
    "core"
  ],
  [
    "ramasser",
    "to pick up",
    "a aduna",
    564,
    "core"
  ],
  [
    "lorsque",
    "when",
    "atunci când",
    565,
    "core"
  ],
  [
    "tandis que",
    "while",
    "în timp ce",
    566,
    "core",
    {
      "expression": true
    }
  ],
  [
    "le montant",
    "amount",
    "sumă",
    567,
    "core"
  ],
  [
    "le poids",
    "weight",
    "greutate",
    568,
    "core"
  ],
  [
    "la mesure",
    "measure",
    "măsură",
    569,
    "core"
  ],
  [
    "ramener",
    "to bring back",
    "a aduce înapoi",
    570,
    "core"
  ],
  [
    "emporter",
    "to take away",
    "a lua cu sine",
    571,
    "core"
  ],
  [
    "quoique",
    "although",
    "deși",
    572,
    "core"
  ],
  [
    "beau",
    "beautiful",
    "frumos",
    573,
    "core"
  ],
  [
    "le mouvement",
    "movement",
    "mișcare",
    574,
    "core"
  ],
  [
    "la vitesse",
    "speed",
    "viteză",
    575,
    "core"
  ],
  [
    "l'espace",
    "space",
    "spațiu",
    576,
    "core"
  ],
  [
    "amener",
    "to bring someone",
    "a aduce pe cineva",
    577,
    "core"
  ],
  [
    "accompagner",
    "to accompany",
    "a însoți",
    578,
    "core"
  ],
  [
    "joli",
    "pretty",
    "drăguț",
    579,
    "core"
  ],
  [
    "jeune",
    "young",
    "tânăr",
    580,
    "core"
  ],
  [
    "la distance",
    "distance",
    "distanță",
    581,
    "core"
  ],
  [
    "la direction",
    "direction",
    "direcție",
    582,
    "core"
  ],
  [
    "le nord",
    "north",
    "nord",
    583,
    "core"
  ],
  [
    "approcher",
    "to approach",
    "a se apropia",
    584,
    "core"
  ],
  [
    "éloigner",
    "to move away from",
    "a îndepărta",
    585,
    "knowt"
  ],
  [
    "premier",
    "first",
    "primul",
    586,
    "core"
  ],
  [
    "dernier",
    "last",
    "ultimul",
    587,
    "core"
  ],
  [
    "le sud",
    "south",
    "sud",
    588,
    "core"
  ],
  [
    "l'est",
    "east",
    "est",
    589,
    "core"
  ],
  [
    "l'ouest",
    "west",
    "vest",
    590,
    "core"
  ],
  [
    "traverser",
    "to cross",
    "a traversa",
    591,
    "core"
  ],
  [
    "avancer",
    "to advance",
    "a avansa",
    592,
    "core"
  ],
  [
    "prochain",
    "next",
    "următorul",
    593,
    "core"
  ],
  [
    "long",
    "long",
    "lung",
    594,
    "core"
  ],
  [
    "la droite",
    "right (direction)",
    "dreapta",
    595,
    "core"
  ],
  [
    "la gauche",
    "left (direction)",
    "stânga",
    596,
    "core"
  ],
  [
    "le bord",
    "edge",
    "margine",
    597,
    "core"
  ],
  [
    "reculer",
    "to move back",
    "a da înapoi",
    598,
    "core"
  ],
  [
    "retourner",
    "to return",
    "a se întoarce",
    599,
    "core"
  ],
  [
    "court",
    "short",
    "scurt",
    600,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "court",
      "note": "As an adjective: short. Il court = he runs (courir). The sentence determines the meaning.",
      "expression": false
    }
  ],
  [
    "haut",
    "high",
    "înalt",
    601,
    "core"
  ],
  [
    "la côte",
    "coast",
    "coastă",
    602,
    "core"
  ],
  [
    "l'île",
    "island",
    "insulă",
    603,
    "core"
  ],
  [
    "la rivière",
    "river",
    "râu",
    604,
    "core"
  ],
  [
    "voyager",
    "to travel",
    "a călători",
    605,
    "core"
  ],
  [
    "visiter",
    "to visit",
    "a vizita",
    606,
    "core"
  ],
  [
    "bas",
    "low",
    "jos",
    607,
    "core"
  ],
  [
    "fort",
    "strong",
    "puternic",
    608,
    "core"
  ],
  [
    "le lac",
    "lake",
    "lac",
    609,
    "core"
  ],
  [
    "la plage",
    "beach",
    "plajă",
    610,
    "core"
  ],
  [
    "la pierre",
    "stone",
    "piatră",
    611,
    "core"
  ],
  [
    "habiter",
    "to live somewhere",
    "a locui",
    612,
    "core"
  ],
  [
    "faible",
    "weak",
    "slab",
    614,
    "core"
  ],
  [
    "vrai",
    "true",
    "adevărat",
    615,
    "core"
  ],
  [
    "le sable",
    "sand",
    "nisip",
    616,
    "core"
  ],
  [
    "le sol",
    "ground",
    "sol",
    617,
    "core"
  ],
  [
    "le mur",
    "wall",
    "perete",
    618,
    "core"
  ],
  [
    "installer",
    "to install",
    "a instala",
    619,
    "core"
  ],
  [
    "placer",
    "to place",
    "a așeza",
    620,
    "core"
  ],
  [
    "faux",
    "false",
    "fals",
    621,
    "core"
  ],
  [
    "possible",
    "possible",
    "posibil",
    622,
    "core"
  ],
  [
    "le toit",
    "roof",
    "acoperiș",
    623,
    "core"
  ],
  [
    "l'étage",
    "floor",
    "etaj",
    624,
    "core"
  ],
  [
    "l'escalier",
    "staircase",
    "scară cu trepte",
    625,
    "knowt"
  ],
  [
    "cacher",
    "to hide",
    "a ascunde",
    626,
    "core"
  ],
  [
    "découvrir",
    "to discover",
    "a descoperi",
    627,
    "core"
  ],
  [
    "impossible",
    "impossible",
    "imposibil",
    628,
    "core"
  ],
  [
    "important",
    "important",
    "important",
    629,
    "core"
  ],
  [
    "le bâtiment",
    "building",
    "clădire",
    630,
    "core"
  ],
  [
    "l'appartement",
    "apartment",
    "apartament",
    631,
    "core"
  ],
  [
    "l'hôtel",
    "hotel",
    "hotel",
    632,
    "core"
  ],
  [
    "révéler",
    "to reveal",
    "a dezvălui",
    633,
    "core"
  ],
  [
    "apparaître",
    "to appear",
    "a apărea",
    634,
    "core"
  ],
  [
    "nécessaire",
    "necessary",
    "necesar",
    635,
    "core"
  ],
  [
    "simple",
    "simple",
    "simplu",
    636,
    "core"
  ],
  [
    "le magasin",
    "shop",
    "magazin",
    637,
    "core"
  ],
  [
    "le marché",
    "market",
    "piață",
    638,
    "core"
  ],
  [
    "le restaurant",
    "restaurant",
    "restaurant",
    639,
    "core"
  ],
  [
    "disparaître",
    "to disappear",
    "a dispărea",
    640,
    "core"
  ],
  [
    "apercevoir",
    "to catch sight of",
    "a zări",
    641,
    "core"
  ],
  [
    "facile",
    "easy",
    "ușor (dificultate)",
    642,
    "core"
  ],
  [
    "difficile",
    "difficult",
    "dificil",
    643,
    "core"
  ],
  [
    "l'hôpital",
    "hospital",
    "spital",
    644,
    "core"
  ],
  [
    "le médecin",
    "doctor",
    "medic",
    645,
    "core"
  ],
  [
    "la santé",
    "health",
    "sănătate",
    646,
    "core"
  ],
  [
    "remarquer",
    "to notice",
    "a remarca",
    647,
    "core"
  ],
  [
    "observer",
    "to observe",
    "a observa",
    648,
    "core"
  ],
  [
    "prêt",
    "ready",
    "gata",
    649,
    "core"
  ],
  [
    "heureux",
    "happy",
    "fericit",
    650,
    "core"
  ],
  [
    "la maladie",
    "illness",
    "boală",
    651,
    "core"
  ],
  [
    "le malade",
    "sick person",
    "bolnav",
    652,
    "core"
  ],
  [
    "le médicament",
    "medicine",
    "medicament",
    653,
    "core"
  ],
  [
    "examiner",
    "to examine",
    "a examina",
    654,
    "core"
  ],
  [
    "vérifier",
    "to check",
    "a verifica",
    655,
    "core"
  ],
  [
    "triste",
    "sad",
    "trist",
    656,
    "core"
  ],
  [
    "content",
    "pleased",
    "mulțumit",
    657,
    "core"
  ],
  [
    "le soin",
    "care",
    "îngrijire",
    658,
    "core"
  ],
  [
    "la blessure",
    "injury",
    "rană",
    659,
    "core"
  ],
  [
    "la pièce",
    "room",
    "încăpere",
    660,
    "core"
  ],
  [
    "contrôler",
    "to inspect",
    "a controla",
    661,
    "core"
  ],
  [
    "considérer",
    "to consider",
    "a considera",
    662,
    "core"
  ],
  [
    "sûr",
    "sure",
    "sigur",
    663,
    "core"
  ],
  [
    "certain",
    "certain (some particular)",
    "anumit",
    664,
    "core"
  ],
  [
    "le genre",
    "kind / category",
    "gen",
    665,
    "core"
  ],
  [
    "la part",
    "share",
    "porție",
    667,
    "core"
  ],
  [
    "juger",
    "to judge",
    "a judeca",
    668,
    "core"
  ],
  [
    "imaginer",
    "to imagine",
    "a imagina",
    669,
    "core"
  ],
  [
    "libre",
    "free",
    "liber",
    670,
    "core"
  ],
  [
    "plein",
    "full",
    "plin",
    671,
    "core"
  ],
  [
    "le terme",
    "term",
    "termen",
    672,
    "core"
  ],
  [
    "l'instant",
    "instant",
    "clipă",
    673,
    "core"
  ],
  [
    "l'endroit",
    "spot",
    "loc",
    674,
    "core"
  ],
  [
    "rêver",
    "to dream",
    "a visa",
    675,
    "core"
  ],
  [
    "réfléchir",
    "to think carefully",
    "a se gândi",
    676,
    "core"
  ],
  [
    "vide",
    "empty",
    "gol",
    677,
    "core"
  ],
  [
    "chaud",
    "hot",
    "cald",
    678,
    "core"
  ],
  [
    "la journée",
    "day (duration)",
    "zi întreagă",
    679,
    "core"
  ],
  [
    "la soirée",
    "evening (duration or event)",
    "seară petrecută",
    680,
    "core"
  ],
  [
    "le monsieur",
    "gentleman",
    "domn",
    681,
    "core"
  ],
  [
    "supposer",
    "to suppose",
    "a presupune",
    682,
    "core"
  ],
  [
    "reconnaître",
    "to recognize",
    "a recunoaște",
    683,
    "core"
  ],
  [
    "froid",
    "cold",
    "rece",
    684,
    "core"
  ],
  [
    "cher",
    "expensive",
    "scump",
    685,
    "core"
  ],
  [
    "la dame",
    "lady",
    "doamnă",
    686,
    "core"
  ],
  [
    "le directeur",
    "director",
    "director",
    688,
    "core"
  ],
  [
    "ignorer",
    "to be unaware of",
    "a nu ști",
    689,
    "core"
  ],
  [
    "douter",
    "to doubt",
    "a se îndoi",
    690,
    "core"
  ],
  [
    "pauvre",
    "poor",
    "sărac",
    691,
    "core"
  ],
  [
    "riche",
    "rich",
    "bogat",
    692,
    "core"
  ],
  [
    "le gars",
    "guy",
    "tip",
    693,
    "core"
  ],
  [
    "le truc",
    "thing (informal)",
    "chestie",
    694,
    "core"
  ],
  [
    "le tour",
    "turn (one’s turn)",
    "rând",
    695,
    "core"
  ],
  [
    "prévoir",
    "to plan ahead",
    "a prevedea",
    696,
    "core"
  ],
  [
    "deviner",
    "to guess",
    "a ghici",
    697,
    "core"
  ],
  [
    "propre",
    "clean",
    "curat",
    698,
    "core"
  ],
  [
    "sale",
    "dirty",
    "murdar",
    699,
    "core"
  ],
  [
    "le rôle",
    "role",
    "rol",
    701,
    "core"
  ],
  [
    "le détail",
    "detail",
    "detaliu",
    702,
    "core"
  ],
  [
    "se souvenir",
    "to remember",
    "a-și aminti",
    703,
    "core"
  ],
  [
    "rappeler",
    "to remind",
    "a aminti cuiva",
    704,
    "core"
  ],
  [
    "clair",
    "clear",
    "clar",
    705,
    "core"
  ],
  [
    "noir",
    "black",
    "negru",
    706,
    "core"
  ],
  [
    "le milieu",
    "middle",
    "mijloc (poziție)",
    707,
    "core"
  ],
  [
    "le sort",
    "fate",
    "soartă",
    709,
    "core"
  ],
  [
    "répéter",
    "to repeat",
    "a repeta",
    710,
    "core"
  ],
  [
    "raconter",
    "to tell (a story)",
    "a povesti",
    711,
    "core"
  ],
  [
    "blanc",
    "white",
    "alb",
    712,
    "core"
  ],
  [
    "rouge",
    "red",
    "roșu",
    713,
    "core"
  ],
  [
    "l'époque",
    "era",
    "epocă",
    714,
    "core"
  ],
  [
    "le signe",
    "sign",
    "semn",
    715,
    "core"
  ],
  [
    "la scène",
    "scene",
    "scenă",
    716,
    "core"
  ],
  [
    "annoncer",
    "to announce",
    "a anunța",
    717,
    "core"
  ],
  [
    "déclarer",
    "to declare",
    "a declara",
    718,
    "core"
  ],
  [
    "bleu",
    "blue",
    "albastru",
    719,
    "core"
  ],
  [
    "vert",
    "green",
    "verde",
    720,
    "core"
  ],
  [
    "le secours",
    "rescue",
    "salvare",
    721,
    "core"
  ],
  [
    "la surprise",
    "surprise",
    "surpriză",
    722,
    "core"
  ],
  [
    "le souci",
    "worry",
    "grijă",
    723,
    "core"
  ],
  [
    "affirmer",
    "to assert",
    "a afirma",
    724,
    "core"
  ],
  [
    "avouer",
    "to confess",
    "a mărturisi",
    725,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "avouer",
      "note": "",
      "expression": false
    }
  ],
  [
    "jaune",
    "yellow",
    "galben",
    726,
    "core"
  ],
  [
    "gris",
    "grey",
    "gri",
    727,
    "core"
  ],
  [
    "la plupart",
    "most",
    "majoritatea",
    728,
    "core"
  ],
  [
    "la peine",
    "sorrow",
    "mâhnire",
    729,
    "core"
  ],
  [
    "la pitié",
    "pity",
    "milă",
    730,
    "core"
  ],
  [
    "mentir",
    "to lie",
    "a minți",
    731,
    "core"
  ],
  [
    "promettre",
    "to promise",
    "a promite",
    732,
    "core"
  ],
  [
    "brun",
    "brown",
    "maro",
    733,
    "core"
  ],
  [
    "rose",
    "pink",
    "roz",
    734,
    "core"
  ],
  [
    "la honte",
    "shame",
    "rușine",
    735,
    "core"
  ],
  [
    "l'honneur",
    "honour",
    "onoare",
    736,
    "core"
  ],
  [
    "la présence",
    "presence",
    "prezență",
    737,
    "core"
  ],
  [
    "prouver",
    "to prove",
    "a dovedi",
    738,
    "core"
  ],
  [
    "signifier",
    "to mean",
    "a însemna",
    739,
    "core"
  ],
  [
    "doux",
    "soft",
    "moale",
    740,
    "core"
  ],
  [
    "dur",
    "hard",
    "dur",
    741,
    "core"
  ],
  [
    "l'absence",
    "absence",
    "absență",
    742,
    "core"
  ],
  [
    "la charge",
    "load",
    "sarcină",
    743,
    "core"
  ],
  [
    "le front",
    "forehead",
    "frunte",
    744,
    "core"
  ],
  [
    "exprimer",
    "to express",
    "a exprima",
    745,
    "core"
  ],
  [
    "prononcer",
    "to pronounce",
    "a pronunța",
    746,
    "core"
  ],
  [
    "rapide",
    "fast",
    "rapid",
    747,
    "core"
  ],
  [
    "lent",
    "slow",
    "lent",
    748,
    "core"
  ],
  [
    "l'épaule",
    "shoulder",
    "umăr",
    749,
    "core"
  ],
  [
    "le doigt",
    "finger",
    "deget",
    750,
    "core"
  ],
  [
    "le cou",
    "neck",
    "gât",
    751,
    "core"
  ],
  [
    "crier",
    "to shout",
    "a striga",
    752,
    "core"
  ],
  [
    "chanter",
    "to sing",
    "a cânta",
    753,
    "core"
  ],
  [
    "normal",
    "normal",
    "normal",
    754,
    "core"
  ],
  [
    "étrange",
    "strange",
    "ciudat",
    755,
    "core"
  ],
  [
    "la dent",
    "tooth",
    "dinte",
    756,
    "core"
  ],
  [
    "le genou",
    "knee",
    "genunchi",
    757,
    "core"
  ],
  [
    "le ventre",
    "belly",
    "burtă",
    758,
    "core"
  ],
  [
    "rire",
    "to laugh",
    "a râde",
    759,
    "core"
  ],
  [
    "sourire",
    "to smile",
    "a zâmbi",
    760,
    "core"
  ],
  [
    "drôle",
    "funny",
    "amuzant",
    761,
    "core"
  ],
  [
    "gentil",
    "kind",
    "amabil",
    762,
    "core"
  ],
  [
    "la foule",
    "crowd",
    "mulțime",
    763,
    "core"
  ],
  [
    "la cour",
    "courtyard",
    "curte",
    764,
    "core"
  ],
  [
    "le quartier",
    "neighbourhood",
    "cartier",
    765,
    "core"
  ],
  [
    "pleurer",
    "to cry",
    "a plânge",
    766,
    "core"
  ],
  [
    "embrasser",
    "to kiss",
    "a săruta",
    767,
    "core"
  ],
  [
    "méchant",
    "mean / unkind",
    "răutăcios",
    768,
    "core"
  ],
  [
    "sérieux",
    "serious",
    "serios",
    769,
    "core"
  ],
  [
    "le village",
    "village",
    "sat",
    770,
    "core"
  ],
  [
    "la région",
    "region",
    "regiune",
    771,
    "core"
  ],
  [
    "le passage",
    "passage",
    "trecere",
    772,
    "core"
  ],
  [
    "plaire",
    "to be pleasing to someone",
    "a fi pe placul cuiva",
    773,
    "core"
  ],
  [
    "désirer",
    "to desire",
    "a dori",
    774,
    "core"
  ],
  [
    "seconde",
    "second (time unit)",
    "secundă",
    775,
    "core"
  ],
  [
    "la sortie",
    "exit",
    "ieșire",
    777,
    "core"
  ],
  [
    "l'entrée",
    "entrance",
    "intrare",
    778,
    "core"
  ],
  [
    "le son",
    "sound",
    "sunet",
    779,
    "core"
  ],
  [
    "préférer",
    "to prefer",
    "a prefera",
    780,
    "core"
  ],
  [
    "détester",
    "to hate",
    "a detesta",
    781,
    "core"
  ],
  [
    "la chanson",
    "song",
    "cântec",
    784,
    "core"
  ],
  [
    "le spectacle",
    "performance",
    "spectacol",
    785,
    "core"
  ],
  [
    "l'art",
    "art",
    "artă",
    786,
    "core"
  ],
  [
    "adorer",
    "to adore",
    "a adora",
    787,
    "core"
  ],
  [
    "respecter",
    "to respect",
    "a respecta",
    788,
    "core"
  ],
  [
    "la beauté",
    "beauty",
    "frumusețe",
    791,
    "core"
  ],
  [
    "le caractère",
    "character",
    "caracter",
    792,
    "core"
  ],
  [
    "le geste",
    "gesture",
    "gest",
    793,
    "core"
  ],
  [
    "remercier",
    "to thank",
    "a mulțumi",
    794,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "remercie",
      "note": "Il remercie = he thanks.",
      "expression": false
    }
  ],
  [
    "excuser",
    "to excuse",
    "a scuza",
    795,
    "core"
  ],
  [
    "le cri",
    "shout (noun)",
    "strigăt",
    798,
    "core"
  ],
  [
    "la marche",
    "walking",
    "mers",
    799,
    "core"
  ],
  [
    "la course",
    "race",
    "cursă",
    800,
    "core"
  ],
  [
    "pardonner",
    "to forgive",
    "a ierta",
    801,
    "core"
  ],
  [
    "prier",
    "to pray",
    "a se ruga",
    802,
    "core"
  ],
  [
    "le modèle",
    "model",
    "model",
    805,
    "core"
  ],
  [
    "la marque",
    "brand",
    "marcă",
    806,
    "core"
  ],
  [
    "la conscience",
    "conscience",
    "conștiință",
    807,
    "core"
  ],
  [
    "inviter",
    "to invite",
    "a invita",
    808,
    "core"
  ],
  [
    "partager",
    "to share",
    "a împărți",
    809,
    "core"
  ],
  [
    "le défaut",
    "defect",
    "defect",
    812,
    "core"
  ],
  [
    "le manque",
    "lack",
    "lipsă",
    813,
    "core"
  ],
  [
    "l'accident",
    "accident",
    "accident",
    814,
    "core"
  ],
  [
    "participer",
    "to participate",
    "a participa",
    815,
    "core"
  ],
  [
    "organiser",
    "to organize",
    "a organiza",
    816,
    "core"
  ],
  [
    "la crise",
    "crisis",
    "criză",
    819,
    "core"
  ],
  [
    "le poste",
    "position / job",
    "post",
    820,
    "core"
  ],
  [
    "la fonction",
    "function",
    "funcție",
    821,
    "core"
  ],
  [
    "réunir",
    "to gather",
    "a reuni",
    822,
    "core"
  ],
  [
    "joindre",
    "to contact",
    "a contacta",
    823,
    "core"
  ],
  [
    "l'activité",
    "activity",
    "activitate",
    826,
    "core"
  ],
  [
    "la salle",
    "hall",
    "sală",
    827,
    "core"
  ],
  [
    "la glace",
    "ice cream",
    "înghețată",
    828,
    "core"
  ],
  [
    "séparer",
    "to separate",
    "a separa",
    829,
    "core"
  ],
  [
    "remplacer",
    "to replace",
    "a înlocui",
    830,
    "core"
  ],
  [
    "sérieusement",
    "seriously",
    "serios",
    831,
    "core"
  ],
  [
    "complètement",
    "completely",
    "complet",
    832,
    "core"
  ],
  [
    "le trou",
    "hole",
    "gaură",
    833,
    "core"
  ],
  [
    "la limite",
    "limit",
    "limită",
    834,
    "core"
  ],
  [
    "le siècle",
    "century",
    "secol",
    835,
    "core"
  ],
  [
    "comparer",
    "to compare",
    "a compara",
    836,
    "core"
  ],
  [
    "distinguer",
    "to distinguish",
    "a distinge",
    837,
    "core"
  ],
  [
    "finalement",
    "finally",
    "în cele din urmă",
    838,
    "core"
  ],
  [
    "immédiatement",
    "immediately",
    "imediat",
    839,
    "core"
  ],
  [
    "le lendemain",
    "the next day",
    "ziua următoare",
    841,
    "knowt",
    {
      "source": "Un capitaine de quinze ans",
      "form": "lendemain",
      "note": "",
      "expression": false
    }
  ],
  [
    "la veille",
    "the day before",
    "ziua precedentă",
    842,
    "core"
  ],
  [
    "contenir",
    "to contain",
    "a conține",
    843,
    "core"
  ],
  [
    "appartenir",
    "to belong",
    "a aparține",
    844,
    "core"
  ],
  [
    "probablement",
    "probably",
    "probabil",
    846,
    "core"
  ],
  [
    "posséder",
    "to possess",
    "a poseda",
    847,
    "core"
  ],
  [
    "apparemment",
    "apparently",
    "aparent",
    849,
    "core"
  ],
  [
    "notamment",
    "notably",
    "în special",
    850,
    "core"
  ],
  [
    "garder",
    "to keep",
    "a păstra",
    851,
    "knowt"
  ],
  [
    "maintenir",
    "to maintain",
    "a menține",
    852,
    "core"
  ],
  [
    "précisément",
    "precisely",
    "precis",
    853,
    "core"
  ],
  [
    "directement",
    "directly",
    "direct",
    854,
    "core"
  ],
  [
    "soutenir",
    "to support",
    "a susține",
    855,
    "core"
  ],
  [
    "reprendre",
    "to resume",
    "a relua",
    856,
    "core"
  ],
  [
    "debout",
    "standing",
    "în picioare",
    857,
    "core"
  ],
  [
    "assis",
    "seated",
    "așezat",
    858,
    "core"
  ],
  [
    "poursuivre",
    "to pursue",
    "a urmări",
    859,
    "knowt"
  ],
  [
    "cesser",
    "to cease",
    "a înceta",
    860,
    "knowt",
    {
      "source": "Un capitaine de quinze ans",
      "form": "cesse",
      "note": "Il cesse = he stops; cesser de + infinitive = to stop doing something.",
      "expression": false
    }
  ],
  [
    "ouvert",
    "open",
    "deschis",
    861,
    "core"
  ],
  [
    "fermé",
    "closed",
    "închis",
    862,
    "core"
  ],
  [
    "abandonner",
    "to abandon",
    "a abandona",
    864,
    "core"
  ],
  [
    "connu",
    "known",
    "cunoscut",
    865,
    "core"
  ],
  [
    "inconnu",
    "unknown",
    "necunoscut",
    866,
    "core"
  ],
  [
    "commander",
    "to order",
    "a comanda",
    867,
    "core"
  ],
  [
    "réserver",
    "to reserve",
    "a rezerva",
    868,
    "core"
  ],
  [
    "perdu",
    "lost",
    "pierdut",
    869,
    "core"
  ],
  [
    "louer",
    "to rent",
    "a închiria",
    871,
    "core"
  ],
  [
    "coûter",
    "to cost",
    "a costa",
    872,
    "core"
  ],
  [
    "coupable",
    "guilty",
    "vinovat",
    873,
    "core"
  ],
  [
    "innocent",
    "innocent",
    "nevinovat",
    874,
    "core"
  ],
  [
    "dépenser",
    "to spend (money)",
    "a cheltui",
    875,
    "core"
  ],
  [
    "économiser",
    "to save (money)",
    "a economisi",
    876,
    "core"
  ],
  [
    "sombre",
    "dark",
    "întunecat",
    877,
    "core"
  ],
  [
    "lourd",
    "heavy",
    "greu",
    878,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "lourd",
      "note": "",
      "expression": false
    }
  ],
  [
    "prêter",
    "to lend",
    "a împrumuta (cuiva)",
    879,
    "core"
  ],
  [
    "emprunter",
    "to borrow",
    "a împrumuta (de la cineva)",
    880,
    "core"
  ],
  [
    "léger",
    "light in weight",
    "ușor (greutate)",
    881,
    "core"
  ],
  [
    "épais",
    "thick",
    "gros",
    882,
    "knowt"
  ],
  [
    "profiter",
    "to benefit",
    "a profita",
    883,
    "core"
  ],
  [
    "employer",
    "to employ",
    "a angaja",
    884,
    "core"
  ],
  [
    "mince",
    "thin",
    "subțire",
    885,
    "core"
  ],
  [
    "large",
    "wide",
    "larg",
    886,
    "core"
  ],
  [
    "engager",
    "to commit",
    "a se angaja",
    887,
    "core"
  ],
  [
    "occuper",
    "to occupy",
    "a ocupa",
    888,
    "core"
  ],
  [
    "étroit",
    "narrow",
    "îngust",
    889,
    "core"
  ],
  [
    "profond",
    "deep",
    "adânc",
    890,
    "core"
  ],
  [
    "fonctionner",
    "to function",
    "a funcționa",
    891,
    "core"
  ],
  [
    "réparer",
    "to repair",
    "a repara",
    892,
    "core"
  ],
  [
    "sec",
    "dry",
    "uscat",
    893,
    "core"
  ],
  [
    "frais",
    "fresh",
    "proaspăt",
    894,
    "core"
  ],
  [
    "nettoyer",
    "to clean",
    "a curăța",
    895,
    "core"
  ],
  [
    "laver",
    "to wash",
    "a spăla",
    896,
    "core"
  ],
  [
    "rare",
    "rare",
    "rar",
    897,
    "core"
  ],
  [
    "proche",
    "close (nearby)",
    "apropiat",
    898,
    "core"
  ],
  [
    "sécher",
    "to dry",
    "a usca",
    899,
    "core"
  ],
  [
    "allumer",
    "to turn on",
    "a aprinde",
    900,
    "core"
  ],
  [
    "meilleur",
    "better (adjective)",
    "mai bun",
    901,
    "core"
  ],
  [
    "pire",
    "worse",
    "mai rău",
    902,
    "core"
  ],
  [
    "éteindre",
    "to turn off",
    "a stinge",
    903,
    "core"
  ],
  [
    "brûler",
    "to burn",
    "a arde",
    904,
    "core"
  ],
  [
    "nombreux",
    "numerous",
    "numeros",
    905,
    "core"
  ],
  [
    "divers",
    "various",
    "divers",
    906,
    "core"
  ],
  [
    "chauffer",
    "to heat",
    "a încălzi",
    907,
    "core"
  ],
  [
    "cuire",
    "to cook",
    "a găti",
    908,
    "core"
  ],
  [
    "unique",
    "unique",
    "unic",
    909,
    "core"
  ],
  [
    "mélanger",
    "to mix",
    "a amesteca",
    911,
    "core"
  ],
  [
    "verser",
    "to pour",
    "a turna",
    912,
    "core"
  ],
  [
    "néanmoins",
    "nevertheless",
    "cu toate acestea",
    914,
    "core"
  ],
  [
    "respirer",
    "to breathe",
    "a respira",
    915,
    "core"
  ],
  [
    "admettre",
    "to admit",
    "a admite",
    916,
    "core"
  ],
  [
    "sinon",
    "otherwise",
    "altfel",
    917,
    "core"
  ],
  [
    "voire",
    "or even",
    "chiar",
    918,
    "core"
  ],
  [
    "accorder",
    "to grant",
    "a acorda",
    919,
    "core"
  ],
  [
    "accuser",
    "to accuse",
    "a acuza",
    920,
    "core"
  ],
  [
    "environ",
    "approximately",
    "aproximativ",
    922,
    "core"
  ],
  [
    "adresser",
    "to address",
    "a adresa",
    923,
    "core"
  ],
  [
    "agiter",
    "to stir",
    "a agita",
    924,
    "core"
  ],
  [
    "désormais",
    "from now on",
    "de acum înainte",
    925,
    "core"
  ],
  [
    "autrefois",
    "formerly",
    "odinioară",
    926,
    "core"
  ],
  [
    "attacher",
    "to attach",
    "a lega",
    927,
    "core"
  ],
  [
    "arracher",
    "to tear off",
    "a smulge",
    928,
    "core"
  ],
  [
    "bref",
    "brief",
    "scurt",
    929,
    "core"
  ],
  [
    "appuyer",
    "to press",
    "a apăsa",
    930,
    "core"
  ],
  [
    "assister",
    "to attend",
    "a participa la",
    931,
    "core"
  ],
  [
    "causer",
    "to cause",
    "a cauza",
    932,
    "core"
  ],
  [
    "charger",
    "to load",
    "a încărca",
    933,
    "core"
  ],
  [
    "chasser",
    "to hunt",
    "a vâna",
    934,
    "core"
  ],
  [
    "composer",
    "to compose",
    "a compune",
    935,
    "core"
  ],
  [
    "conclure",
    "to conclude",
    "a concluziona",
    936,
    "core"
  ],
  [
    "condamner",
    "to condemn",
    "a condamna",
    937,
    "core"
  ],
  [
    "confier",
    "to entrust",
    "a încredința",
    938,
    "core"
  ],
  [
    "confondre",
    "to confuse",
    "a confunda",
    939,
    "core"
  ],
  [
    "couvrir",
    "to cover",
    "a acoperi",
    940,
    "core"
  ],
  [
    "croiser",
    "to run into someone",
    "a întâlni întâmplător",
    941,
    "core"
  ],
  [
    "céder",
    "to yield",
    "a ceda",
    942,
    "core"
  ],
  [
    "dépasser",
    "to exceed",
    "a depăși",
    943,
    "core"
  ],
  [
    "déposer",
    "to deposit",
    "a depune",
    944,
    "core"
  ],
  [
    "désigner",
    "to designate",
    "a desemna",
    945,
    "core"
  ],
  [
    "détacher",
    "to detach",
    "a detașa",
    946,
    "core"
  ],
  [
    "décrire",
    "to describe",
    "a descrie",
    947,
    "core"
  ],
  [
    "diriger",
    "to manage",
    "a conduce o organizație",
    948,
    "core"
  ],
  [
    "discuter",
    "to discuss",
    "a discuta",
    949,
    "core"
  ],
  [
    "disposer",
    "to arrange",
    "a dispune",
    950,
    "core"
  ],
  [
    "écarter",
    "to move aside",
    "a da la o parte",
    951,
    "core"
  ],
  [
    "échapper",
    "to escape",
    "a scăpa",
    952,
    "core"
  ],
  [
    "éclairer",
    "to light up",
    "a lumina",
    953,
    "core"
  ],
  [
    "éclater",
    "to burst",
    "a izbucni",
    954,
    "core"
  ],
  [
    "écraser",
    "to crush",
    "a zdrobi",
    955,
    "core"
  ],
  [
    "effacer",
    "to erase",
    "a șterge",
    956,
    "core"
  ],
  [
    "enfermer",
    "to lock up",
    "a încuia",
    957,
    "core"
  ],
  [
    "enlever",
    "to remove",
    "a scoate",
    958,
    "core"
  ],
  [
    "entourer",
    "to surround",
    "a înconjura",
    959,
    "core"
  ],
  [
    "entretenir",
    "to maintain (equipment)",
    "a întreține",
    960,
    "core"
  ],
  [
    "éprouver",
    "to experience a feeling",
    "a resimți",
    961,
    "core"
  ],
  [
    "étendre",
    "to extend",
    "a extinde",
    962,
    "core"
  ],
  [
    "étonner",
    "to astonish",
    "a uimi",
    963,
    "core"
  ],
  [
    "exiger",
    "to demand",
    "a cere",
    964,
    "core"
  ],
  [
    "exposer",
    "to expose",
    "a expune",
    965,
    "core"
  ],
  [
    "fixer",
    "to fix",
    "a fixa",
    966,
    "core"
  ],
  [
    "fuir",
    "to flee",
    "a fugi",
    967,
    "core"
  ],
  [
    "glisser",
    "to slide",
    "a aluneca",
    968,
    "core"
  ],
  [
    "indiquer",
    "to indicate",
    "a indica",
    969,
    "core"
  ],
  [
    "informer",
    "to inform",
    "a informa",
    970,
    "core"
  ],
  [
    "interroger",
    "to question",
    "a interoga",
    971,
    "core"
  ],
  [
    "intervenir",
    "to intervene",
    "a interveni",
    972,
    "core"
  ],
  [
    "libérer",
    "to free",
    "a elibera",
    973,
    "core"
  ],
  [
    "marquer",
    "to mark",
    "a marca",
    974,
    "core"
  ],
  [
    "mener",
    "to lead",
    "a conduce un grup",
    975,
    "core"
  ],
  [
    "pénétrer",
    "to enter",
    "a pătrunde",
    976,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "pénètre",
      "note": "Il pénètre = he enters.",
      "expression": false
    }
  ],
  [
    "prétendre",
    "to claim",
    "a pretinde",
    977,
    "core"
  ],
  [
    "publier",
    "to publish",
    "a publica",
    978,
    "core"
  ],
  [
    "regretter",
    "to regret",
    "a regreta",
    979,
    "core"
  ],
  [
    "rejeter",
    "to reject",
    "a respinge",
    980,
    "core"
  ],
  [
    "remettre",
    "to put back",
    "a pune la loc",
    981,
    "core"
  ],
  [
    "renoncer",
    "to give up",
    "a renunța",
    982,
    "core"
  ],
  [
    "résister",
    "to resist",
    "a rezista",
    983,
    "core"
  ],
  [
    "résoudre",
    "to solve",
    "a rezolva",
    984,
    "core"
  ],
  [
    "ressembler",
    "to resemble",
    "a semăna",
    985,
    "core"
  ],
  [
    "rompre",
    "to break off (a relationship / agreement)",
    "a rupe o relație",
    986,
    "core"
  ],
  [
    "saisir",
    "to seize",
    "a apuca",
    987,
    "core"
  ],
  [
    "secouer",
    "to shake",
    "a scutura",
    988,
    "core"
  ],
  [
    "serrer",
    "to tighten",
    "a strânge",
    989,
    "core"
  ],
  [
    "soumettre",
    "to submit",
    "a supune",
    991,
    "core"
  ],
  [
    "souffler",
    "to blow",
    "a sufla",
    992,
    "core"
  ],
  [
    "supporter",
    "to tolerate",
    "a suporta",
    993,
    "core"
  ],
  [
    "surprendre",
    "to surprise",
    "a surprinde",
    994,
    "core"
  ],
  [
    "traduire",
    "to translate",
    "a traduce",
    995,
    "core"
  ],
  [
    "transmettre",
    "to transmit",
    "a transmite",
    996,
    "core"
  ],
  [
    "unir",
    "to unite",
    "a uni",
    997,
    "core"
  ],
  [
    "vaincre",
    "to defeat",
    "a învinge",
    998,
    "core",
    {
      "source": "Un capitaine de quinze ans",
      "form": "vaincus",
      "note": "vaincus = defeated (masculine plural past participle).",
      "expression": false
    }
  ],
  [
    "viser",
    "to aim",
    "a viza",
    999,
    "core"
  ],
  [
    "la dinde",
    "turkey",
    "curcan",
    1021,
    "knowt"
  ],
  [
    "enseigner",
    "to teach",
    "a preda",
    1022,
    "knowt"
  ],
  [
    "tout seul",
    "all alone",
    "complet singur",
    1023,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "compter sur nous",
    "to count on us",
    "a conta pe noi",
    1024,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "obéir",
    "to obey",
    "a asculta de",
    1025,
    "knowt"
  ],
  [
    "la rencontre",
    "meeting / encounter",
    "întâlnire",
    1026,
    "knowt"
  ],
  [
    "la paille",
    "straw",
    "pai",
    1027,
    "knowt"
  ],
  [
    "séché",
    "dried",
    "uscat",
    1028,
    "knowt"
  ],
  [
    "un abri",
    "shelter",
    "adăpost",
    1029,
    "knowt",
    {
      "source": "Un capitaine de quinze ans",
      "form": "abri",
      "note": "",
      "expression": false
    }
  ],
  [
    "le tapis",
    "rug",
    "covor",
    1030,
    "knowt"
  ],
  [
    "le repos",
    "rest",
    "odihnă",
    1031,
    "knowt"
  ],
  [
    "pour sa part",
    "for one's part",
    "la rândul său",
    1032,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "le couteau",
    "knife",
    "cuțit",
    1033,
    "knowt",
    {
      "source": "Un capitaine de quinze ans",
      "form": "couteau",
      "note": "",
      "expression": false
    }
  ],
  [
    "ricaner",
    "to snicker",
    "a chicoti răutăcios",
    1034,
    "knowt"
  ],
  [
    "le vignoble",
    "vineyard",
    "podgorie",
    1035,
    "knowt"
  ],
  [
    "les vendanges",
    "grape harvest",
    "culesul strugurilor",
    1036,
    "knowt"
  ],
  [
    "la puissance",
    "power / strength",
    "putere (capacitate)",
    1037,
    "knowt"
  ],
  [
    "rendre quelqu'un heureux",
    "to make someone happy",
    "a face pe cineva fericit",
    1038,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "issu de",
    "originating from",
    "provenit din",
    1039,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "se baigner",
    "to go for a swim",
    "a se scălda",
    1040,
    "knowt"
  ],
  [
    "la folie",
    "madness",
    "nebunie",
    1041,
    "knowt"
  ],
  [
    "le cépage",
    "grape variety",
    "soi de struguri",
    1042,
    "knowt"
  ],
  [
    "faire du tort",
    "to do harm",
    "a face rău",
    1043,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "le but",
    "goal / purpose",
    "scop",
    1044,
    "knowt"
  ],
  [
    "se plaindre",
    "to complain",
    "a se plânge",
    1045,
    "knowt"
  ],
  [
    "enrhumé",
    "having a cold",
    "răcit",
    1046,
    "knowt"
  ],
  [
    "la guimauve",
    "marshmallow",
    "bezea moale",
    1047,
    "knowt"
  ],
  [
    "paresseux",
    "lazy",
    "leneș",
    1048,
    "knowt"
  ],
  [
    "plus élevé",
    "higher",
    "mai ridicat",
    1049,
    "knowt"
  ],
  [
    "la cérémonie de remise des diplômes",
    "graduation ceremony",
    "ceremonia de absolvire",
    1050,
    "knowt"
  ],
  [
    "gagner le SMIC",
    "to earn the minimum wage",
    "a câștiga salariul minim",
    1051,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "un smicard",
    "minimum-wage earner",
    "persoană care câștigă salariul minim",
    1052,
    "knowt"
  ],
  [
    "mensuel",
    "monthly",
    "lunar",
    1053,
    "knowt"
  ],
  [
    "le boulot",
    "job (informal)",
    "slujbă (informal)",
    1054,
    "knowt"
  ],
  [
    "faire les courses",
    "to do the grocery shopping",
    "a face cumpărăturile",
    1055,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "l'échelle",
    "ladder",
    "scară mobilă",
    1056,
    "knowt"
  ],
  [
    "de vive voix",
    "by speaking directly",
    "prin viu grai",
    1057,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "être en veille",
    "to be on standby",
    "a fi în așteptare",
    1058,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "crier au secours",
    "to shout for help",
    "a striga după ajutor",
    1059,
    "knowt",
    {
      "expression": true
    }
  ],
  [
    "les réseaux sociaux",
    "social media",
    "rețele sociale",
    1060,
    "knowt"
  ],
  [
    "vif",
    "lively",
    "vioi",
    1061,
    "knowt"
  ],
  [
    "maigre",
    "skinny",
    "slab (corporal)",
    1062,
    "knowt"
  ],
  [
    "l'œuvre",
    "work of art",
    "operă",
    1063,
    "knowt"
  ],
  [
    "rompu",
    "broken off",
    "rupt",
    1064,
    "knowt"
  ],
  [
    "attristé",
    "saddened",
    "întristat",
    1065,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "attristé",
      "note": "Past participle of attrister (to sadden).",
      "expression": false
    }
  ],
  [
    "comme tel",
    "as such",
    "ca atare",
    1066,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "comme tel",
      "note": "Feminine: comme telle.",
      "expression": true
    }
  ],
  [
    "noyé",
    "drowned",
    "înecat",
    1067,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "noyé",
      "note": "Past participle of noyer (to drown).",
      "expression": false
    }
  ],
  [
    "le fusil",
    "rifle",
    "pușcă",
    1068,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "fusil",
      "note": "",
      "expression": false
    }
  ],
  [
    "quant à",
    "as for",
    "cât despre",
    1069,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "quant",
      "note": "Normally used as quant à; not quand (when).",
      "expression": true
    }
  ],
  [
    "faire des allées et venues",
    "to go back and forth",
    "a se duce și a se întoarce repetat",
    1070,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "faire des allées et venues",
      "note": "",
      "expression": true
    }
  ],
  [
    "le sifflement",
    "whistling sound",
    "șuierat",
    1071,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "sifflement",
      "note": "",
      "expression": false
    }
  ],
  [
    "aigu",
    "high-pitched (sound)",
    "ascuțit (sunet)",
    1072,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "aigu",
      "note": "Feminine: aiguë / aigüe.",
      "expression": false
    }
  ],
  [
    "l’autruche",
    "ostrich",
    "struț",
    1073,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "autruches",
      "note": "Plural: les autruches.",
      "expression": false
    }
  ],
  [
    "se reposer",
    "to rest",
    "a se odihni",
    1074,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "se reposer",
      "note": "",
      "expression": false
    }
  ],
  [
    "je viens d’être",
    "I have just been",
    "tocmai am fost",
    1075,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "je viens d’être",
      "note": "Venir de + infinitive expresses the recent past.",
      "expression": true
    }
  ],
  [
    "mordu",
    "bitten",
    "mușcat",
    1076,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "mordu",
      "note": "Past participle of mordre (to bite).",
      "expression": false
    }
  ],
  [
    "oser",
    "to dare",
    "a îndrăzni",
    1077,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "ose",
      "note": "Il ose = he dares.",
      "expression": false
    }
  ],
  [
    "méchamment",
    "meanly",
    "cu răutate",
    1078,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "méchamment",
      "note": "",
      "expression": false
    }
  ],
  [
    "puissant",
    "powerful",
    "puternic",
    1079,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "puissant",
      "note": "",
      "expression": false
    }
  ],
  [
    "supplier",
    "to beg (plead)",
    "a implora",
    1080,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "supplie",
      "note": "Il supplie = he begs.",
      "expression": false
    }
  ],
  [
    "le radeau",
    "raft",
    "plută",
    1081,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "radeau",
      "note": "",
      "expression": false
    }
  ],
  [
    "à peine levée",
    "barely up (out of bed)",
    "abia ridicată din pat",
    1082,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "à peine levée",
      "note": "Feminine singular; depending on context, levée can also refer to something raised. Masculine: à peine levé.",
      "expression": true
    }
  ],
  [
    "parvenir",
    "to manage to",
    "a reuși să",
    1083,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "parvient",
      "note": "Il parvient à + infinitive = he manages to. Parvenir à un lieu = to reach a place.",
      "expression": false
    }
  ],
  [
    "la flèche",
    "arrow",
    "săgeată",
    1084,
    "book",
    {
      "source": "Un capitaine de quinze ans",
      "form": "flèches",
      "note": "Plural: les flèches.",
      "expression": false
    }
  ],
  [
    "une citrouille",
    "pumpkin",
    "dovleac",
    1085,
    "core"
  ],
  [
    "embaucher",
    "to hire",
    "a angaja",
    1086,
    "core"
  ],
  [
    "une formation",
    "training; training course",
    "formare profesională; curs de pregătire",
    1087,
    "core"
  ],
  [
    "éternuer",
    "to sneeze",
    "a strănuta",
    1088,
    "core"
  ],
  [
    "gérer",
    "to manage; to handle",
    "a gestiona; a administra",
    1089,
    "core"
  ],
  [
    "avertir",
    "to warn; to notify",
    "a avertiza; a înștiința",
    1090,
    "core"
  ],
  [
    "un enjeu",
    "stake; what is at stake",
    "miză; ceea ce este în joc",
    1091,
    "core"
  ],
  [
    "un scrutin",
    "ballot; vote",
    "scrutin; vot",
    1092,
    "core"
  ],
  [
    "le scrutin présidentiel",
    "presidential election; presidential vote",
    "scrutin prezidențial; alegeri prezidențiale",
    1093,
    "core",
    {
      "expression": true
    }
  ],
  [
    "bénéfique",
    "beneficial",
    "benefic; favorabil",
    1094,
    "core"
  ],
  [
    "une hausse",
    "increase; rise",
    "creștere; majorare",
    1095,
    "core"
  ],
  [
    "la volaille",
    "poultry",
    "păsări de curte; carne de pasăre",
    1096,
    "core"
  ],
  [
    "moulu",
    "ground; milled",
    "măcinat",
    1097,
    "core",
    {
      "form": "moulu / moulue",
      "note": "Du café moulu = ground coffee = cafea măcinată. Feminine singular: moulue."
    }
  ]
];
