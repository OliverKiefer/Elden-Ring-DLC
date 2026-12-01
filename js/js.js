/**
   * ============================================================================
   * ÚTMUTATÓ KÉPEK BEÁLLÍTÁSÁHOZ A KÓDBAN (3. MÓD):
   * Ha letöltöd ezt a HTML fájlt a gépedre, hozz létre mellette egy "images"
   * nevű mappát, tedd bele a letöltött fegyver/pecsét/varázslat képeket, majd
   * lentebb a DEFAULT_ITEMS listában írd be az elérési utat az `image: ""` mezőbe!
   * Példa:
   *   image: "images/blasphemous-blade.png",
   *   image: "images/euporia.png",
   *
   * VAGY: egyszerűen nyisd meg az oldalt a böngészőben, és kattints bármelyik
   * kártya felső képkeretére (vagy húzd rá a letöltött képfájlt), és a böngésző
   * automatikusan optimalizálja és elmenti!
   * ============================================================================
   */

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
    { key: "vigor", name: "Vigor", current: 10, target: 60, highlight: false },
    { key: "mind", name: "Mind", current: 14, target: 30, highlight: false },
    { key: "endurance", name: "Endurance", current: 8, target: 18, highlight: false },
    { key: "strength", name: "Strength", current: 11, target: 11, highlight: false },
    { key: "dexterity", name: "Dexterity", current: 10, target: 10, highlight: false },
    { key: "intelligence", name: "Intelligence", current: 7, target: 7, highlight: false },
    { key: "faith", name: "Faith", current: 16, target: 80, highlight: true },
    { key: "arcane", name: "Arcane", current: 10, target: 10, highlight: false }
  ];

  // Category-specific custom SVG silhouettes for empty image slots
  const CATEGORY_SILHOUETTES = {
    "Weapons": `
      <svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M48 8L56 16L24 48L16 40L48 8Z"/>
        <path d="M13 37L27 51"/>
        <path d="M18 46L10 54"/>
        <circle cx="9" cy="55" r="2.5"/>
        <path d="M43 13L51 21"/>
      </svg>`,
    "Sacred Seals": `
      <svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="32" cy="24" r="14"/>
        <circle cx="32" cy="24" r="7"/>
        <path d="M32 6V10M32 38V58M14 24H18M46 24H50"/>
        <path d="M24 48C28 44 36 44 40 48"/>
      </svg>`,
    "Incantations": `
      <svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 12H46V52H18V12Z"/>
        <path d="M14 12H50M14 52H50"/>
        <path d="M32 20C36 26 40 29 40 34C40 39 36 43 32 43C28 43 24 39 24 34C24 31 26 28 28 26C28 29 30 30 31 30C30 26 32 22 32 20Z"/>
      </svg>`,
    "Buffs": `
      <svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M32 8L37 22L52 24L40 34L44 49L32 41L20 49L24 34L12 24L27 22L32 8Z"/>
        <circle cx="32" cy="30" r="5"/>
      </svg>`,
    "Armor": `
      <svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 14L32 10L44 14L52 24L46 30L42 26V52H22V26L18 30L12 24L20 14Z"/>
        <path d="M27 12L32 20L37 12"/>
        <path d="M22 38H42"/>
      </svg>`,
    "Ashes of War": `
      <svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M32 10C22 18 18 28 22 38C25 46 32 52 32 52C32 52 39 46 42 38C46 28 42 18 32 10Z"/>
        <path d="M32 22V42M24 32H40"/>
      </svg>`,
    "Talismans": `
      <svg class="pedestal-silhouette" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M24 10H40"/>
        <path d="M32 10V18"/>
        <polygon points="32,18 48,36 32,54 16,36"/>
        <circle cx="32" cy="36" r="6"/>
      </svg>`
  };

  // Complete preloaded database (all 18 items from screenshots + essential SotE Faith items)
  const DEFAULT_ITEMS = [
    // ==================== WEAPONS (4) ====================
    {
      id: "wpn-blasphemous",
      name: "Blasphemous Blade",
      subtitle: "Best Overall Faith Weapon",
      category: "Weapons",
      source: "Base Game",
      image: "",
      fpCost: "30 FP",
      requirements: "Strength 22, Dexterity 15, Faith 21 | Greatsword; a Taker's Flames skill gyógyít találatkor, és minden öléskor HP-t tölt vissza.",
      location: "Roundtable Hold — Enia (Remembrance of the Blasphemous)",
      howToGet: "Teljesítsd a Volcano Manor bérgyilkos-megbízásokat vagy járd végig a kazamatát az Audience Pathway Grace-ig, győzd le a bosst, majd váltsd be a Remembrance-t Eniánál.",
      bossRequired: "God-Devouring Serpent / Rykard, Lord of Blasphemy",
      bossNote: "",
      synergy: "Fire Scorpion Charm + Godfrey Icon + Golden Vow mellett szinte megállíthatatlan PvE fegyver.",
      collected: false
    },
    {
      id: "wpn-euporia",
      name: "Euporia",
      subtitle: "Best Pure Faith Weapon (DLC)",
      category: "Weapons",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "25 FP",
      requirements: "Strength 16, Dexterity 16, Faith 24 | Twinblade; folyamatos találatokkal feltöltődik a penge, ami brutális Holy sebzést ad.",
      location: "Enir-Ilim — Rejtett alsó szentély (Belurat felett)",
      howToGet: "A Sealing Tree elégetése után indulj a Spiral Rise Grace-től lefelé a lépcsőkön, ugorj ki az ablakon a külső párkányokra, ugorj át a szakadékon a tetőre, majd két egymást követő lifttel menj le a rejtett templomba.",
      bossRequired: "Messmer the Impaler és Romina, Saint of the Bud",
      bossNote: "",
      synergy: "Enir-Ilim megnyitásához kell Messmer és Romina legyőzése; maga a fegyver előtt csak Horned Warriorok vannak.",
      collected: false
    },
    {
      id: "wpn-fire-knight-gs",
      name: "Fire Knight's Greatsword",
      subtitle: "Best Colossal Sword for Flame Art (DLC)",
      category: "Weapons",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "",
      requirements: "Strength 22, Dexterity 18, Faith 12 | Colossal Sword; veleszületett Fire sebzés + gyors R1 mozdulatsor + infúziózható.",
      location: "Scadu Altus — Shadow Keep (Specimen Storehouse)",
      howToGet: "A Shadow Keep belső könyvtárában és hídjain járőröző nagykardos Fire Knight lovagokból farmolható ki (használj Silver-Pickled Fowl Footot vagy Silver Scarabot).",
      bossRequired: "Golden Hippopotamus (Shadow Keep kapuőrző)",
      bossNote: "",
      synergy: "Flame Art affinitással és a Flame Spear Ash of Warral kombinálva B Faith skálázást és hatalmas tűzsebzést kap.",
      collected: false
    },
    {
      id: "wpn-black-steel-hammer",
      name: "Black Steel Greathammer",
      subtitle: "Best Sacred Guard Counter Weapon (DLC)",
      category: "Weapons",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "",
      requirements: "Strength 25, Dexterity 11, Faith 17 | Greathammer; Guard Counter támadáskor extra szent robbanást idéz elő.",
      location: "Gravesite Plain — Church of Consolation",
      howToGet: "A Scorched Ruins Grace-től délkeletre a sziklafal mentén lovagolj el a Church of Consolation templomig; a bent álló Black Knight garantáltan dobja első legyőzésre.",
      bossRequired: "",
      bossNote: "Nem kell boss (a templomban álló Black Knight 100%-ban dobja)",
      synergy: "Sacred Blade Ash of Warral és Two-Handed Sword Talisman-nal elképesztő Stance-törő Holy fegyver.",
      collected: false
    },

    // ==================== SACRED SEALS (3) ====================
    {
      id: "seal-godslayer",
      name: "Godslayer's Seal",
      subtitle: "Best Mid-Game Faith Seal",
      category: "Sacred Seals",
      source: "Base Game",
      image: "",
      fpCost: "",
      requirements: "Strength 4, Faith 27 | +10% Black Flame Incantation bónusz; 27–68 Faith között a legerősebb Incant Scaling.",
      location: "Limgrave — Stormveil Castle (alagsori pince)",
      howToGet: "A Rampart Tower Site of Grace-től menj le a belső udvar aljára, majd onnan a patkányos pincébe. A pince végében lévő imp szobornál használj 1 db Stonesword Key-t a ködfal kinyitásához, és a benti ládából vedd ki a pecsétet.",
      bossRequired: "",
      bossNote: "Nem kell boss (csak a pincében lévő pár patkány)",
      synergy: "Középjátékban (27–68 Faith között) ezzel castolj minden varázslatot, utána pedig tartsd az off-handben, ha Black Flame varázslatokat használsz.",
      collected: false
    },
    {
      id: "seal-erdtree",
      name: "Erdtree Seal",
      subtitle: "Best for High Faith (69–80+ Faith)",
      category: "Sacred Seals",
      source: "Base Game",
      image: "",
      fpCost: "",
      requirements: "Faith 40 | S Faith skálázás, súly 0.0; 69+ Faith felett a legmagasabb sebzésű pecsét az egész játékban.",
      location: "Mt. Gelmir — Volcano Manor (Prison Town)",
      howToGet: "A Prison Town Church Site of Grace-től haladj a láva feletti épületeken és az alsó utcán a Guest Hall felé; egy nyitott épület/cella padlóján, egy holttesten fekszik.",
      bossRequired: "",
      bossNote: "Nem kötelező boss (egy Omenkiller és Man-Serpentek őrzik a környéket)",
      synergy: "80 Faith-nél 353 Incant Scalinget ad — ez legyen a fő varázsló pecséted a DLC-ben!",
      collected: false
    },
    {
      id: "seal-fire-knight",
      name: "Fire Knight's Seal",
      subtitle: "Best Off-Hand Seal for Messmer's Flame (DLC)",
      category: "Sacred Seals",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "",
      requirements: "Strength 4, Faith 23 | +15% Messmer's Flame Incantation sebzésbónusz, súly 0.0.",
      location: "Scadu Altus — Shadow Keep, Church District (lecsapolt alsó szint)",
      howToGet: "A Church District tetőiről leereszkedve húzd meg a vízleeresztő kart, majd az alsó lecsapolt csarnokban egy zárt ajtó mögötti hullán találod meg.",
      bossRequired: "",
      bossNote: "Nem kell boss (a lecsapolás után két Fire Knight őrzi a szintet)",
      synergy: "Tartsd a bal kezedben passzív bónuszért, miközben a jobb kezedben lévő Erdtree Seallel castolsz!",
      collected: false
    },

    // ==================== INCANTATIONS (6) ====================
    {
      id: "inc-knights-lightning",
      name: "Knight's Lightning Spear",
      subtitle: "Best General Offensive Incantation",
      category: "Incantations",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "28 FP",
      requirements: "Faith 36 | 28 FP | 1 Memory Slot | Egy fő villámdárda + több követő villámlövedék egyszerre.",
      location: "Ancient Ruins of Rauh — Scorpion River Catacombs",
      howToGet: "Az Ancient Ruins Base Grace-től délnyugatra a folyó mentén menj a katakombába; a második tüskés mennyezet-csapda végén balra ess le a titkos alsó járatba az oltárhoz.",
      bossRequired: "",
      bossNote: "Katakomba boss nem kell (egy Black Knight őrzi a titkos teremben)",
      synergy: "Death Knight Set (+8%) + Godfrey Icon (+15% töltve) + Lightning Scorpion Charm (+12%) = brutális minden-célpont DPS.",
      collected: false
    },
    {
      id: "inc-catch-flame",
      name: "Catch Flame",
      subtitle: "Best Close-Range Incantation",
      category: "Incantations",
      source: "Base Game",
      image: "",
      fpCost: "10 FP",
      requirements: "Faith 8 | 10 FP | 1 Memory Slot | Villámgyors, futás és ugrás közben is láncban elsüthető tűzcsapás.",
      location: "Roundtable Hold — Brother Corhyn (600 Runa)",
      howToGet: "Utazz a Roundtable Holdba és vedd meg Brother Corhyntól (Prophet kezdőkaszttal alapból megvan).",
      bossRequired: "",
      bossNote: "Senkit nem kell megölni hozzá",
      synergy: "Közelharcban gyorsabb és nagyobb DPS-e van, mint a legtöbb fegyvernek; Fire Scorpion Charmmal hatalmasat üt.",
      collected: false
    },
    {
      id: "inc-ancient-dragons-lightning",
      name: "Ancient Dragons' Lightning Strike",
      subtitle: "Best Large Boss Killer",
      category: "Incantations",
      source: "Base Game",
      image: "",
      fpCost: "36 FP",
      requirements: "Faith 26 | 36 FP | 1 Memory Slot | Vörös villámok sorozatát idézi le nagy területen.",
      location: "Crumbling Farum Azula — Ancient Dragon Prayerbook (Miriel / Corhyn: 10 000 Runa)",
      howToGet: "A Tempest-Facing Balcony Grace-től ugorj le a bal oldali lebegő romokra, fuss át az ősi sárkány mellett az épületbe az Ancient Dragon Prayerbookért, majd add oda Mirielnek (Church of Vows).",
      bossRequired: "Fire Giant (Farum Azula eléréséhez)",
      bossNote: "",
      synergy: "Nagy testű bossok (sárkányok, Bayle, Hippopotamus) alatt többszörösen talál, pillanatok alatt ledarálja a HP-jukat.",
      collected: false
    },
    {
      id: "inc-pest-thread-spears",
      name: "Pest-Thread Spears",
      subtitle: "Best Against Massive Enemies",
      category: "Incantations",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "28 FP",
      requirements: "Faith 26 | 28 FP | 1 Memory Slot | Fizikai sebzést okozó fénylő szálak Faith skálázással.",
      location: "Ancient Ruins of Rauh — Church of the Bud, Main Entrance előtti templomudvar",
      howToGet: "A Viaduct Minor Tower vagy az Ancient Ruins East Grace-től nyugat felé haladj a romokon át a Church of the Bud bejárata előtti skarlátrothadásos területig, a Kindred of Rot lények által őrzött oltárnál.",
      bossRequired: "",
      bossNote: "Nem kell bosst megölni hozzá",
      synergy: "Mivel fizikai sebzést okoz, az elemental-rezisztens óriás bossokat is átszúrja többszörös találattal!",
      collected: false
    },
    {
      id: "inc-giantsflame",
      name: "Giantsflame Take Thee",
      subtitle: "Best Fire Projectile",
      category: "Incantations",
      source: "Base Game",
      image: "",
      fpCost: "30 FP",
      requirements: "Faith 30 | 30 FP | 2 Memory Slot | Hatalmas robbanó tűzgolyó, amely felborítja az emberméretű ellenfeleket.",
      location: "Mountaintops of the Giants — Guardians' Garrison (Giant's Prayerbook — Miriel / Corhyn: 13 000 Runa)",
      howToGet: "A Whiteridge Road Grace-től délre a Guardians' Garrison erőd legfelső tornyának tetején lévő ládából vedd ki a Giant's Prayerbookot, és add oda Mirielnek.",
      bossRequired: "",
      bossNote: "Nem kötelező boss (a torony tetején Chief Guardian Arghanthy Fire Prelate őrzi a ládát)",
      synergy: "Feltöltve (Godfrey Icon) hatalmas területi robbanást okoz, és könnyedén stunlockolja az elit lovagokat.",
      collected: false
    },
    {
      id: "inc-multilayered-ring",
      name: "Multilayered Ring of Light",
      subtitle: "Best Holy Projectile",
      category: "Incantations",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "23 FP",
      requirements: "Faith 36 | 23 FP | 1 Memory Slot | Pörgő szent fénygyűrűt lő ki, amely a célponton maradva folyamatosan sebez.",
      location: "Scadu Altus — Shadow Keep, Church District (lecsapolt templomnegyed)",
      howToGet: "A Church District Entrance Grace-től a háztetőkön át juss be a templomba, húzd meg a vízleeresztő kart, majd menj le az alsó száraz szintre az udvarra.",
      bossRequired: "Ulcerated Tree Spirit (Church District udvar)",
      bossNote: "",
      synergy: "Nagyon alacsony FP költség (23 FP) mellett elképesztő Holy DPS-t ad nagy vagy lassú célpontokon.",
      collected: false
    },

    // ==================== BUFFS (2) ====================
    {
      id: "buff-golden-vow",
      name: "Golden Vow",
      subtitle: "Best General Buff",
      category: "Buffs",
      source: "Base Game",
      image: "",
      fpCost: "47 FP",
      requirements: "Faith 25 | 47 FP | 1 Memory Slot | +15% minden sebzés és +10% minden sebzés-ellenállás 80 másodpercig.",
      location: "Mt. Gelmir — Corpse-Stench Shack",
      howToGet: "A Bridge of Iniquity Grace-től északnyugatra a hegyi ösvényen keresd meg a füstölgő kunyhót; a belsejében lévő holttestről vehető fel.",
      bossRequired: "",
      bossNote: "Nem kell boss (Anastasia NPC invader támadhat a kunyhónál, de nem kötelező legyőzni)",
      synergy: "Aura buffként minden más body buffal és talizmánnal összeadódik — minden boss-harc előtt kötelező!",
      collected: false
    },
    {
      id: "buff-fgms",
      name: "Flame, Grant Me Strength",
      subtitle: "Best Body Buff for Fire & Physical",
      category: "Buffs",
      source: "Base Game",
      image: "",
      fpCost: "28 FP",
      requirements: "Faith 15 | 28 FP | 1 Memory Slot | +20% fizikai és +20% tűzsebzés + gyorsabb Stamina regeneráció 30 mp-ig.",
      location: "Caelid — Fort Gael (várfal mögött)",
      howToGet: "A Fort Gael North Grace-től délre kerüld meg a várat a külső fal mentén a hátsó oldalra; két Flame Chariot harci szekér között egy holttesten találod.",
      bossRequired: "",
      bossNote: "Senkit nem kell megölni hozzá",
      synergy: "Golden Vow-val összeadódik! Blasphemous Blade és Flame Art fegyverek sebzését brutálisan megdobja.",
      collected: false
    },

    // ==================== ARMOR (2) ====================
    {
      id: "arm-death-knight",
      name: "Death Knight Set",
      subtitle: "Best for Dragon Cult Incantations",
      category: "Armor",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "",
      requirements: "Nincs stat követelmény, súly 26.2 | Darabonként +2%, teljes szettben +8% Dragon Cult Incantation sebzés.",
      location: "Cerulean Coast / Recluses' River — Darklight Catacombs",
      howToGet: "A Castle Front Grace-től délkeletre az Ellac River Cave-en át juss el a Recluses' River alsó szakaszára, ereszkedj le a sziklákon a Darklight Catacombs legalsó szintjére, ahol egy holttesten fekszik a teljes szett.",
      bossRequired: "",
      bossNote: "Nem kell boss (Jori, Elder Inquisitor boss előtt szedhető fel)",
      synergy: "Közvetlenül erősíti a Knight's Lightning Spear és az Ancient Dragons' Lightning Strike varázslatokat!",
      collected: false
    },
    {
      id: "arm-rakshasa",
      name: "Rakshasa Set",
      subtitle: "Best Glass-Cannon Damage Armor (+8% All Damage)",
      category: "Armor",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "",
      requirements: "Nincs stat követelmény, súly 30.8 | Darabonként +2%, teljes szettben +8% minden sebzésre (varázslat + fegyver).",
      location: "Scadu Altus / Recluses' River — Eastern Nameless Mausoleum",
      howToGet: "A Shadow Keepből a rejtett kőkoporsón át juss le a Recluses' River felső folyásához, ereszkedj le a vízesés melletti párkányokon a keleti mauzóleumhoz.",
      bossRequired: "Rakshasa (Eastern Nameless Mausoleum boss)",
      bossNote: "",
      synergy: "A kevés páncél egyike, ami minden sebzéstípust (Holy, Fire, Lightning, Physical) egyszerre növel!",
      collected: false
    },

    // ==================== ASHES OF WAR (3) ====================
    {
      id: "aow-flaming-strike",
      name: "Flaming Strike",
      subtitle: "Best General Flame Art Ash of War",
      category: "Ashes of War",
      source: "Base Game",
      image: "",
      fpCost: "14 FP",
      requirements: "Kardok, balták, kalapácsok, lándzsák, alabárdok stb. — Flame Art affinitással | Lángcsóva + tűzbevonat a fegyverre.",
      location: "Caelid — Redmane Castle mögötti temető",
      howToGet: "Az Impassable Greatbridge Site of Grace-től kerüld meg a várat a jobb oldali sziklafal és a tengerpart mentén haladó ösvényen a vár mögötti temetőig.",
      bossRequired: "",
      bossNote: "Teardrop Scarab szkarabeuszt kell leütni (boss nem kell)",
      synergy: "Flame Art affinitással tisztán Faith-ből skálázódik, a második R2 csapás pedig 40 mp-re tűzzel vonja be a pengét.",
      collected: false
    },
    {
      id: "aow-flame-spear",
      name: "Flame Spear",
      subtitle: "Best DLC Flame Art Ash of War",
      category: "Ashes of War",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "18 FP",
      requirements: "Nagykardok (pl. Fire Knight's Greatsword), lándzsák, Heavy Thrusting Swordok, Twinblade-ek | Töltött tűzlövedék + tűzbónusz.",
      location: "Scadu Altus — Shadow Keep (Specimen Storehouse előtti udvar)",
      howToGet: "A Shadow Keep főkapuja után haladj át a lángszórós hajókkal teli téren a Specimen Storehouse bejárata felé, ahol az elit lovag őrködik.",
      bossRequired: "Golden Hippopotamus (kapuőr) és Fire Knight Kood",
      bossNote: "",
      synergy: "Feltölthető skill, ezért a Godfrey Icon és a Fire Scorpion Charm is erősíti!",
      collected: false
    },
    {
      id: "aow-flame-skewer",
      name: "Flame Skewer",
      subtitle: "Best Aggressive DLC Fire Option",
      category: "Ashes of War",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "16 FP",
      requirements: "Kardok, nagykardok, balták, lándzsák, alabárdok stb. | Előretörő tűzdöfés + fegyverbevonat.",
      location: "Scadu Altus — Church of the Crusade",
      howToGet: "A Highroad Cross Site of Grace-től indulj északnyugatra a dombtetőn lévő romos templomba (Church of the Crusade), ahol belépéskor megtámad az invader.",
      bossRequired: "Fire Knight Queelign (NPC Invader)",
      bossNote: "",
      synergy: "Nagy Stance-sebzést okoz és agresszív közelharcban villámgyorsan lángba borítja a fegyvert.",
      collected: false
    },

    // ==================== TALISMANS (5) ====================
    {
      id: "tal-flocks-canvas",
      name: "Flock's Canvas Talisman",
      subtitle: "Best Overall for Incantations",
      category: "Talismans",
      source: "Base Game",
      image: "",
      fpCost: "",
      requirements: "Nincs követelmény, súly 1.0 | +8% sebzés minden Incantation varázslatra.",
      location: "Caelid — Gowry's Shack",
      howToGet: "Vidd végig Millicent küldetéssorozatát Elphaelig (segíts neki legyőzni a nővéreit), majd térj vissza Gowry kunyhójához Caelidbe.",
      bossRequired: "Commander O'Neil (Swamp of Aeonia) és Ulcerated Tree Spirit (Elphael)",
      bossNote: "",
      synergy: "Minden egyes támadó Incantationt felerősít — állandó helye van a 4 talizmán között.",
      collected: false
    },
    {
      id: "tal-godfrey-icon",
      name: "Godfrey Icon",
      subtitle: "Best for Charged Incantations",
      category: "Talismans",
      source: "Base Game",
      image: "",
      fpCost: "",
      requirements: "Nincs követelmény, súly 0.8 | +15% sebzés minden feltöltött (Charged) Incantationre és Skillre.",
      location: "Altus Plateau — Golden Lineage Evergaol",
      howToGet: "A Grand Lift of Dectus kijáratától közvetlenül keletre (jobbra) lévő Evergaol megnyitása 1 db Stonesword Key-jel.",
      bossRequired: "Godefroy the Grafted (Evergaol boss)",
      bossNote: "",
      synergy: "A Knight's Lightning Spear, Giantsflame Take Thee és a Flame Spear skill is feltölthető — +15% extra sebzés!",
      collected: false
    },
    {
      id: "tal-lightning-scorpion",
      name: "Lightning Scorpion Charm",
      subtitle: "Best for Lightning Builds",
      category: "Talismans",
      source: "Base Game",
      image: "",
      fpCost: "",
      requirements: "Nincs követelmény, súly 0.8 | +12% Lightning sebzés, cserébe -10% fizikai sebzés-ellenállás.",
      location: "Altus Plateau — Wyndham Catacombs",
      howToGet: "Az Erdtree-Gazing Hill Grace-től északra a Wyndham Ruins mögötti katakombában, a tüskés lift alatti csatornán át az Imp szoborral lezárt szobában (1 db Stonesword Key).",
      bossRequired: "",
      bossNote: "Nem kell bosst megölni hozzá",
      synergy: "Death Knight Settel és Godfrey Iconnal kombinálva a villám varázslatok elképesztő sebzést érnek el.",
      collected: false
    },
    {
      id: "tal-two-handed",
      name: "Two-Handed Sword Talisman",
      subtitle: "Best Melee Talisman (+15% Two-Handed Attack — DLC)",
      category: "Talismans",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "",
      requirements: "Nincs követelmény, súly 1.3 | +15% fegyversebzés minden két kézbe fogott (two-handed) fegyverrel.",
      location: "Ancient Ruins of Rauh — Temple Town Ruins",
      howToGet: "A Temple Town Ruins Grace-től menj fel a romok tetején lévő toronyba (a nagy íjász óriás fölötti szobában egy ládában van).",
      bossRequired: "",
      bossNote: "Nem kell bosst megölni hozzá",
      synergy: "Euporia és Fire Knight's Greatsword kétkezes használatánál hatalmas alapsebzés-növelést ad.",
      collected: false
    },
    {
      id: "tal-golden-braid",
      name: "Golden Braid",
      subtitle: "Best Holy Defense Talisman (DLC Final Boss Counter)",
      category: "Talismans",
      source: "Shadow of the Erdtree",
      image: "",
      fpCost: "",
      requirements: "Nincs követelmény, súly 0.9 | +22% Holy sebzés-ellenállás (a játék legerősebb Holy védelmi talizmánja).",
      location: "Scaduview — Shaman Village",
      howToGet: "A Shadow Keep hátsó kijáratánál (Back Gate) az O Mother gesztussal nyisd meg a titkos átjárót Hinterlandbe, majd lovagolj északkeletre a Shaman Village nagy fája alá.",
      bossRequired: "Commander Gaius (Shadow Keep Back Gate őrzője)",
      bossNote: "",
      synergy: "Kötelező talizmán a DLC utolsó főbossának második fázisához!",
      collected: false
    }
  ];

  const STORAGE_KEY = "sote_faith_tracker_v3";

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

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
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
      }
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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        items: state.items,
        stats: state.stats,
        blessings: state.blessings,
        activePreset: state.activePreset,
        weaponHybrid: state.weaponHybrid,
        plannerCollapsed: state.plannerCollapsed
      }));
    } catch (e) {
      showToast("⚠️ Figyelem: A böngésző tárhelye megtelt! Készíts JSON mentést.");
    }
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // ============================================================================
  // IMAGE OPTIMIZATION (HTML5 Offscreen Canvas — preserves PNG/WebP transparency)
  // ============================================================================
  function optimizeImageFile(file, maxWidth = 640) {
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

          // WebP supports alpha transparency and keeps localStorage compact
          let dataUrl = canvas.toDataURL("image/webp", 0.88);
          if (!dataUrl.startsWith("data:image/webp")) {
            dataUrl = canvas.toDataURL("image/png");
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
      const optimizedDataUrl = await optimizeImageFile(file, 640);
      const item = state.items.find(i => i.id === itemId);
      if (!item) return;
      item.image = optimizedDataUrl;
      saveState();
      renderItems();
      showToast(`🖼️ Kép feltöltve: ${item.name}`);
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

  function saveImageUrlForm(e) {
    e.preventDefault();
    const itemId = document.getElementById("url-modal-item-id").value;
    const val = document.getElementById("url-modal-input").value.trim();
    const item = state.items.find(i => i.id === itemId);
    if (!item) return;
    item.image = val;
    saveState();
    renderItems();
    closeModal("image-url-modal");
    showToast(val ? `🔗 Kép útvonal mentve: ${item.name}` : `Kép törölve: ${item.name}`);
  }

  function removeItemImage(itemId, event) {
    if (event) event.stopPropagation();
    const item = state.items.find(i => i.id === itemId);
    if (!item) return;
    item.image = "";
    saveState();
    renderItems();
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
              <div class="pedestal-subhint">Automatikusan optimalizálja és elmenti a böngésző</div>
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

  function deleteItem(id) {
    const idx = state.items.findIndex(i => i.id === id);
    if (idx === -1) return;
    const removed = state.items.splice(idx, 1)[0];
    saveState();
    renderProgress();
    renderCategoryTabs();
    renderItems();
    showToast(`🗑 Törölve: ${removed.name}`);
  }

  // Modal Controls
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
        finalImage = await optimizeImageFile(fileInput.files[0], 640);
      } catch (err) {
        showToast("⚠️ Képfeldolgozási hiba, a tárgy kép nélkül mentve.");
      }
    } else if (urlInputVal) {
      finalImage = urlInputVal;
    }

    const payload = {
      id: editId || "custom-" + Date.now(),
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

    saveState();
    renderProgress();
    renderCategoryTabs();
    renderItems();
    closeModal("item-modal");
  }

  // JSON Import / Export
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

  function importJson(replaceAll) {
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

      saveState();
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

  function confirmReset() {
    localStorage.removeItem(STORAGE_KEY);
    state.activeCategory = "Összes";
    state.sourceFilter = "all";
    state.statusFilter = "all";
    state.searchQuery = "";
    state.activePreset = "lv150";
    state.weaponHybrid = false;
    state.blessings = { scadu: 0, ash: 0 };
    loadState();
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

  loadState();
  renderAll();