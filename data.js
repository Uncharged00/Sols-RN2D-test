// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// data.js — All static game data (auras, gears, biomes, potions, companions)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const AURAS=[
  ["Common",2,[160,160,160],[200,200,200],null],
  ["Uncommon",4,[100,200,100],[140,255,140],null],
  ["Good",5,[120,220,120],[160,255,160],null],
  ["Natural",8,[80,180,80],[100,220,100],null],
  ["Rare",16,[60,140,255],[100,180,255],null],
  ["Divinus",32,[200,180,100],[240,220,140],null],
  ["Crystallized",64,[160,220,255],[200,240,255],null],
  ["Rage",128,[220,40,40],[255,80,80],null],
  ["Topaz",150,[255,180,0],[255,220,80],null],
  ["Ruby",350,[255,30,60],[255,100,120],null],
  ["Forbidden",404,[100,0,200],[160,60,255],"Cyberspace"],
  ["Emerald",500,[0,200,80],[60,255,120],null],
  ["Gilded",512,[255,200,0],[255,240,80],"Sandstorm"],
  ["Ink",700,[20,20,40],[80,80,120],null],
  ["Jackpot",777,[255,215,0],[255,255,100],null],
  ["Sapphire",800,[30,100,255],[80,160,255],null],
  ["Aquamarine",900,[0,200,200],[80,255,240],null],
  ["Wind",900,[180,220,255],[220,240,255],"Windy"],
  ["Glacier",768,[140,200,255],[180,230,255],"Snowy"],
  ["Diaboli",1004,[180,0,60],[255,60,120],null],
  ["Precious",1024,[255,160,0],[255,200,80],null],
  ["Magnetic",2048,[60,60,200],[100,100,255],null],
  ["Sidereum",4096,[200,180,255],[220,210,255],null],
  ["Bleeding",4444,[200,0,40],[255,60,100],null],
  ["Flushed",6900,[255,120,180],[255,180,220],null],
  ["Hazard",7000,[255,200,0],[255,240,100],"Corruption"],
  ["Quartz",8192,[220,180,255],[240,210,255],null],
  ["Undead",12000,[60,200,60],[100,255,100],"Hell"],
  ["Corrosive",12000,[100,200,0],[160,255,60],"Corruption"],
  ["Rage: Heated",12800,[255,60,0],[255,140,40],null],
  ["Ink: Leak",14000,[0,0,80],[60,60,180],null],
  ["Powered",16384,[255,255,0],[255,255,120],null],
  ["Solar",50000,[255,180,0],[255,220,80],null],
  ["Lunar",50000,[180,180,255],[220,220,255],null],
  ["Aquatic",40000,[0,180,255],[80,220,255],null],
  ["Starlight",50000,[220,200,255],[240,230,255],"Starfall"],
  ["Flushed: Lobotomy",69000,[255,80,160],[255,160,220],null],
  ["Nautilus",70000,[0,160,200],[60,200,240],"Rainy"],
  ["Hazard: Rays",70000,[255,220,0],[255,255,100],"Corruption"],
  ["Permafrost",73500,[180,220,255],[220,240,255],"Snowy"],
  ["Stormal",90000,[100,100,255],[160,160,255],"Windy"],
  ["Exotic",99999,[0,240,160],[80,255,200],null],
  ["Diaboli: Void",100400,[80,0,160],[160,60,255],null],
  ["Undead: Devil",120000,[255,0,0],[255,80,80],"Hell"],
  ["Comet",120000,[200,200,255],[220,220,255],"Starfall"],
  ["Jade",125000,[0,200,120],[80,255,180],null],
  ["Bounded",200000,[100,0,200],[180,60,255],null],
  ["Eclipse",300000,[255,140,0],[255,200,80],"_craftonly"],
  ["Celestial",350000,[255,220,120],[255,240,180],null],
  ["Krawthuite",850000,[0,160,255],[80,200,255],null],
  ["Arcane",1000000,[160,0,255],[200,80,255],null],
  ["Undefined",1111000,[0,255,180],[80,255,220],"Null"],
  ["Gravitational",2000000,[80,0,200],[160,60,255],null],
  ["Bounded: Unbound",2000000,[140,0,255],[200,80,255],null],
  ["Virtual",2500000,[0,200,255],[80,240,255],"Cyberspace"],
  ["Aquatic: Flame",4000000,[255,100,0],[255,180,60],null],
  ["Poseidon",4000000,[0,100,200],[60,160,255],"Rainy"],
  ["Zeus",4500000,[255,255,100],[255,255,200],null],
  ["Galaxy",5000000,[100,0,200],[180,60,255],"Starfall"],
  ["Hades",6000000,[60,0,100],[140,0,200],"Hell"],
  ["Hypervolt",7500000,[0,255,120],[80,255,180],null],
  ["Starscorge",10000000,[255, 100, 100],[255,150,150],"Starfall"],
  ["Exotic: APEX",9000000,[0,255,180],[80,255,220],null],
  ["CHROMATIC: GENESIS",99999999,[255,100,255],[255,180,255],null],
  ["Starscorge: Radiant",100000000,[255,100,255],[255,180,255],"Starfall"],
  ["Spectraflow",100000000,[255,100,255],[255,180,255],null],
  ["Lily",112000000,[255,100,255],[255,180,255],null],
  ["Overture",150000000,[255,100,255],[255,180,255],null],
  ["Symphony",175000000,[255,100,255],[255,180,255],null],
  ["Twilight: Withering Grace",180000000,[255,100,255],[255,180,255],null],
  ["Felled",180000000,[255,100,255],[255,180,255],"Hell"],
  ["Impeached",200000000,[255,100,255],[255,180,255],"Corruption"],
  ["Lumenpool",220000000,[255,100,255],[255,180,255],"Rainy"],
  ["Hypervolt: Ever-storm",225000000,[255,100,255],[255,180,255],null],
  ["Astral: Zodiac",267200000,[255,100,255],[255,180,255],"Starfall"],
  ["Prophecy",275649430,[255,100,255],[255,180,255],"Heaven"],
  ["Exotic: Void",299999999,[255,100,255],[255,180,255],null],
  ["Overture: History",300000000,[255,100,255],[255,180,255],null],
  ["Bloodlust",300000000,[255,100,255],[255,180,255],"Hell"],
  ["Maelstrom",309999999,[255,100,255],[255,180,255],"Windy"],
  ["Perpetual",315000000,[255,100,255],[255,180,255],null],
  ["Lotusfall",320000000,[255,100,255],[255,180,255],null],
  ["Jazz: Orchestra",336870912,[255,100,255],[255,180,255],null],
  ["Archangel",350000000,[255,100,255],[255,180,255],"Heaven"],
  ["ATLAS",360000000,[200,160,80],[255,210,100],"Sandstorm"],
  ["Flora: Evergreen",370073730,[200,160,80],[255,210,100], null],
  ["CHILLSEAR",360000000,[200,160,80],[255,210,100],"Snowy"],
  ["Abyssal Hunter",400000000,[200,160,80],[255,210,100],"Rainy"],
  ["Gargantua",430000000,[200,160,80],[255,210,100],"Starfall"],
  ["Apostolos",444000000,[200,160,80],[255,210,100],"Sandstorm"],
  ["Kyawthuite: Remembrance",450000000,[200,160,80],[255,210,100],"null"],
  ["Ruins",500000000,[200,160,80],[255,210,100],null],
  ["Matrix: Overdrive",503000000,[200,160,80],[255,210,100],"Cyberspace"],
  ["Sailor: Admiral",540000000,[200,160,80],[255,210,100],"Sandstorm"],
  ["Elude",555555555000,[200,160,80],[255,210,100],"Null"],
  ["Sophyra",570000000,[200,160,80],[255,210,100],null],
  ["MATRIX ▫ REALITY",600000000,[0,255,200],[80,255,230],"Cyberspace"],
  ["Prologue",666616111000,[200,160,80],[255,210,100],"Null"],
  ["Pythios",666666666,[200,160,80],[255,210,100],"Hell"],
  ["Sovereign",750000000,[200,160,80],[255,210,100],null],
  ["Ruins: Withered",800000000,[200,160,80],[255,210,100],null],
  ["Aegis",825000000,[200,160,80],[255,210,100],"Cyberspace"],
  ["Dreamscape",850000000000,[200,160,80],[255,210,100],"Null"],
  ["ASCENDANT",935000000,[200,160,255],[240,200,255],"Heaven"],
  ["GLITCH",12210110000000000,[0,255,120],[80,255,180],"Glitch"],
  ["[OPPRESSION]",220000000000000000,[0,255,120],[80,255,180],"Glitch"],
  ["★",100000000000,[255,255,100],[255,255,200],"Dreamspace"],
  ["★★",1000000000000,[255,255,100],[255,255,200],"Dreamspace"],
  ["★★★",10000000000000,[255,255,100],[255,255,200],"Dreamspace"],
  ["Borealis",13333333000000000,[255,255,100],[255,255,200],"Dreamspace"],
  ["Dreammetric",320000000000000000,[255,255,100],[255,255,200],"Dreamspace"],
  ["NYCTOPHOBIA",1011111010000,[20,0,60],[100,0,180],"Null"],
  ["▣ PIXELATION ▣",1073741824,[0,255,80],[80,255,160],"Cyberspace"],
  ["[ Luminosity ]",1200000000,[255,255,200],[255,255,255],null],
  ["Equinox",2500000000,[255,140,0],[255,220,120],null],
];

const BIOMES=[
  {name:"Normal",    emoji:"🌍",color:[100,100,140],mult:1,  dur:0,   spawnChance:0,        item:null,            itemQty:0, controllerWeight:0,   rare:false},
  {name:"Windy",     emoji:"💨",color:[100,180,255],mult:3,  dur:120, spawnChance:1/500,    item:"Wind Essence",  itemQty:1, controllerWeight:20,  rare:false},
  {name:"Rainy",     emoji:"🌧️",color:[60,120,200], mult:4,  dur:120, spawnChance:1/750,    item:"Rainy Bottle",  itemQty:1, controllerWeight:20,  rare:false},
  {name:"Snowy",     emoji:"❄️",color:[200,220,255],mult:3,  dur:120, spawnChance:1/600,    item:"Icicle",        itemQty:1, controllerWeight:20,  rare:false},
  {name:"Starfall",  emoji:"🌟",color:[200,150,255],mult:10, dur:600, spawnChance:1/7500,   item:"Piece of Star", itemQty:3, controllerWeight:10,  rare:false},
  {name:"Corruption",emoji:"☠️",color:[120,0,200],  mult:20, dur:660, spawnChance:1/9000,   item:"Curruptaine",   itemQty:5, controllerWeight:8,   rare:false},
  {name:"Hell",      emoji:"🔥",color:[255,60,0],   mult:15, dur:666, spawnChance:1/6666,   item:"Eternal Flame", itemQty:3, controllerWeight:10,  rare:false},
  {name:"Sandstorm", emoji:"⏳",color:[200,160,60], mult:4,  dur:120, spawnChance:1/3000,   item:"Hourglass",     itemQty:1, controllerWeight:15,  rare:false},
  {name:"Heaven",    emoji:"🪽",color:[255,255,180],mult:5,  dur:660, spawnChance:1/7777,   item:"Feather Vial",  itemQty:3, controllerWeight:8,   rare:false},
  {name:"Null",      emoji:"Ø", color:[120,120,120],mult:30, dur:99,  spawnChance:1/10100,  item:"NULL",          itemQty:5, controllerWeight:5,   rare:false},
  {name:"Glitch",    emoji:"⚡",color:[0,255,120],  mult:30, dur:164, spawnChance:1/3000000,item:null,            itemQty:0, controllerWeight:2,   rare:false},
  {name:"Dreamspace",emoji:"★", color:[160,100,255],mult:30, dur:192, spawnChance:1/3500000,item:null,            itemQty:0, controllerWeight:2,   rare:false},
  {name:"Cyberspace",emoji:"💾",color:[0,200,255],  mult:50, dur:720, spawnChance:0,        item:null,            itemQty:0, controllerWeight:0,   rare:true},
];

const POTIONS=[
  {name:"Fortune I",   luck_add:150, dur:300, color:[200,200,80],  cost:200},
  {name:"Fortune II",  luck_add:200, dur:420, color:[220,220,100], cost:500},
  {name:"Fortune III", luck_add:250, dur:600, color:[255,255,120], cost:1200},
  {name:"Lucky Potion",luck_add:300, dur:600, color:[255,215,0],   cost:2500},
  {name:"Heavenly",  luck_add:100000,dur:60,color:[255,240,160], cost:100000},
];

const GEARS=[
  {name:"Luck Glove",       hand:"R",tier:"T1",luck_add:25,   speed_add:0,   coin_mult:1.0,  color:[40,160,40],   cost:500,     effect:"+25% Luck"},
  {name:"Desire Glove",     hand:"R",tier:"T1",luck_add:50,   speed_add:0,   coin_mult:1.0,  color:[80,180,80],   cost:1500,    effect:"+50% Luck"},
  {name:"Solar Device",     hand:"R",tier:"T2",luck_add:50,   speed_add:15,  coin_mult:1.0,  color:[255,180,0],   cost:5000,    effect:"+50% Luck, +15% Speed"},
  {name:"Lunar Device",     hand:"R",tier:"T2",luck_add:0,    speed_add:25,  coin_mult:1.0,  color:[160,160,255], cost:5000,    effect:"+25% Speed"},
  {name:"Shining Star",     hand:"R",tier:"T2",luck_add:50,   speed_add:0,   coin_mult:1.0,  color:[255,240,100], cost:8000,    effect:"+50% Luck (+5× in Starfall)"},
  {name:"Eclipse Device",   hand:"R",tier:"T3",luck_add:50,   speed_add:15,  coin_mult:1.0,  color:[255,140,0],   cost:15000,   effect:"+50% Luck, +15% Speed"},
  {name:"Exo Gauntlet",     hand:"R",tier:"T3",luck_add:100,  speed_add:20,  coin_mult:1.0,  color:[0,200,160],   cost:30000,   effect:"+100% Luck, +20% Speed"},
  {name:"Jackpot Gauntlet", hand:"R",tier:"T3",luck_add:77,   speed_add:7,   coin_mult:1.77, color:[255,215,0],   cost:50000,   effect:"+77% Luck, +7% Speed, +77% Coins"},
  {name:"Frozen Gauntlet",  hand:"R",tier:"T3",luck_add:150,  speed_add:-25, coin_mult:1.0,  color:[160,220,255], cost:40000,   effect:"+150% Luck, -25% Speed"},
  {name:"Windstorm Device", hand:"R",tier:"T4",luck_add:115,  speed_add:25,  coin_mult:1.0,  color:[180,210,255], cost:80000,   effect:"+115% Luck, +25% Speed"},
  {name:"Subzero Device",   hand:"R",tier:"T5",luck_add:150,  speed_add:30,  coin_mult:1.0,  color:[100,200,255], cost:150000,  effect:"+150% Luck, +30% Speed"},
  {name:"Galactic Device",  hand:"R",tier:"T5",luck_add:250,  speed_add:30,  coin_mult:1.0,  color:[80,0,200],    cost:200000,  effect:"+250% Luck, +30% Speed"},
  {name:"Volcanic Device",  hand:"R",tier:"T6",luck_add:290,  speed_add:35,  coin_mult:1.0,  color:[255,80,0],    cost:400000,  effect:"+290% Luck, +35% Speed"},
  {name:"Exoflex Device",   hand:"R",tier:"T6",luck_add:340,  speed_add:35,  coin_mult:1.0,  color:[0,255,160],   cost:600000,  effect:"+340% Luck, +35% Speed"},
  {name:"Hologrammer",      hand:"R",tier:"T7",luck_add:400,  speed_add:40,  coin_mult:1.0,  color:[0,200,255],   cost:1000000, effect:"+400% Luck, +40% Speed"},
  {name:"Ragnaröker",       hand:"R",tier:"T7",luck_add:455,  speed_add:40,  coin_mult:1.0,  color:[200,0,100],   cost:1500000, effect:"+450% Luck, +40% Speed"},
  {name:"Starshaper",       hand:"R",tier:"T8",luck_add:600,  speed_add:50,  coin_mult:1.5,  color:[255,220,80],  cost:3000000, effect:"+600% Luck, +50% Speed"},
  {name:"Neuralyzer",       hand:"R",tier:"T8",luck_add:750,  speed_add:60,  coin_mult:1.0,  color:[0,255,200],   cost:5000000, effect:"+750% Luck, +60% Speed"},
  {name:"Genesis Drive",    hand:"R",tier:"T8",luck_add:1200, speed_add:80,  coin_mult:2.0,  color:[255,255,255], cost:10000000,effect:"+1200% Luck, +80% Speed"},
  {name:"Heavenly Device",  hand:"R",tier:"T9",luck_add:1500, speed_add:120, coin_mult:3.0,  color:[255,240,160], cost:50000000,effect:"+1500% Luck, +120% Speed"},
  {name:"Gemstone Gauntlet",     hand:"L",tier:"T3",bonus_mult:2,   every_bonus:false,luck_add:50, speed_add:0,coin_mult:1.0, color:[100,200,200], cost:40000,   effect:"+80% Luck (randomised each roll)"},
  {name:"Tide Gauntlet",         hand:"L",tier:"T3",bonus_mult:2,   every_bonus:false,luck_add:50,speed_add:0,coin_mult:1.0, color:[0,160,220],   cost:35000,   effect:"+50% Luck, every 6th roll = Rainy"},
  {name:"Flesh Device",          hand:"L",tier:"T5",bonus_mult:1.3, every_bonus:true, luck_add:0, speed_add:0,coin_mult:1.0, color:[200,80,80],   cost:80000,   effect:"Every roll is a Bonus Roll (×1.3)"},
  {name:"Blessed Tide Gauntlet", hand:"L",tier:"T5",bonus_mult:2,   every_bonus:false,luck_add:120,speed_add:10,coin_mult:1.0,color:[0,200,255],  cost:200000,  effect:"+120% Luck, every 6th roll = Starfall"},
  {name:"Gravitational Device",  hand:"L",tier:"T8",bonus_mult:6,   every_bonus:false,luck_add:0, speed_add:0,coin_mult:1.0, color:[100,0,255],   cost:500000,  effect:"Bonus Roll Multiplier: ×6"},
  {name:"Pole Light Core Device",hand:"L",tier:"T9",bonus_mult:0,every_bonus:false,luck_add:500,speed_add:0,coin_mult:1.0,color:[0,180,255],cost:0,effect:"+500% Luck, every 30th roll 5x Polar Shift stacks"},
];

const AURA_RECIPES=[
  {aura:"Eclipse", desc:"Solar + Lunar", ingredients:[{name:"Solar",qty:1},{name:"Lunar",qty:1}]},
  {aura:"Atlas : A.T.L.A.S.", desc:"Advanced Sentinel", ingredients:[{name:"ATLAS",qty:1},{name:"Virtual",qty:3},{name:"Gear Basing",qty:10}]}
];

const TALISMANS=[
  {name:"Sunstone Talisman", emoji:"☀️",color:"#ffaa20", desc:"+100% Luck (day)", luck_add:100, cost:50000},
  {name:"Moonstone Talisman", emoji:"🌙",color:"#aabbff", desc:"+100% Luck (night)", luck_add:100, cost:50000},
  {name:"Day and Night Talisman", emoji:"🌓",color:"#ff8844", desc:"+125% Luck permanently", luck_add:125, cost:250000},
  {name:"Soul Collector's Talisman", emoji:"👻",color:"#aaaaff", desc:"+0.04% Luck per soul", luck_add:0, cost:1000000, effectDynamic:(s)=>s*0.04},
];

const GEAR_RECIPES=[
  {gear:"Gear Basing",desc:"Base component",ingredients:[{name:"Common",qty:1},{name:"Uncommon",qty:1},{name:"Good",qty:1},{name:"Rare",qty:1}]},
  {gear:"Luck Glove",desc:"+25% Luck",ingredients:[{name:"Gear Basing",qty:1},{name:"Crystallized",qty:1},{name:"Divinus",qty:1},{name:"Rare",qty:3}]},
  {gear:"Solar Device",desc:"+50% Luck +15% Speed",ingredients:[{name:"Gear Basing",qty:1},{name:"Solar",qty:1},{name:"Divinus",qty:1},{name:"Rare",qty:1}]},
  {gear:"Lunar Device",desc:"+25% Speed",ingredients:[{name:"Gear Basing",qty:1},{name:"Lunar",qty:1},{name:"Divinus",qty:1},{name:"Rare",qty:1}]},
  {gear:"Eclipse Device",desc:"+50% Luck +15% Speed",ingredients:[{name:"Eclipse",qty:1},{name:"Solar Device",qty:1},{name:"Lunar Device",qty:1}]},
  {gear:"Exo Gauntlet",desc:"+100% Luck +20% Speed",ingredients:[{name:"Gear Basing",qty:3},{name:"Gilded",qty:5},{name:"Precious",qty:2},{name:"Magnetic",qty:2},{name:"Sidereum",qty:1},{name:"Exotic",qty:1}]},
  {gear:"Jackpot Gauntlet",desc:"+77% Luck +7% Speed",ingredients:[{name:"Gear Basing",qty:7},{name:"Jackpot",qty:77},{name:"Gilded",qty:77},{name:"Rare",qty:777}]},
  {gear:"Windstorm Device",desc:"+115% Luck +25% Speed",ingredients:[{name:"Gear Basing",qty:5},{name:"Wind",qty:25},{name:"Stormal",qty:1},{name:"Sidereum",qty:4}]},
  {gear:"Subzero Device",desc:"+150% Luck +30% Speed",ingredients:[{name:"Gear Basing",qty:5},{name:"Permafrost",qty:2},{name:"Crystallized",qty:600},{name:"Glacier",qty:60}]},
  {gear:"Galactic Device",desc:"+250% Luck +30% Speed",ingredients:[{name:"Galaxy",qty:1},{name:"Sapphire",qty:100},{name:"Comet",qty:3},{name:"Gear Basing",qty:25}]},
  {gear:"Volcanic Device",desc:"+290% Luck +35% Speed",ingredients:[{name:"Hades",qty:1},{name:"Rage: Heated",qty:10},{name:"Diaboli",qty:140},{name:"Windstorm Device",qty:1}]},
  {gear:"Genesis Drive",desc:"+1200% Luck +80% Speed",ingredients:[{name:"CHROMATIC: GENESIS",qty:1},{name:"Galactic Device",qty:1},{name:"Volcanic Device",qty:1}]},
  {gear:"Heavenly Device",desc:"+1500% Luck +120% Speed",ingredients:[{name:"Neuralyzer",qty:1},{name:"Genesis Drive",qty:1},{name:"ASCENDANT",qty:1}]},
  {gear:"Gemstone Gauntlet",desc:"+80% Luck (random)",ingredients:[{name:"Gear Basing",qty:3},{name:"Sapphire",qty:5},{name:"Topaz",qty:5},{name:"Ruby",qty:3}]},
  {gear:"Tide Gauntlet",desc:"+50% Luck, every 6th = Rainy",ingredients:[{name:"Gear Basing",qty:3},{name:"Aquatic",qty:2},{name:"Nautilus",qty:1}]},
  {gear:"Flesh Device",desc:"Every roll is Bonus (×1.3)",ingredients:[{name:"Gear Basing",qty:5},{name:"Bleeding",qty:20},{name:"Undead",qty:5}]},
  {gear:"Blessed Tide Gauntlet",desc:"+120% Luck, every 6th = Starfall",ingredients:[{name:"Gear Basing",qty:5},{name:"Starlight",qty:3},{name:"Tide Gauntlet",qty:1}]},
  {gear:"Gravitational Device",desc:"Bonus Roll Multiplier: ×6",ingredients:[{name:"Gravitational",qty:1},{name:"Bounded",qty:3},{name:"Exotic",qty:5},{name:"Gear Basing",qty:15}]},
];

const POTION_RECIPES=[
  {name:"Fortune I", luck_add:150,dur:300, ingredients:[{name:"Lucky Potion",qty:5},{name:"Rare",qty:5}]},
  {name:"Fortune II", luck_add:200,dur:420, ingredients:[{name:"Lucky Potion",qty:10},{name:"Fortune I",qty:1}]},
  {name:"Fortune III",luck_add:250,dur:600, ingredients:[{name:"Lucky Potion",qty:20},{name:"Fortune II",qty:1}]},
  {name:"Heavenly Potion",luck_add:15000000,dur:1, ingredients:[{name:"Celestial",qty:2},{name:"Exotic",qty:1},{name:"Lucky Potion",qty:250}]},
  {name:"Godlike Potion",luck_add:40000000,dur:1, ingredients:[{name:"Lucky Potion",qty:225},{name:"Speed Potion",qty:75}]},
  {name:"Warp Potion",speed_add:1000,dur:0,rollsLeft:2000, ingredients:[{name:"Arcane",qty:1},{name:"Comet",qty:5}]},
];

const rgb=c=>`rgb(${c[0]},${c[1]},${c[2]})`;
const rgba=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
const rnd=()=>Math.random();
const TIER_NAMES=["Basic","Epic","Unique","Legendary","Mythic","Exalted","Glorious","Transcendent"];
const TIER_COLS=["#aaa","#b070ff","#00e5ff","#ffd700","#ff70ff","#ff5050","#ffff40","#ffffff"];
function auraTier(c){return c<1000?0:c<10000?1:c<100000?2:c<1000000?3:c<10000000?4:c<100000000?5:c<1000000000?6:7;}

let toastTimer;
function toast(msg,dur=2600){
  const el=document.getElementById("toast");
  el.textContent=msg;el.style.opacity="1";
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{el.style.opacity="0";},dur);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  STATE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const S={
  coins:0, rolls:0,
  biomeIdx:0, biomeTimer:0,
  rollCooldown:0, rollInterval:60,
  particles:[],
  lastAura:null,
  autoRoll:true,
  bonusRollCtr:0,
  owned_auras:{},
  owned_items:{},
  owned_talismans:[],
  equipped_talisman:null,
  talisman_stacks:0,
  equipped_aura:null,
  equipped_R:null, equipped_L:null,
  owned_gears:{},
  active_potions:[],
  isDay:true,
  dayNightTimer:150,
  companions:[],
  chatMinChance:1,
  equipped_companion:null,
  roulette_tickets:0,
  autoDelete:[],
  autoEquip:null,
  collection:{},
  // New Properties
  max_chance_seen: 0,
  quests: [
    { id: 1, desc: "Roll 100 times", target: 100, current: 0, reward: 500, done: false },
    { id: 2, desc: "Find a Rare aura", target: 1, current: 0, reward: 1000, done: false },
    { id: 3, desc: "Roll 1,000 times", target: 1000, current: 0, reward: 5000, done: false },
    { id: 4, desc: "Find a 1/1,000+ aura", target: 1, current: 0, reward: 2500, done: false }
  ]
};

function save(){
  try{localStorage.setItem("sols2d",JSON.stringify(S));}catch(e){}
}
function load(){
  try{
    const d=JSON.parse(localStorage.getItem("sols2d")||"{}");
    if(d.coins!==undefined) Object.assign(S, d);
  }catch(e){}
}