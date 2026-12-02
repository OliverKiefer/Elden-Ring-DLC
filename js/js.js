// ============================================================================
// 1. ÚJ: FIREBASE KONFIGURÁCIÓ — IDE ILLESZD BE A SAJÁT FIREBASE KULCSAIDAT!
// ============================================================================
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBfq1V1FTuVtkFG2IjgHb-nTzUDfaZHqyk",
  authDomain: "elden-ring-dlc-90760.firebaseapp.com",
  projectId: "elden-ring-dlc-90760",
  storageBucket: "elden-ring-dlc-90760.firebasestorage.app",
  messagingSenderId: "419716639279",
  appId: "1:419716639279:web:a338402343b5285132f4da",
  measurementId: "G-1W30MP1W8N"
};

const CATEGORIES = [
  "Összes",
  "Weapons",
  "Sacred Seals",
  "Incantations",
  "Buffs",
  "Armor",
  "Ashes of War",
  "Talismans",
  "Stats & Leveling"
];

const TRACKABLE_CATEGORIES = [
  "Weapons",
  "Sacred Seals",
  "Incantations",
  "Buffs",
  "Armor",
  "Ashes of War",
  "Talismans"
];

const STORAGE_KEY = "sote_faith_tracker_v3";
const DB_NAME = "SoteFaithTrackerDB";
const DB_VERSION = 1;
const USERS_LS_KEY = "sote_faith_users_mirror_v1";
const SESSION_LS_KEY = "sote_faith_session_v1";

const PROPHET_PRESETS = {
  lv7: {
    label: "Kezdő (LV 7)",
    stats: { vigor: 10, mind: 14, endurance: 8, strength: 11, dexterity: 10, intelligence: 7, faith: 16, arcane: 10 }
  },
  lv25: {
    label: "LV 25",
    stats: { vigor: 18, mind: 18, endurance: 8, strength: 11, dexterity: 10, intelligence: 7, faith: 24, arcane: 10 }
  },
  lv50: {
    label: "LV 50",
    stats: { vigor: 25, mind: 22, endurance: 10, strength: 11, dexterity: 10, intelligence: 7, faith: 35, arcane: 10 }
  },
  lv100: {
    label: "LV 100",
    stats: { vigor: 40, mind: 28, endurance: 15, strength: 11, dexterity: 10, intelligence: 7, faith: 60, arcane: 10 }
  },
  lv150: {
    label: "LV 150",
    stats: { vigor: 60, mind: 30, endurance: 18, strength: 11, dexterity: 10, intelligence: 7, faith: 80, arcane: 10 }
  }
};

const DEFAULT_STATS = [
  { key: "vigor", name: "Vigor", current: 10, target: 60 },
  { key: "mind", name: "Mind", current: 14, target: 30 },
  { key: "endurance", name: "Endurance", current: 8, target: 18 },
  { key: "strength", name: "Strength", current: 11, target: 11 },
  { key: "dexterity", name: "Dexterity", current: 10, target: 10 },
  { key: "intelligence", name: "Intelligence", current: 7, target: 7 },
  { key: "faith", name: "Faith", current: 16, target: 80, highlight: true },
  { key: "arcane", name: "Arcane", current: 10, target: 10 }
];

const CATEGORY_SILHOUETTES = {
  "Weapons": `<svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M50 10L18 42M50 10L44 10L14 40M50 10L50 16L20 46M13 39L21 47M16 44L9 51M7 53L11 49" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  "Sacred Seals": `<svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="32" cy="24" r="12"/><circle cx="32" cy="24" r="5"/><path d="M25 34C22 42 26 52 32 54C38 52 42 42 39 34" stroke-linecap="round"/></svg>`,
  "Incantations": `<svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="16" y="12" width="32" height="40" rx="3"/><path d="M32 20L35 28L43 31L35 34L32 42L29 34L21 31L29 28Z" stroke-linejoin="round"/></svg>`,
  "Buffs": `<svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="32" cy="32" r="14"/><path d="M32 10V16M32 48V54M10 32H16M48 32H54M17 17L21 21M43 43L47 47M47 17L43 21M21 43L17 47" stroke-linecap="round"/></svg>`,
  "Armor": `<svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 14L32 18L42 14L50 22L46 32L42 29V50H22V29L18 32L14 22L22 14Z" stroke-linejoin="round"/></svg>`,
  "Ashes of War": `<svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M32 10L46 28L32 54L18 28L32 10Z" stroke-linejoin="round"/><path d="M32 18V44M24 28H40" stroke-linecap="round"/></svg>`,
  "Talismans": `<svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="32,10 50,32 32,54 14,32"/><circle cx="32" cy="32" r="7"/></svg>`
};

const DEFAULT_ITEMS = [
  {
    id: "godslayers-seal",
    name: "Godslayer's Seal",
    subtitle: "Best Mid-Game Faith Seal",
    category: "Sacred Seals",
    source: "Base Game",
    image: "",
    fpCost: "",
    requirements: "Strength 4, Faith 27 — 27 és 68 Faith között a legjobb Incant Scalinget adja, +10%-kal erősíti a Black Flame varázslatokat.",
    location: "Limgrave — Stormveil Castle (alagsori raktár)",
    howToGet: "A Rampart Tower Grace-től menj le a belső udvar aljára, majd a patkányos pincébe. A pince végében 1 db Stonesword Key-jel nyisd ki a ködfalat, és a ládából vedd ki a pecsétet.",
    bossRequired: "",
    bossNote: "Nem kell bosst megölni hozzá (csak pár patkány van lent)",
    synergy: "Kezdéstől egészen 68 Faith-ig ez a legerősebb pecséted; utána válts Erdtree Sealre.",
    collected: false
  },
  {
    id: "erdtree-seal",
    name: "Erdtree Seal",
    subtitle: "Best for High Faith",
    category: "Sacred Seals",
    source: "Base Game",
    image: "",
    fpCost: "",
    requirements: "Faith 40 (0.0 súly) — 69+ Faith felett a legmagasabb sebzésű pecsét az egész játékban (S Faith skálázás).",
    location: "Mt. Gelmir — Volcano Manor (Prison Town)",
    howToGet: "A Prison Town Church Grace-től haladj a láva feletti épületeken át a Guest Hall irányába. Az alsó utcán egy nyitott épület/cella padlóján, egy holttesten találod.",
    bossRequired: "",
    bossNote: "Nem kötelező bosst megölni hozzá (egy Omenkiller őrzi a környéket)",
    synergy: "80 Faith-nél verhetetlen főkézben; ha másik iskolát (pl. Dragon Cult) használsz, tartsd a másikat a bal kezedben a bónuszért.",
    collected: false
  },
  {
    id: "blasphemous-blade",
    name: "Blasphemous Blade",
    subtitle: "Best Overall Faith Weapon",
    category: "Weapons",
    source: "Base Game",
    image: "",
    fpCost: "30 FP (Skill)",
    requirements: "Strength 22, Dexterity 15, Faith 21 — Greatsword; a Taker's Flames skill tűzhulláma gyógyít találatkor, és minden megölt ellenfél után is HP-t tölt.",
    location: "Roundtable Hold — Enia, the Finger Reader (Remembrance csere)",
    howToGet: "Teljesítsd Tanith összes megbízását a Volcano Manorban (ami közvetlenül a bosshoz teleportál), vagy járd végig a kazamatát az Audience Pathway Grace-ig, majd váltsd be a Remembrance of the Blasphemous-t.",
    bossRequired: "God-Devouring Serpent / Rykard, Lord of Blasphemy",
    bossNote: "",
    synergy: "Fire-Shrouding Cracked Tear + Flame, Grant Me Strength + Talisman of the Dread kombóval szinte halhatatlanná tesz.",
    collected: false
  },
  {
    id: "euporia",
    name: "Euporia",
    subtitle: "Best Pure Faith Weapon (DLC)",
    category: "Weapons",
    source: "Shadow of the Erdtree",
    image: "",
    fpCost: "20 FP (Skill)",
    requirements: "Strength 16, Dexterity 16, Faith 24 — Twinblade; folyamatos találatokkal feltölti a pengét, ami brutális Holy sebzést és lézersugarat ad.",
    location: "Enir-Ilim — Rejtett alsó szentély (Belurat felett)",
    howToGet: "A Spiral Rise Grace-től indulj lefelé a lépcsőkön a tetőkre, ugorj ki az ablakon a külső párkányokra, ereszkedj le a torony szélére, ugorj át a szakadékon, majd két lifttel menj le a rejtett templomba.",
    bossRequired: "Messmer the Impaler & Romina, Saint of the Bud (Enir-Ilim megnyitásához)",
    bossNote: "",
    synergy: "Rotten Winged Sword Insignia + Millicent's Prosthesis + Holy-Shrouding Cracked Tear kombóval pillanatok alatt feltöltődik.",
    collected: false
  },
  {
    id: "flaming-strike",
    name: "Flaming Strike",
    subtitle: "Best General Flame Art Ash of War",
    category: "Ashes of War",
    source: "Base Game",
    image: "",
    fpCost: "14 FP",
    requirements: "Kardokra, nagykardokra, baltákra, kalapácsokra, lándzsákra, alabárdokra stb. rakható (Flame Art affinitással).",
    location: "Caelid — Redmane Castle mögötti temető",
    howToGet: "Az Impassable Greatbridge Grace-től kerüld meg a Redmane Castle-t a jobb oldali sziklafal és a tengerpart menti ösvényen a vár mögötti kis temetőig.",
    bossRequired: "",
    bossNote: "Csak egy Teardrop Scarab-ot kell leütni a temetőben",
    synergy: "Az L2 lángcsóva után az R2 csapás +90 Fire sebzéssel vonja be a fegyvert 40 másodpercre.",
    collected: false
  },
  {
    id: "flame-spear",
    name: "Flame Spear",
    subtitle: "Best DLC Flame Art Ash of War",
    category: "Ashes of War",
    source: "Shadow of the Erdtree",
    image: "",
    fpCost: "16 FP",
    requirements: "Nagykardokra (pl. Fire Knight's Greatsword), lándzsákra, Heavy Thrusting Swordokra és Twinblade-ekre rakható.",
    location: "Scadu Altus — Shadow Keep (Specimen Storehouse előtti híd/udvar)",
    howToGet: "Győzd le a Shadow Keep főkapujánál a bosst, majd haladj át a lángszórós hajókkal teli udvaron a Specimen Storehouse bejárata felé.",
    bossRequired: "Golden Hippopotamus & Fire Knight Kood",
    bossNote: "",
    synergy: "Tölthető képesség, így a Godfrey Icon +15%-kal növeli a sebzését, emellett lánggal vonja be a pengét.",
    collected: false
  },
  {
    id: "flame-skewer",
    name: "Flame Skewer",
    subtitle: "Best Aggressive DLC Fire Option",
    category: "Ashes of War",
    source: "Shadow of the Erdtree",
    image: "",
    fpCost: "18 FP",
    requirements: "Kardokra, nagykardokra, baltákra, lándzsákra, alabárdokra stb. rakható.",
    location: "Scadu Altus — Church of the Crusade",
    howToGet: "A Highroad Cross Grace-től indulj nyugat/északnyugat felé a dombtetőn álló Church of the Crusade romos templomához, ahol belépéskor megtámad az invader.",
    bossRequired: "Fire Knight Queelign (NPC Invader)",
    bossNote: "",
    synergy: "Gyors előreugró döfés követő csapással, ami azonnal Fire buffot tesz a fegyveredre.",
    collected: false
  },
  {
    id: "knights-lightning-spear",
    name: "Knight's Lightning Spear",
    subtitle: "Best General Offensive Incantation",
    category: "Incantations",
    source: "Shadow of the Erdtree",
    image: "",
    fpCost: "28 FP",
    requirements: "Faith 36 | 28 FP | 1 Memory Slot — Egy nagy villámdárdát és több kísérő mini-dárdát lő ki; tölthető.",
    location: "Ancient Ruins of Rauh (alsó völgy) — Scorpion River Catacombs",
    howToGet: "Az Ancient Ruins Base Grace-től kövesd a folyót délnyugatra a katakombáig. Bent a második tüskés mennyezet-csapdás terem végén a bal oldali lyukon ess le a titkos alsó járatba.",
    bossRequired: "",
    bossNote: "Nem kell a katakomba főbossát megölni (egy Black Knight őrzi az oltárt)",
    synergy: "Godfrey Icon + Lightning Scorpion Charm + Death Knight Set + Gravel Stone Seal (bal kézben) kombinációval elképesztő DPS.",
    collected: false
  },
  {
    id: "catch-flame",
    name: "Catch Flame",
    subtitle: "Best Close-Range Incantation",
    category: "Incantations",
    source: "Base Game",
    image: "",
    fpCost: "10 FP",
    requirements: "Faith 8 | 10 FP | 1 Memory Slot — Villámgyors közelharci tűzcsapás, futás és ugrás közben is azonnal elsüthető.",
    location: "Roundtable Hold — Brother Corhyn (600 Runa, Prophet kasztnak alapból megvan)",
    howToGet: "Utazz a Roundtable Holdba (miután Melina meghívott), és vedd meg Brother Corhyntól a főteremben.",
    bossRequired: "",
    bossNote: "Senkit nem kell megölni hozzá",
    synergy: "Radagon Iconnal szinte nulla kasztolási ideje van; úgy működik, mint egy gyors tőr.",
    collected: false
  },
  {
    id: "ancient-dragons-lightning-strike",
    name: "Ancient Dragons' Lightning Strike",
    subtitle: "Best Large Boss Killer",
    category: "Incantations",
    source: "Base Game",
    image: "",
    fpCost: "36 FP",
    requirements: "Faith 26 | 36 FP | 1 Memory Slot — Vörös villámokat idéz le nagy területen; tölthető, hatalmas bossokat másodpercek alatt ledarál.",
    location: "Crumbling Farum Azula — Crumbling Beast Grave Depths (Ancient Dragon Prayerbook)",
    howToGet: "A Crumbling Beast Grave Depths Grace-től menj át a szomszédos nagy oszlopos terembe, és a terem közepén szedd fel az Ancient Dragon Prayerbookot, majd add oda Mirielnek (Church of Vows) vagy Corhynnak.",
    bossRequired: "Fire Giant (Farum Azula eléréséhez)",
    bossNote: "",
    synergy: "Óriási bossok (pl. Bayle, sárkányok, Golden Hippopotamus) hasa alatt feltöltve több villám is egyszerre talál.",
    collected: false
  },
  {
    id: "pest-thread-spears",
    name: "Pest-Thread Spears",
    subtitle: "Best Against Massive Enemies",
    category: "Incantations",
    source: "Shadow of the Erdtree",
    image: "",
    fpCost: "28 FP",
    requirements: "Faith 26 | 28 FP | 1 Memory Slot — Több fehér fonal-dárdát lő ki, amelyek többször átszúrják a nagy testű ellenfeleket (Physical sebzés).",
    location: "Ancient Ruins of Rauh — Rauh Ancient Ruins, West",
    howToGet: "A Rauh Ancient Ruins, West Grace-től indulj be a romok belsejébe (Kindred of Rot ellenfelek felé), haladj fel a lépcsőkön a felső teraszra/szentélybe, ahol egy holttesten fekszik.",
    bossRequired: "Golden Hippopotamus (Shadow Keep átjáróhoz)",
    bossNote: "",
    synergy: "Mivel Physical sebzést okoz, Holy/Fire ellenálló hatalmas bossok (pl. Elden Beast, sárkányok) ellen a legerősebb varázslatod.",
    collected: false
  },
  {
    id: "giantsflame-take-thee",
    name: "Giantsflame Take Thee",
    subtitle: "Best Fire Projectile",
    category: "Incantations",
    source: "Base Game",
    image: "",
    fpCost: "30 FP",
    requirements: "Faith 30 | 30 FP | 2 Memory Slot — Hatalmas robbanó tűzgolyó nagy ívvel és erős knockbackkel; tölthető.",
    location: "Mountaintops of the Giants — Guardians' Garrison (Giant's Prayerbook)",
    howToGet: "A Whiteridge Road Grace-től déli irányban menj be a Guardians' Garrison erődbe, mássz fel a létrán a legfelső toronyba, vedd ki a ládából a Giant's Prayerbookot, és add oda Mirielnek.",
    bossRequired: "Morgott, the Omen King (Mountaintops megnyitásához)",
    bossNote: "",
    synergy: "Godfrey Icon + Flame, Grant Me Strength kombóval szinte minden emberméretű ellenfelet a földre dönt.",
    collected: false
  },
  {
    id: "multilayered-ring-of-light",
    name: "Multilayered Ring of Light",
    subtitle: "Best Holy Projectile",
    category: "Incantations",
    source: "Shadow of the Erdtree",
    image: "",
    fpCost: "23 FP",
    requirements: "Faith 36 | 23 FP | 1 Memory Slot — Többrétegű arany fénygyűrűt dob, ami becsapódáskor helyben pörögve folyamatosan darálja a célpontot; tölthető.",
    location: "Scadu Altus — Shadow Keep (Church District / Scadutree View közelében)",
    howToGet: "Juss be a Shadow Keep elárasztott Church District részébe, engedd le a vizet, és haladj át az alsó alagúton/udvaron a Scadutree Base irányába vezető úton, ahol egy nagy arany fa alatt találod.",
    bossRequired: "Golden Hippopotamus (vagy Bonny Village-en át a Church District bejárat)",
    bossNote: "",
    synergy: "Godfrey Iconnal feltöltve hihetetlenül FP-hatékony távolsági Holy sebzés, különösen élőhalottak és sötét lények ellen.",
    collected: false
  },
  {
    id: "golden-vow",
    name: "Golden Vow",
    subtitle: "Best General Buff",
    category: "Buffs",
    source: "Base Game",
    image: "",
    fpCost: "47 FP",
    requirements: "Faith 25 | 47 FP | 1 Memory Slot — 80 másodpercig +15% összes sebzést és +10% sebzés-csökkentést ad (Aura buff).",
    location: "Mt. Gelmir — Corpse-Stench Shack",
    howToGet: "A Bridge of Iniquity Grace-től menj tovább nyugat/északnyugat felé a sziklás ösvényen a Corpse-Stench Shack kunyhóig; bent egy holttesten van.",
    bossRequired: "",
    bossNote: "Nem kell bosst megölni hozzá (egy NPC invader támad a kunyhónál)",
    synergy: "Aura buffként gond nélkül összeadódik a Body buffokkal (pl. Flame, Grant Me Strength vagy Black Flame's Protection).",
    collected: false
  },
  {
    id: "death-knight-set",
    name: "Death Knight Set",
    subtitle: "Best for Dragon Cult Incantations",
    category: "Armor",
    source: "Shadow of the Erdtree",
    image: "",
    fpCost: "",
    requirements: "4 részes szett (Helm, Armor, Gauntlets, Greaves) — Minden egyes darab +2%-kal (összesen +8%-kal) növeli a Dragon Cult (villám) incantationök és skillek sebzését.",
    location: "Gravesite Plain (Ellac River) — Darklight Catacombs",
    howToGet: "A Castle Front Grace-től indulj délkeletre a mérgező mocsáron át az Ellac River völgyébe, kövesd a folyót lefelé a vízesések mellett a Darklight Catacombs-ig, majd a katakomba alján lévő boss-teremben találod.",
    bossRequired: "Jori, Elder Inquisitor (a szett a boss mögötti holttesten van)",
    bossNote: "",
    synergy: "Knight's Lightning Spear és Ancient Dragons' Lightning Strike mellé kötelező +8% ingyen villámsebzésért.",
    collected: false
  },
  {
    id: "flocks-canvas-talisman",
    name: "Flock's Canvas Talisman",
    subtitle: "Best Overall for Incantations",
    category: "Talismans",
    source: "Base Game",
    image: "",
    fpCost: "",
    requirements: "Talisman — Minden egyes Incantation sebzését +8%-kal növeli (összeadódik a Faithful's Canvas Talisman +4%-ával is).",
    location: "Caelid — Gowry's Shack (Millicent küldetésszál)",
    howToGet: "Vidd végig Millicent küldetését egészen a Haligtree-ig (segíts neki legyőzni a nővéreit a Prayer Room utáni mocsárban), majd térj vissza Caelidbe Gowry kunyhójába.",
    bossRequired: "Commander O'Neil (és a Haligtree eléréséhez Morgott + Commander Niall)",
    bossNote: "",
    synergy: "Minden Faith varázslós build alapvető fix talizmánja.",
    collected: false
  },
  {
    id: "godfrey-icon",
    name: "Godfrey Icon",
    subtitle: "Best for Charged Incantations",
    category: "Talismans",
    source: "Base Game",
    image: "",
    fpCost: "",
    requirements: "Talisman — +15%-kal növeli minden tölthető (Charged) varázslat és fegyver-skill sebzését.",
    location: "Altus Plateau — Golden Lineage Evergaol",
    howToGet: "A Grand Lift of Dectus tetejétől indulj keletre a sziklaperem mentén a Golden Lineage Evergaolhoz, és nyisd ki 1 db Stonesword Key-jel.",
    bossRequired: "Godefroy the Grafted (Evergaol boss)",
    bossNote: "",
    synergy: "Knight's Lightning Spear, Ancient Dragons' Lightning Strike, Giantsflame Take Thee és Multilayered Ring of Light is mind tölthető!",
    collected: false
  },
  {
    id: "lightning-scorpion-charm",
    name: "Lightning Scorpion Charm",
    subtitle: "Best for Lightning Builds",
    category: "Talismans",
    source: "Base Game",
    image: "",
    fpCost: "",
    requirements: "Talisman — +12%-kal növeli a Lightning sebzést, cserébe 10%-kal csökkenti a fizikai sebzés-ellenállást.",
    location: "Altus Plateau — Wyndham Catacombs",
    howToGet: "A Wyndham Ruins romoktól menj északra a sziklafalba vájt Wyndham Catacombs-ba. Bent a tüskés padló-csapdás résznél 1 db Stonesword Key-jel nyisd ki az imp szobros szobát.",
    bossRequired: "",
    bossNote: "Nem kell a katakomba bossát megölni hozzá",
    synergy: "A 10% védelemcsökkenést könnyedén ellensúlyozza a Golden Vow + Dragoncrest Greatshield Talisman.",
    collected: false
  }
];

let currentUser = null; // { id, username, email, isGuest }
let dbInstance = null;

// ============================================================================
// ÚJ: FIREBASE FELHŐ ÁLLAPOT ÉS VALÓS IDEJŰ SZINKRON VÁLTOZÓK
// ============================================================================
let useCloud = false;
let fbAuth = null;
let fbDb = null;
let unsubProfileDoc = null;
let unsubImagesCol = null;
let cloudImagesMap = {}; // { itemId: "data:image/... vagy https://..." }
let cloudSaveDebounce = null;

let state = {
  items: [],
  stats: [],
  blessings: { scadu: 0, ash: 0 },
  activeCategory: "Összes",
  sourceFilter: "all",
  statusFilter: "all",
  searchQuery: "",
  activePreset: "lv150",
  weaponHybrid: false,
  plannerCollapsed: false
};

let pendingUploadItemId = null;
let toastTimer = null;

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2800);
}

// ============================================================================
// ÚJ: FIREBASE INICIALIZÁLÁS (PC <-> MOBIL VALÓS IDEJŰ SZINKRON)
// ============================================================================
function initFirebaseService() {
  const configured = Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId);
  const banner = document.getElementById("cloud-config-banner");

  if (configured && typeof firebase !== "undefined") {
    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
      }
      fbAuth = firebase.auth();
      fbDb = firebase.firestore();
      useCloud = true;
      if (banner) banner.style.display = "none";
      return true;
    } catch (err) {
      console.error("Firebase inicializálási hiba:", err);
      useCloud = false;
    }
  }

  if (banner) banner.style.display = "block";
  return false;
}

function detachCloudListeners() {
  if (unsubProfileDoc) {
    unsubProfileDoc();
    unsubProfileDoc = null;
  }
  if (unsubImagesCol) {
    unsubImagesCol();
    unsubImagesCol = null;
  }
}

function mergeCloudImagesIntoState() {
  state.items.forEach(item => {
    if (Object.prototype.hasOwnProperty.call(cloudImagesMap, item.id)) {
      item.image = cloudImagesMap[item.id] || "";
    }
  });
}

function subscribeToUserCloud(uid) {
  detachCloudListeners();
  setSyncIndicator("saving", "⏳ Betöltés a felhőből...");

  // 1. Profil adatok, statok és tárgyak valós idejű figyelése
  unsubProfileDoc = fbDb.collection("users").doc(uid).onSnapshot(
    async (snap) => {
      if (!snap.exists) {
        const defaultPayload = {
          username: currentUser.username,
          email: currentUser.email,
          items: JSON.parse(JSON.stringify(DEFAULT_ITEMS)).map(({ image, ...rest }) => rest),
          stats: JSON.parse(JSON.stringify(DEFAULT_STATS)),
          blessings: { scadu: 0, ash: 0 },
          activePreset: "lv150",
          weaponHybrid: false,
          plannerCollapsed: false,
          updatedAt: Date.now()
        };
        await fbDb.collection("users").doc(uid).set(defaultPayload);
        return;
      }

      const data = snap.data();
      state.items = Array.isArray(data.items) && data.items.length
        ? data.items.map((it, idx) => normalizeItem(it, idx))
        : JSON.parse(JSON.stringify(DEFAULT_ITEMS));
      state.stats = Array.isArray(data.stats) && data.stats.length
        ? data.stats
        : JSON.parse(JSON.stringify(DEFAULT_STATS));
      state.blessings = data.blessings || { scadu: 0, ash: 0 };
      state.activePreset = data.activePreset || "lv150";
      state.weaponHybrid = Boolean(data.weaponHybrid);
      state.plannerCollapsed = Boolean(data.plannerCollapsed);

      if (data.username) {
        currentUser.username = data.username;
        document.getElementById("user-crest").textContent = data.username.charAt(0).toUpperCase();
        document.getElementById("user-display-name").textContent = data.username;
      }

      mergeCloudImagesIntoState();
      renderAll();
      setSyncIndicator("saved", "☁️ Szinkronizálva (PC & Mobil)");
    },
    (err) => {
      console.error("Firestore szinkron hiba:", err);
      setSyncIndicator("warning", "⚠️ Felhő hiba (ellenőrizd a Rules-t)");
    }
  );

  // 2. Különálló képgyűjtemény figyelése (minden kép betölt telefonon is)
  unsubImagesCol = fbDb
    .collection("users")
    .doc(uid)
    .collection("images")
    .onSnapshot((querySnap) => {
      const nextMap = {};
      querySnap.forEach(doc => {
        const d = doc.data();
        if (d && d.src) {
          nextMap[doc.id] = d.src;
        }
      });
      cloudImagesMap = nextMap;
      state.items.forEach(item => {
        item.image = cloudImagesMap[item.id] || "";
      });
      renderItems();
    });
}

async function saveSingleImageToCloud(itemId, imageSrc) {
  if (!useCloud || !currentUser || currentUser.isGuest || !fbDb) return;
  try {
    setSyncIndicator("saving", "⏳ Kép mentése a felhőbe...");
    if (imageSrc && imageSrc.trim()) {
      cloudImagesMap[itemId] = imageSrc;
      await fbDb
        .collection("users")
        .doc(currentUser.uid)
        .collection("images")
        .doc(itemId)
        .set({ src: imageSrc, updatedAt: Date.now() });
    } else {
      delete cloudImagesMap[itemId];
      await fbDb
        .collection("users")
        .doc(currentUser.uid)
        .collection("images")
        .doc(itemId)
        .delete();
    }
    setSyncIndicator("saved", "☁️ Kép mentve (PC & Mobil)");
  } catch (err) {
    console.error("Kép felhő mentési hiba:", err);
    setSyncIndicator("warning", "⚠️ Kép mentési hiba");
  }
}

function translateFirebaseAuthError(err) {
  const code = (err && err.code) || "";
  if (code.includes("email-already-in-use")) {
    return "Ezzel az e-mail címmel már létezik fiók! Lépj be a Bejelentkezés fülön.";
  }
  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")) {
    return "Hibás e-mail cím vagy jelszó! Ellenőrizd az adatokat.";
  }
  if (code.includes("weak-password")) {
    return "A jelszónak legalább 6 karakter hosszúnak kell lennie!";
  }
  if (code.includes("invalid-email")) {
    return "Érvénytelen e-mail cím formátum.";
  }
  return "Hiba történt: " + ((err && err.message) || "Ismeretlen hiba");
}

// ============================================================================
// HELYI INDEXEDDB + LOCALSTORAGE TARTALÉK (VENDÉG MÓDHOZ ÉS OFFLINE TESZTHEZ)
// ============================================================================
function openTrackerDB() {
  if (dbInstance) return Promise.resolve(dbInstance);
  return new Promise((resolve) => {
    if (!window.indexedDB) {
      resolve(null);
      return;
    }
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains("users")) {
          db.createObjectStore("users", { keyPath: "email" });
        }
        if (!db.objectStoreNames.contains("profiles")) {
          db.createObjectStore("profiles", { keyPath: "userId" });
        }
      };
      req.onsuccess = (e) => {
        dbInstance = e.target.result;
        resolve(dbInstance);
      };
      req.onerror = () => resolve(null);
    } catch (err) {
      resolve(null);
    }
  });
}

async function hashPassword(password) {
  const raw = "sote_erdtree_salt_" + password;
  if (window.crypto && window.crypto.subtle && window.TextEncoder) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (e) {}
  }
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

function getUsersMirror() {
  try {
    const raw = localStorage.getItem(USERS_LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function setUsersMirror(map) {
  try {
    localStorage.setItem(USERS_LS_KEY, JSON.stringify(map));
  } catch (e) {}
}

async function getAllRegisteredUsers() {
  const mirror = getUsersMirror();
  const db = await openTrackerDB();
  if (!db) return Object.values(mirror);

  return new Promise((resolve) => {
    try {
      const tx = db.transaction("users", "readonly");
      const req = tx.objectStore("users").getAll();
      req.onsuccess = () => {
        const merged = { ...mirror };
        (req.result || []).forEach(u => {
          merged[u.email] = u;
        });
        resolve(Object.values(merged));
      };
      req.onerror = () => resolve(Object.values(mirror));
    } catch (e) {
      resolve(Object.values(mirror));
    }
  });
}

async function findUserByEmail(email) {
  const cleanEmail = email.trim().toLowerCase();
  const mirror = getUsersMirror();
  const db = await openTrackerDB();
  if (!db) return mirror[cleanEmail] || null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction("users", "readonly");
      const req = tx.objectStore("users").get(cleanEmail);
      req.onsuccess = () => resolve(req.result || mirror[cleanEmail] || null);
      req.onerror = () => resolve(mirror[cleanEmail] || null);
    } catch (e) {
      resolve(mirror[cleanEmail] || null);
    }
  });
}

async function saveUserRecord(userObj) {
  const mirror = getUsersMirror();
  mirror[userObj.email] = userObj;
  setUsersMirror(mirror);

  const db = await openTrackerDB();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction("users", "readwrite");
      tx.objectStore("users").put(userObj);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch (e) {
      resolve();
    }
  });
}

async function loadProfileFromStorage(userId) {
  const lsProfileKey = `${STORAGE_KEY}_profile_${userId}`;
  const db = await openTrackerDB();

  if (db) {
    const dbData = await new Promise((resolve) => {
      try {
        const tx = db.transaction("profiles", "readonly");
        const req = tx.objectStore("profiles").get(userId);
        req.onsuccess = () => resolve(req.result ? req.result.data : null);
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
    if (dbData) return dbData;
  }

  try {
    const raw = localStorage.getItem(lsProfileKey) || localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

async function saveProfileToStorage(userId, profileData) {
  const lsProfileKey = `${STORAGE_KEY}_profile_${userId}`;
  const db = await openTrackerDB();

  if (db) {
    await new Promise((resolve) => {
      try {
        const tx = db.transaction("profiles", "readwrite");
        tx.objectStore("profiles").put({
          userId,
          updatedAt: Date.now(),
          data: profileData
        });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (e) {
        resolve();
      }
    });
  }

  try {
    localStorage.setItem(lsProfileKey, JSON.stringify(profileData));
  } catch (e) {}
}

function setSyncIndicator(status, text) {
  const badge = document.getElementById("sync-status-badge");
  if (!badge) return;
  badge.classList.toggle("saving", status === "saving");
  badge.classList.toggle("local-warning", status === "warning");
  badge.textContent = text;
}

function switchAuthMode(mode) {
  const isLogin = mode === "login";
  document.getElementById("tab-login").classList.toggle("active", isLogin);
  document.getElementById("tab-register").classList.toggle("active", !isLogin);
  document.getElementById("login-form").style.display = isLogin ? "flex" : "none";
  document.getElementById("register-form").style.display = isLogin ? "none" : "flex";
  hideAuthError();
}

function showAuthError(msg) {
  const el = document.getElementById("auth-error");
  el.textContent = msg;
  el.classList.add("show");
}

function hideAuthError() {
  const el = document.getElementById("auth-error");
  el.classList.remove("show");
}

async function renderSavedAccountsList() {
  const box = document.getElementById("saved-accounts-box");
  if (useCloud) {
    box.style.display = "none";
    return;
  }
  const users = await getAllRegisteredUsers();
  const list = document.getElementById("saved-accounts-list");
  if (!users || users.length === 0) {
    box.style.display = "none";
    return;
  }
  box.style.display = "block";
  list.innerHTML = users.map(u => `
    <div class="saved-account-pill" onclick="prefillLoginAccount('${esc(u.email)}')">
      <div class="saved-account-info">
        <span class="saved-account-name">⚔️ ${esc(u.username)}</span>
        <span class="saved-account-email">${esc(u.email)}</span>
      </div>
      <span style="font-size: 0.75rem; color: var(--gold-bright); font-weight: 600;">Kiválaszt →</span>
    </div>
  `).join("");
}

function prefillLoginAccount(email) {
  switchAuthMode("login");
  document.getElementById("login-email").value = email;
  document.getElementById("login-password").focus();
}

// ============================================================================
// REGISZTRÁCIÓ ÉS BEJELENTKEZÉS (FELHŐ + HELYI TARTALÉK)
// ============================================================================
async function handleRegisterSubmit(e) {
  e.preventDefault();
  hideAuthError();

  const username = document.getElementById("reg-username").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const password = document.getElementById("reg-password").value;
  const remember = document.getElementById("reg-remember").checked;
  const btn = document.getElementById("reg-submit-btn");

  if (!username || !email || password.length < 6) {
    showAuthError("Kérlek adj meg felhasználónevet, érvényes e-mail címet és legalább 6 karakteres jelszót!");
    return;
  }

  // 1. FELHŐ MÓD (Firebase)
  if (useCloud && fbAuth && fbDb) {
    btn.disabled = true;
    btn.textContent = "⏳ Fiók létrehozása a felhőben...";
    try {
      const persistence = remember
        ? firebase.auth.Auth.Persistence.LOCAL
        : firebase.auth.Auth.Persistence.SESSION;
      await fbAuth.setPersistence(persistence);

      const cred = await fbAuth.createUserWithEmailAndPassword(email, password);
      await cred.user.updateProfile({ displayName: username });

      const initialPayload = {
        username,
        email,
        items: JSON.parse(JSON.stringify(DEFAULT_ITEMS)).map(({ image, ...rest }) => rest),
        stats: JSON.parse(JSON.stringify(DEFAULT_STATS)),
        blessings: { scadu: 0, ash: 0 },
        activePreset: "lv150",
        weaponHybrid: false,
        plannerCollapsed: false,
        updatedAt: Date.now()
      };
      await fbDb.collection("users").doc(cred.user.uid).set(initialPayload);
      showToast(`✦ Felhő fiók létrehozva! Üdvözöllek, ${username}!`);
    } catch (err) {
      showAuthError(translateFirebaseAuthError(err));
    } finally {
      btn.disabled = false;
      btn.textContent = "✦ Fiók létrehozása és belépés";
    }
    return;
  }

  // 2. HELYI MÓD (ha nincs FIREBASE_CONFIG kitöltve)
  const existing = await findUserByEmail(email);
  if (existing) {
    showAuthError("Ezzel az e-mail címmel már létezik fiók! Jelentkezz be a Bejelentkezés fülön.");
    return;
  }

  const pwHash = await hashPassword(password);
  const userId = "tarnished_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
  const newUser = {
    id: userId,
    username,
    email,
    passwordHash: pwHash,
    createdAt: Date.now()
  };

  await saveUserRecord(newUser);

  const initialProfile = {
    items: JSON.parse(JSON.stringify(DEFAULT_ITEMS)),
    stats: JSON.parse(JSON.stringify(DEFAULT_STATS)),
    blessings: { scadu: 0, ash: 0 },
    activePreset: "lv150",
    weaponHybrid: false,
    plannerCollapsed: false
  };
  await saveProfileToStorage(userId, initialProfile);

  await completeSignIn(newUser, remember);
  showToast(`✦ Helyi fiók létrehozva! Üdvözöllek, ${username}!`);
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  hideAuthError();

  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  const remember = document.getElementById("login-remember").checked;
  const btn = document.getElementById("login-submit-btn");

  // 1. FELHŐ MÓD (Firebase)
  if (useCloud && fbAuth) {
    btn.disabled = true;
    btn.textContent = "⏳ Csatlakozás a felhőhöz...";
    try {
      const persistence = remember
        ? firebase.auth.Auth.Persistence.LOCAL
        : firebase.auth.Auth.Persistence.SESSION;
      await fbAuth.setPersistence(persistence);
      await fbAuth.signInWithEmailAndPassword(email, password);
      showToast("⚔️ Sikeres felhő belépés!");
    } catch (err) {
      showAuthError(translateFirebaseAuthError(err));
    } finally {
      btn.disabled = false;
      btn.textContent = "⚔️ Belépés a Trackerbe";
    }
    return;
  }

  // 2. HELYI MÓD
  const userRecord = await findUserByEmail(email);
  if (!userRecord) {
    showAuthError("Nem található fiók ezzel az e-mail címmel. Kattints fent a Regisztráció fülre!");
    return;
  }

  const pwHash = await hashPassword(password);
  if (userRecord.passwordHash !== pwHash) {
    showAuthError("Hibás jelszó! Próbáld újra.");
    return;
  }

  await completeSignIn(userRecord, remember);
  showToast(`⚔️ Sikeres belépés! Üdv újra, ${userRecord.username}!`);
}

async function continueAsGuest() {
  detachCloudListeners();
  const guestUser = {
    id: "guest_local",
    uid: "guest_local",
    username: "Vendég Tarnished",
    email: "Helyi böngésző munkamenet",
    isGuest: true
  };
  await completeSignIn(guestUser, true);
  showToast("⚔️ Belépve vendég módban (helyi mentés aktív)");
}

async function completeSignIn(userRecord, remember) {
  currentUser = {
    id: userRecord.uid || userRecord.id,
    uid: userRecord.uid || userRecord.id,
    username: userRecord.username,
    email: userRecord.email,
    isGuest: Boolean(userRecord.isGuest)
  };

  if (!useCloud || currentUser.isGuest) {
    if (remember) {
      try {
        localStorage.setItem(SESSION_LS_KEY, JSON.stringify(currentUser));
      } catch (e) {}
    } else {
      try {
        sessionStorage.setItem(SESSION_LS_KEY, JSON.stringify(currentUser));
        localStorage.removeItem(SESSION_LS_KEY);
      } catch (e) {}
    }
  }

  document.getElementById("user-crest").textContent = (currentUser.username || "T").charAt(0).toUpperCase();
  document.getElementById("user-display-name").textContent = currentUser.username;
  document.getElementById("user-email-label").textContent = currentUser.email;

  if (useCloud && !currentUser.isGuest) {
    document.getElementById("auth-gate").classList.add("hidden");
    subscribeToUserCloud(currentUser.uid);
  } else {
    await loadUserState(currentUser.id);
    document.getElementById("auth-gate").classList.add("hidden");
    renderAll();
  }
}

async function logoutUser() {
  await saveState();
  detachCloudListeners();
  cloudImagesMap = {};

  if (useCloud && fbAuth && currentUser && !currentUser.isGuest) {
    currentUser = null;
    await fbAuth.signOut();
    document.getElementById("login-password").value = "";
    document.getElementById("auth-gate").classList.remove("hidden");
    showToast("⎋ Kijelentkeztél a felhő fiókodból.");
    return;
  }

  currentUser = null;
  try {
    localStorage.removeItem(SESSION_LS_KEY);
    sessionStorage.removeItem(SESSION_LS_KEY);
  } catch (e) {}
  document.getElementById("login-password").value = "";
  await renderSavedAccountsList();
  document.getElementById("auth-gate").classList.remove("hidden");
  showToast("⎋ Kijelentkeztél. Minden adatod el lett mentve!");
}

async function manualForceSave() {
  clearTimeout(cloudSaveDebounce);
  await saveStateNow();
  showToast("💾 Minden tárgy, stat és kép elmentve!");
}

async function loadUserState(userId) {
  try {
    const parsed = await loadProfileFromStorage(userId);
    if (parsed) {
      state.items = Array.isArray(parsed.items) && parsed.items.length
        ? parsed.items.map(normalizeItem)
        : JSON.parse(JSON.stringify(DEFAULT_ITEMS));
      state.stats = Array.isArray(parsed.stats) && parsed.stats.length
        ? parsed.stats
        : JSON.parse(JSON.stringify(DEFAULT_STATS));
      state.blessings = parsed.blessings || { scadu: 0, ash: 0 };
      state.activePreset = parsed.activePreset || "lv150";
      state.weaponHybrid = Boolean(parsed.weaponHybrid);
      state.plannerCollapsed = Boolean(parsed.plannerCollapsed);
    } else {
      state.items = JSON.parse(JSON.stringify(DEFAULT_ITEMS));
      state.stats = JSON.parse(JSON.stringify(DEFAULT_STATS));
      state.blessings = { scadu: 0, ash: 0 };
      state.activePreset = "lv150";
      state.weaponHybrid = false;
      state.plannerCollapsed = false;
      await saveStateNow();
    }
    setSyncIndicator("warning", "💾 Helyi böngészőben tárolva");
  } catch (e) {
    state.items = JSON.parse(JSON.stringify(DEFAULT_ITEMS));
    state.stats = JSON.parse(JSON.stringify(DEFAULT_STATS));
  }
}

function normalizeItem(it, idx = 0) {
  return {
    id: it.id || `item-${Date.now()}-${idx}`,
    name: it.name || "Névtelen tárgy",
    subtitle: it.subtitle || "",
    category: TRACKABLE_CATEGORIES.includes(it.category) ? it.category : "Weapons",
    source: it.source === "Base Game" ? "Base Game" : "Shadow of the Erdtree",
    image: it.image || "",
    fpCost: it.fpCost || it.fp || "",
    requirements: it.requirements || it.req || "Nincs megadva",
    location: it.location || "Ismeretlen helyszín",
    howToGet: it.howToGet || it.howto || "",
    bossRequired: it.bossRequired !== undefined ? it.bossRequired : (it.boss || ""),
    bossNote: it.bossNote || "",
    synergy: it.synergy || "",
    collected: Boolean(it.collected)
  };
}

function saveState() {
  if (!currentUser) return Promise.resolve();
  setSyncIndicator("saving", "⏳ Mentés...");
  clearTimeout(cloudSaveDebounce);
  return new Promise((resolve) => {
    cloudSaveDebounce = setTimeout(async () => {
      await saveStateNow();
      resolve();
    }, 250);
  });
}

async function saveStateNow() {
  if (!currentUser) return;

  // 1. FELHŐ MENTÉS (Firestore)
  if (useCloud && !currentUser.isGuest && fbDb) {
    try {
      // A képeket külön al-gyűjteménybe mentjük, így a fő dokumentum sosem lépi túl az 1 MB limitet
      const itemsWithoutHeavyImages = state.items.map(({ image, ...rest }) => rest);
      await fbDb.collection("users").doc(currentUser.uid).set(
        {
          username: currentUser.username,
          email: currentUser.email,
          items: itemsWithoutHeavyImages,
          stats: state.stats,
          blessings: state.blessings,
          activePreset: state.activePreset,
          weaponHybrid: state.weaponHybrid,
          plannerCollapsed: state.plannerCollapsed,
          updatedAt: Date.now()
        },
        { merge: true }
      );
      setSyncIndicator("saved", "☁️ Szinkronizálva (PC & Mobil)");
    } catch (err) {
      console.error("Firestore mentési hiba:", err);
      setSyncIndicator("warning", "⚠️ Felhő mentési hiba");
    }
    return;
  }

  // 2. HELYI MENTÉS
  const payload = {
    items: state.items,
    stats: state.stats,
    blessings: state.blessings,
    activePreset: state.activePreset,
    weaponHybrid: state.weaponHybrid,
    plannerCollapsed: state.plannerCollapsed
  };
  await saveProfileToStorage(currentUser.id, payload);
  setSyncIndicator("warning", "💾 Helyi böngészőben tárolva");
}

async function initAuthAndApp() {
  await openTrackerDB();
  const cloudReady = initFirebaseService();

  if (cloudReady && fbAuth) {
    fbAuth.onAuthStateChanged(async (user) => {
      if (user) {
        await completeSignIn(
          {
            uid: user.uid,
            username: user.displayName || user.email.split("@")[0],
            email: user.email,
            isGuest: false
          },
          true
        );
      } else {
        detachCloudListeners();
        currentUser = null;
        document.getElementById("auth-gate").classList.remove("hidden");
      }
    });
    return;
  }

  // Helyi tartalék mód indítása
  let savedSession = null;
  try {
    const raw = localStorage.getItem(SESSION_LS_KEY) || sessionStorage.getItem(SESSION_LS_KEY);
    if (raw) savedSession = JSON.parse(raw);
  } catch (e) {}

  if (savedSession && savedSession.id) {
    await completeSignIn(savedSession, true);
  } else {
    await renderSavedAccountsList();
    document.getElementById("auth-gate").classList.remove("hidden");
  }
}

// ============================================================================
// IMAGE OPTIMIZATION & CARD PEDESTAL HANDLERS
// ============================================================================
function optimizeImageFile(file, maxWidth = 420) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Nem érvényes képfájl"));
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        let dataUrl = canvas.toDataURL("image/webp", 0.82);
        if (!dataUrl.startsWith("data:image/webp")) {
          dataUrl = canvas.toDataURL("image/jpeg", 0.84);
        }
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error("A kép betöltése sikertelen"));
      img.src = ev.target.result;
    };
    reader.onerror = () => reject(new Error("Fájl olvasási hiba"));
    reader.readAsDataURL(file);
  });
}

function triggerImageUpload(itemId, event) {
  if (event) event.stopPropagation();
  pendingUploadItemId = itemId;
  const input = document.getElementById("global-image-input");
  input.value = "";
  input.click();
}

async function handleGlobalImageSelected(event) {
  const file = event.target.files && event.target.files[0];
  if (!file || !pendingUploadItemId) return;
  await applyImageFileToItem(pendingUploadItemId, file);
  pendingUploadItemId = null;
}

async function applyImageFileToItem(itemId, file) {
  try {
    const optimizedDataUrl = await optimizeImageFile(file, 420);
    const item = state.items.find(i => i.id === itemId);
    if (!item) return;
    item.image = optimizedDataUrl;
    renderItems();
    await saveSingleImageToCloud(itemId, optimizedDataUrl);
    await saveState();
    showToast(`🖼️ Kép feltöltve és szinkronizálva: ${item.name}`);
  } catch (err) {
    showToast(`⚠️ Hiba a kép feldolgozásakor: ${err.message}`);
  }
}

function handlePedestalDragOver(event) {
  event.preventDefault();
  event.stopPropagation();
  event.currentTarget.classList.add("drag-over");
}

function handlePedestalDragLeave(event) {
  event.preventDefault();
  event.stopPropagation();
  event.currentTarget.classList.remove("drag-over");
}

async function handlePedestalDrop(event, itemId) {
  event.preventDefault();
  event.stopPropagation();
  event.currentTarget.classList.remove("drag-over");

  const files = event.dataTransfer && event.dataTransfer.files;
  if (files && files.length > 0) {
    await applyImageFileToItem(itemId, files[0]);
  }
}

function openImageUrlModal(itemId, event) {
  if (event) event.stopPropagation();
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;
  document.getElementById("url-modal-item-id").value = itemId;
  document.getElementById("image-url-modal-title").textContent = `Kép megadása — ${item.name}`;
  document.getElementById("url-modal-input").value = (item.image && !item.image.startsWith("data:")) ? item.image : "";
  openModal("image-url-modal");
}

async function saveImageUrlForm(e) {
  e.preventDefault();
  const itemId = document.getElementById("url-modal-item-id").value;
  const val = document.getElementById("url-modal-input").value.trim();
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;
  item.image = val;
  renderItems();
  closeModal("image-url-modal");
  await saveSingleImageToCloud(itemId, val);
  await saveState();
  showToast(val ? `🔗 Kép útvonal mentve: ${item.name}` : `Kép törölve: ${item.name}`);
}

async function removeItemImage(itemId, event) {
  if (event) event.stopPropagation();
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;
  item.image = "";
  renderItems();
  await saveSingleImageToCloud(itemId, "");
  await saveState();
  showToast(`🗑 Kép eltávolítva: ${item.name}`);
}

function openLightbox(itemId, event) {
  if (event) event.stopPropagation();
  const item = state.items.find(i => i.id === itemId);
  if (!item || !item.image) return;
  document.getElementById("lightbox-title").textContent = item.name;
  document.getElementById("lightbox-subtitle").textContent = item.subtitle || item.category;
  document.getElementById("lightbox-img").src = item.image;
  openModal("lightbox-modal");
}

function handleImageLoadError(imgEl, itemId) {
  const item = state.items.find(i => i.id === itemId);
  const name = item ? item.name : "Kép";
  imgEl.onerror = null;
  imgEl.src = `https://placehold.co/480x270/13161f/f0c95c?text=${encodeURIComponent(name + " (Nem található)")}`;
}

// ============================================================================
// DASHBOARD, STATS & RENDERING
// ============================================================================
function renderProgress() {
  const total = state.items.length;
  const collected = state.items.filter(i => i.collected).length;
  const pct = total > 0 ? Math.round((collected / total) * 100) : 0;

  document.getElementById("overall-progress-text").textContent = `${collected} / ${total} megszerezve (${pct}%)`;
  document.getElementById("overall-progress-bar").style.width = `${pct}%`;

  const quickContainer = document.getElementById("quick-counters");
  quickContainer.innerHTML = TRACKABLE_CATEGORIES.map(cat => {
    const catItems = state.items.filter(i => i.category === cat);
    const done = catItems.filter(i => i.collected).length;
    const isDone = catItems.length > 0 && done === catItems.length;
    return `
      <span class="quick-counter-item ${isDone ? 'all-done' : ''}">
        ${cat}: <strong>${done}/${catItems.length}</strong>
      </span>
    `;
  }).join("");
}

function renderPlanner() {
  const grid = document.getElementById("stats-grid");
  const body = document.getElementById("planner-body");
  const icon = document.getElementById("planner-toggle-icon");

  if (state.plannerCollapsed) {
    body.classList.add("collapsed");
    icon.textContent = "▶";
  } else {
    body.classList.remove("collapsed");
    icon.textContent = "▼";
  }

  document.querySelectorAll(".preset-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.preset === state.activePreset);
  });
  const hybridCb = document.getElementById("hybrid-checkbox");
  const hybridLbl = document.getElementById("hybrid-toggle-label");
  if (hybridCb) hybridCb.checked = state.weaponHybrid;
  if (hybridLbl) hybridLbl.classList.toggle("active", state.weaponHybrid);

  const presetObj = PROPHET_PRESETS[state.activePreset] || PROPHET_PRESETS.lv150;
  document.getElementById("target-preset-name").textContent = presetObj.label + (state.weaponHybrid ? " + Hybrid" : "");

  const currentSum = state.stats.reduce((acc, s) => acc + s.current, 0);
  const targetSum = state.stats.reduce((acc, s) => acc + s.target, 0);
  const currentRL = Math.max(1, currentSum - 79);
  const targetRL = Math.max(1, targetSum - 79);
  const remaining = Math.max(0, targetRL - currentRL);

  document.getElementById("current-rl").textContent = currentRL;
  document.getElementById("target-rl").textContent = targetRL;
  document.getElementById("remaining-pts").textContent = remaining;

  grid.innerHTML = state.stats.map((stat, idx) => {
    const diff = stat.target - stat.current;
    const badgeHtml = diff > 0
      ? `<span class="stat-diff needed">+${diff} kell</span>`
      : `<span class="stat-diff done">✓ Kész</span>`;

    return `
      <div class="stat-box ${stat.highlight ? 'highlight-faith' : ''}">
        <div class="stat-box-header">
          <span class="stat-name">${stat.name}</span>
          ${badgeHtml}
        </div>
        <div class="stat-row">
          <span>Jelenlegi:</span>
          <div class="stepper">
            <button type="button" onclick="updateStat(${idx}, 'current', -1)">-</button>
            <span>${stat.current}</span>
            <button type="button" onclick="updateStat(${idx}, 'current', 1)">+</button>
          </div>
        </div>
        <div class="stat-row">
          <span>Cél:</span>
          <div class="stepper">
            <button type="button" onclick="updateStat(${idx}, 'target', -1)">-</button>
            <span>${stat.target}</span>
            <button type="button" onclick="updateStat(${idx}, 'target', 1)">+</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("scadu-val").textContent = state.blessings.scadu;
  document.getElementById("scadu-slider").value = state.blessings.scadu;

  document.getElementById("ash-val").textContent = state.blessings.ash;
  document.getElementById("ash-slider").value = state.blessings.ash;
}

function applyPreset(presetKey) {
  const preset = PROPHET_PRESETS[presetKey];
  if (!preset) return;
  state.activePreset = presetKey;
  state.stats.forEach(s => {
    let targetVal = preset.stats[s.key];
    if (state.weaponHybrid) {
      if (s.key === "strength") targetVal = Math.max(targetVal, 22);
      if (s.key === "dexterity") targetVal = Math.max(targetVal, 16);
    }
    s.target = targetVal;
  });
  saveState();
  renderPlanner();
  showToast(`⚔️ Cél mérföldkő beállítva: ${preset.label}`);
}

function toggleWeaponHybrid(enabled) {
  state.weaponHybrid = Boolean(enabled);
  applyPreset(state.activePreset);
}

function togglePlanner() {
  state.plannerCollapsed = !state.plannerCollapsed;
  saveState();
  renderPlanner();
}

function updateStat(index, field, delta) {
  const stat = state.stats[index];
  if (!stat) return;
  stat[field] = Math.min(99, Math.max(1, stat[field] + delta));
  saveState();
  renderPlanner();
}

function updateBlessing(type, delta) {
  const max = type === "scadu" ? 20 : 10;
  state.blessings[type] = Math.min(max, Math.max(0, state.blessings[type] + delta));
  saveState();
  renderPlanner();
}

function setBlessing(type, value) {
  const max = type === "scadu" ? 20 : 10;
  state.blessings[type] = Math.min(max, Math.max(0, parseInt(value, 10) || 0));
  saveState();
  renderPlanner();
}

function renderCategoryTabs() {
  const container = document.getElementById("category-tabs");
  container.innerHTML = CATEGORIES.map(cat => {
    const isActive = state.activeCategory === cat;
    if (cat === "Stats & Leveling") {
      return `
        <button type="button" class="cat-tab ${isActive ? 'active' : ''}" onclick="setCategory('Stats & Leveling')">
          <span>Stats &amp; Leveling</span>
          <span class="cat-count">Prophet</span>
        </button>
      `;
    }
    const catItems = cat === "Összes"
      ? state.items
      : state.items.filter(i => i.category === cat);
    const done = catItems.filter(i => i.collected).length;
    const countText = cat === "Összes" ? `${catItems.length}` : `${done}/${catItems.length}`;

    return `
      <button type="button" class="cat-tab ${isActive ? 'active' : ''}" onclick="setCategory('${cat}')">
        <span>${cat}</span>
        <span class="cat-count">${countText}</span>
      </button>
    `;
  }).join("");
}

function setCategory(cat) {
  state.activeCategory = cat;
  if (cat === "Stats & Leveling" && state.plannerCollapsed) {
    state.plannerCollapsed = false;
    saveState();
    renderPlanner();
  }
  renderCategoryTabs();
  renderItems();
}

function setSourceFilter(source) {
  state.sourceFilter = source;
  document.querySelectorAll("#source-pills .status-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.source === source);
  });
  renderItems();
}

function setStatusFilter(status) {
  state.statusFilter = status;
  document.querySelectorAll("#status-pills .status-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.status === status);
  });
  renderItems();
}

function handleSearch(val) {
  state.searchQuery = val.trim().toLowerCase();
  renderItems();
}

function esc(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderItems() {
  const grid = document.getElementById("items-grid");

  if (state.activeCategory === "Stats & Leveling") {
    const currentSum = state.stats.reduce((acc, s) => acc + s.current, 0);
    const targetSum = state.stats.reduce((acc, s) => acc + s.target, 0);
    const currentRL = Math.max(1, currentSum - 79);
    const targetRL = Math.max(1, targetSum - 79);

    grid.innerHTML = `
      <article class="item-card">
        <div class="card-top">
          <div class="card-badges">
            <span class="cat-badge">Stats &amp; Leveling</span>
            <span class="source-badge base">Prophet Build</span>
          </div>
        </div>
        <div class="item-title-block">
          <h3 class="item-title">Pure Faith / Incantation Build (LV 150)</h3>
          <div class="item-subtitle">Ajánlott kezdőkaszt: Prophet • Jelenlegi RL: ${currentRL} → Cél RL: ${targetRL}</div>
        </div>
        <div class="info-rows">
          <div class="info-row">
            <div class="info-label">📊 Mi kell hozzá (LV 150 Cél Statok)</div>
            <div class="info-value">Vigor 60 | Mind 30 | Endurance 18 | Strength 11 (22 Hybrid) | Dexterity 10 (16 Hybrid) | Intelligence 7 | <strong>Faith 80</strong> | Arcane 10</div>
          </div>
          <div class="info-row">
            <div class="info-label">📍 Hol van (Respec helyszín)</div>
            <div class="info-value">Liurnia of the Lakes — Raya Lucaria Grand Library (Rennala, Queen of the Full Moon)</div>
          </div>
          <div class="info-row">
            <div class="info-label">🧭 Hogyan jutok oda / Hogyan oszd el</div>
            <div class="info-value">Először a Faith-et és a Vigort húzd (LV 50: 25 VIG / 35 FAI → LV 100: 40 VIG / 60 FAI → LV 150: 60 VIG / 80 FAI). Ha meglévő karaktert alakítasz át, vigyél 1 db Larval Tear-t Rennalának.</div>
          </div>
          <div class="info-row">
            <div class="info-label">💀 Kit kell megölni hozzá</div>
            <div class="info-value"><span class="boss-alert">⚔️ Rennala, Queen of the Full Moon (csak a Respec feloldásához)</span></div>
          </div>
          <div class="synergy-box">
            <strong>Build szinergia:</strong> 80 Faith-nél az Erdtree Seal eléri a maximális skálázási görbét (353 Incant Scaling), miközben a 60 Vigor és a Scadutree Blessing garantálja a túlélést a DLC bossok ellen.
          </div>
        </div>
      </article>
    `;
    return;
  }

  const filtered = state.items.filter(item => {
    if (state.activeCategory !== "Összes" && item.category !== state.activeCategory) {
      return false;
    }
    if (state.sourceFilter !== "all") {
      if (state.sourceFilter === "DLC" && item.source !== "Shadow of the Erdtree") return false;
      if (state.sourceFilter === "Base Game" && item.source !== "Base Game") return false;
    }
    if (state.statusFilter === "collected" && !item.collected) return false;
    if (state.statusFilter === "missing" && item.collected) return false;
    if (state.statusFilter === "boss" && (!item.bossRequired || item.bossRequired.trim() === "")) return false;
    if (state.statusFilter === "noimage" && item.image && item.image.trim() !== "") return false;

    if (state.searchQuery) {
      const hay = [
        item.name,
        item.subtitle,
        item.category,
        item.source,
        item.fpCost,
        item.requirements,
        item.location,
        item.howToGet,
        item.bossRequired,
        item.bossNote,
        item.synergy
      ].join(" ").toLowerCase();
      if (!hay.includes(state.searchQuery)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Nincs találat a megadott szűrőkre</h3>
        <p>Próbálj meg más keresőszót, válts kategóriát/forrást, vagy adj hozzá egy új tárgyat!</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const hasBoss = item.bossRequired && item.bossRequired.trim().length > 0;
    const bossHtml = hasBoss
      ? `<span class="boss-alert">⚔️ ${esc(item.bossRequired)}</span>`
      : `<span class="no-boss-badge">✓ ${esc(item.bossNote || "Nem kell bosst megölni hozzá")}</span>`;

    const isDlc = item.source === "Shadow of the Erdtree";
    const sourceBadgeHtml = isDlc
      ? `<span class="source-badge dlc">Shadow of the Erdtree</span>`
      : `<span class="source-badge base">Base Game</span>`;

    const fpBadgeHtml = item.fpCost && item.fpCost.trim()
      ? `<span class="fp-badge">💧 ${esc(item.fpCost)}</span>`
      : "";

    const hasImg = item.image && item.image.trim().length > 0;
    const silhouetteSvg = CATEGORY_SILHOUETTES[item.category] || CATEGORY_SILHOUETTES["Weapons"];

    const pedestalHtml = hasImg
      ? `
        <div class="image-pedestal has-image"
             onclick="openLightbox('${esc(item.id)}', event)"
             ondragover="handlePedestalDragOver(event)"
             ondragleave="handlePedestalDragLeave(event)"
             ondrop="handlePedestalDrop(event, '${esc(item.id)}')"
             title="Kattints a nagyításhoz, vagy húzz rá új képfájlt a cseréhez">
          <img class="pedestal-img" src="${esc(item.image)}" alt="${esc(item.name)}" onerror="handleImageLoadError(this, '${esc(item.id)}')">
          <div class="pedestal-toolbar" onclick="event.stopPropagation()">
            <button type="button" class="pedestal-btn" onclick="triggerImageUpload('${esc(item.id)}', event)">📁 Csere</button>
            <button type="button" class="pedestal-btn" onclick="openImageUrlModal('${esc(item.id)}', event)">🔗 Útvonal/URL</button>
            <button type="button" class="pedestal-btn" onclick="openLightbox('${esc(item.id)}', event)">🔍 Nagyítás</button>
            <button type="button" class="pedestal-btn del" onclick="removeItemImage('${esc(item.id)}', event)">✕ Törlés</button>
          </div>
        </div>
      `
      : `
        <div class="image-pedestal"
             onclick="triggerImageUpload('${esc(item.id)}', event)"
             ondragover="handlePedestalDragOver(event)"
             ondragleave="handlePedestalDragLeave(event)"
             ondrop="handlePedestalDrop(event, '${esc(item.id)}')"
             title="Kattints a képfájl kiválasztásához, vagy húzd ide a letöltött képet">
          <button type="button" class="pedestal-url-corner" onclick="openImageUrlModal('${esc(item.id)}', event)">🔗 Útvonal / URL</button>
          <div class="pedestal-placeholder">
            ${silhouetteSvg}
            <div class="pedestal-hint">Kattints vagy húzz ide képet (PNG/JPG/WEBP)</div>
            <div class="pedestal-subhint">Automatikusan optimalizálja és elmenti a fiókodba</div>
          </div>
        </div>
      `;

    return `
      <article class="item-card ${item.collected ? 'collected' : ''}">
        ${pedestalHtml}

        <div class="card-top">
          <div class="card-badges">
            <span class="cat-badge">${esc(item.category)}</span>
            ${sourceBadgeHtml}
            ${fpBadgeHtml}
          </div>
          <label class="collect-toggle ${item.collected ? 'is-checked' : ''}">
            <input type="checkbox" ${item.collected ? 'checked' : ''} onchange="toggleCollected('${esc(item.id)}')">
            <span>${item.collected ? 'Megszerezve' : 'Megszerzés'}</span>
          </label>
        </div>

        <div class="item-title-block">
          <h3 class="item-title">${esc(item.name)}</h3>
          ${item.subtitle ? `<div class="item-subtitle">${esc(item.subtitle)}</div>` : ''}
        </div>

        <div class="info-rows">
          <div class="info-row">
            <div class="info-label">📜 Mi kell hozzá (Követelmények &amp; Hatás)</div>
            <div class="info-value">${esc(item.requirements)}</div>
          </div>

          <div class="info-row">
            <div class="info-label">📍 Hol van</div>
            <div class="info-value">${esc(item.location)}</div>
          </div>

          <div class="info-row">
            <div class="info-label">🧭 Hogyan jutok oda</div>
            <div class="info-value">${esc(item.howToGet)}</div>
          </div>

          <div class="info-row">
            <div class="info-label">💀 Kit kell megölni hozzá</div>
            <div class="info-value" style="margin-top: 0.2rem;">${bossHtml}</div>
          </div>

          ${item.synergy ? `
            <div class="synergy-box">
              <strong>Build szinergia:</strong> ${esc(item.synergy)}
            </div>
          ` : ''}
        </div>

        <div class="card-footer">
          <button type="button" class="btn btn-sm" onclick="openItemModal('${esc(item.id)}')">✎ Szerkesztés</button>
          <button type="button" class="btn btn-sm btn-danger" onclick="deleteItem('${esc(item.id)}')">🗑 Törlés</button>
        </div>
      </article>
    `;
  }).join("");
}

function toggleCollected(id) {
  const item = state.items.find(i => i.id === id);
  if (!item) return;
  item.collected = !item.collected;
  saveState();
  renderProgress();
  renderCategoryTabs();
  renderItems();
  showToast(item.collected ? `✓ Megszerezve: ${item.name}` : `↺ Visszaállítva: ${item.name}`);
}

async function deleteItem(id) {
  const idx = state.items.findIndex(i => i.id === id);
  if (idx === -1) return;
  const removed = state.items.splice(idx, 1)[0];
  await saveSingleImageToCloud(id, "");
  await saveState();
  renderProgress();
  renderCategoryTabs();
  renderItems();
  showToast(`🗑 Törölve: ${removed.name}`);
}

function openModal(id) {
  document.getElementById(id).classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

function openItemModal(editId = null) {
  const form = document.getElementById("item-form");
  form.reset();
  document.getElementById("edit-item-id").value = editId || "";

  if (editId) {
    const item = state.items.find(i => i.id === editId);
    if (!item) return;
    document.getElementById("item-modal-title").textContent = "Tárgy szerkesztése";
    document.getElementById("f-name").value = item.name || "";
    document.getElementById("f-subtitle").value = item.subtitle || "";
    document.getElementById("f-category").value = item.category || "Weapons";
    document.getElementById("f-source").value = item.source === "Base Game" ? "Base Game" : "DLC";
    document.getElementById("f-fp").value = item.fpCost || "";
    document.getElementById("f-image-url").value = (item.image && !item.image.startsWith("data:")) ? item.image : "";
    document.getElementById("f-req").value = item.requirements || "";
    document.getElementById("f-location").value = item.location || "";
    document.getElementById("f-howto").value = item.howToGet || "";
    document.getElementById("f-boss").value = item.bossRequired || "";
    document.getElementById("f-collected").value = String(Boolean(item.collected));
    document.getElementById("f-synergy").value = item.synergy || "";
  } else {
    document.getElementById("item-modal-title").textContent = "Új tárgy hozzáadása";
    if (TRACKABLE_CATEGORIES.includes(state.activeCategory)) {
      document.getElementById("f-category").value = state.activeCategory;
    }
  }
  openModal("item-modal");
}

async function saveItemForm(e) {
  e.preventDefault();
  const editId = document.getElementById("edit-item-id").value;
  const bossVal = document.getElementById("f-boss").value.trim();
  const sourceVal = document.getElementById("f-source").value === "Base Game" ? "Base Game" : "Shadow of the Erdtree";

  let existingImage = "";
  if (editId) {
    const prev = state.items.find(i => i.id === editId);
    if (prev) existingImage = prev.image || "";
  }

  let finalImage = existingImage;
  const fileInput = document.getElementById("f-image-file");
  const urlInputVal = document.getElementById("f-image-url").value.trim();

  if (fileInput.files && fileInput.files[0]) {
    try {
      finalImage = await optimizeImageFile(fileInput.files[0], 420);
    } catch (err) {
      showToast("⚠️ Képfeldolgozási hiba, a tárgy kép nélkül mentve.");
    }
  } else if (urlInputVal) {
    finalImage = urlInputVal;
  }

  const itemId = editId || "custom-" + Date.now();
  const payload = {
    id: itemId,
    name: document.getElementById("f-name").value.trim(),
    subtitle: document.getElementById("f-subtitle").value.trim(),
    category: document.getElementById("f-category").value,
    source: sourceVal,
    image: finalImage,
    fpCost: document.getElementById("f-fp").value.trim(),
    requirements: document.getElementById("f-req").value.trim(),
    location: document.getElementById("f-location").value.trim(),
    howToGet: document.getElementById("f-howto").value.trim(),
    bossRequired: bossVal,
    bossNote: bossVal ? "" : "Nem kell bosst megölni hozzá",
    collected: document.getElementById("f-collected").value === "true",
    synergy: document.getElementById("f-synergy").value.trim()
  };

  if (editId) {
    const idx = state.items.findIndex(i => i.id === editId);
    if (idx !== -1) state.items[idx] = payload;
    showToast(`✓ Frissítve: ${payload.name}`);
  } else {
    state.items.unshift(payload);
    showToast(`+ Hozzáadva: ${payload.name}`);
  }

  if (finalImage) {
    await saveSingleImageToCloud(itemId, finalImage);
  }
  await saveState();
  renderProgress();
  renderCategoryTabs();
  renderItems();
  closeModal("item-modal");
}

function openJsonModal() {
  const exportObj = {
    items: state.items,
    stats: state.stats,
    blessings: state.blessings,
    activePreset: state.activePreset,
    weaponHybrid: state.weaponHybrid
  };
  document.getElementById("json-textarea").value = JSON.stringify(exportObj, null, 2);
  openModal("json-modal");
}

function copyJsonToClipboard() {
  const textarea = document.getElementById("json-textarea");
  textarea.select();
  textarea.setSelectionRange(0, 999999);
  try {
    document.execCommand("copy");
    showToast("📋 JSON vágólapra másolva!");
  } catch (err) {
    showToast("Nem sikerült a másolás, jelöld ki manuálisan.");
  }
}

async function importJson(replaceAll) {
  const raw = document.getElementById("json-textarea").value.trim();
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    const incomingItems = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.items) ? parsed.items : null);

    if (!incomingItems) {
      showToast("Hibás JSON formátum: 'items' tömb szükséges.");
      return;
    }

    const normalized = incomingItems.map((it, idx) => normalizeItem(it, idx));

    if (replaceAll) {
      state.items = normalized;
      if (parsed.stats && Array.isArray(parsed.stats)) state.stats = parsed.stats;
      if (parsed.blessings) state.blessings = parsed.blessings;
      if (parsed.activePreset) state.activePreset = parsed.activePreset;
      if (typeof parsed.weaponHybrid === "boolean") state.weaponHybrid = parsed.weaponHybrid;
      showToast(`↻ Teljes lista lecserélve (${normalized.length} elem)!`);
    } else {
      state.items = [...normalized, ...state.items];
      showToast(`+ ${normalized.length} új elem hozzáfűzve!`);
    }

    for (const it of normalized) {
      if (it.image) {
        await saveSingleImageToCloud(it.id, it.image);
      }
    }

    await saveState();
    renderProgress();
    renderPlanner();
    renderCategoryTabs();
    renderItems();
    closeModal("json-modal");
  } catch (e) {
    showToast("Érvénytelen JSON szintaxis! Ellenőrizd a zárójeleket.");
  }
}

function openResetModal() {
  openModal("reset-modal");
}

async function confirmReset() {
  const previousIds = state.items.map(i => i.id);
  for (const id of previousIds) {
    if (cloudImagesMap[id]) {
      await saveSingleImageToCloud(id, "");
    }
  }

  state.items = JSON.parse(JSON.stringify(DEFAULT_ITEMS));
  state.stats = JSON.parse(JSON.stringify(DEFAULT_STATS));
  state.activeCategory = "Összes";
  state.sourceFilter = "all";
  state.statusFilter = "all";
  state.searchQuery = "";
  state.activePreset = "lv150";
  state.weaponHybrid = false;
  state.plannerCollapsed = false;
  state.blessings = { scadu: 0, ash: 0 };
  await saveState();
  document.getElementById("search-input").value = "";
  document.querySelectorAll("#source-pills .status-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.source === "all");
  });
  document.querySelectorAll("#status-pills .status-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.status === "all");
  });
  renderAll();
  closeModal("reset-modal");
  showToast("↺ Alapértelmezett Faith Build lista visszaállítva!");
}

function renderAll() {
  renderProgress();
  renderPlanner();
  renderCategoryTabs();
  renderItems();
}

document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) {
      backdrop.classList.remove("open");
    }
  });
});

initAuthAndApp();