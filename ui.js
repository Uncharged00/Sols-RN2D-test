// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ui.js — All overlay screens, companions, chat, roulette, quests & leaderboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ── Companions ────────────────────────────────────────────────────────────────
const COMPANIONS=[
  {id:"cat",name:"Cat",color:"#ffcc88",rarity:"Common",svg:`<svg viewBox="0 0 60 80" width="60" height="80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="cBody" cx="40%" cy="35%" r="60%"><stop offset="0%" stop-color="#ffe0a0"/><stop offset="100%" stop-color="#d4823a"/></radialGradient><radialGradient id="cHead" cx="38%" cy="32%" r="62%"><stop offset="0%" stop-color="#ffe8b0"/><stop offset="100%" stop-color="#cc7a30"/></radialGradient><filter id="sf0"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.35"/></filter></defs><path d="M42 62 Q58 54 55 44 Q52 36 46 40" stroke="#c07030" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="54" rx="16" ry="19" fill="url(#cBody)" filter="url(#sf0)"/><ellipse cx="30" cy="57" rx="9" ry="12" fill="#fff4dd"/><ellipse cx="20" cy="71" rx="6" ry="4" fill="#d4823a"/><ellipse cx="40" cy="71" rx="6" ry="4" fill="#d4823a"/><ellipse cx="20" cy="70" rx="5" ry="3" fill="#ffe0a0"/><ellipse cx="40" cy="70" rx="5" ry="3" fill="#ffe0a0"/><polygon points="16,22 11,10 22,16" fill="#d4823a"/><polygon points="44,22 49,10 38,16" fill="#d4823a"/><polygon points="17,21 13,13 21,17" fill="#f0a060"/><polygon points="43,21 47,13 39,17" fill="#f0a060"/><ellipse cx="30" cy="28" rx="15" ry="14" fill="url(#cHead)" filter="url(#sf0)"/><ellipse cx="23" cy="27" rx="4" ry="4.5" fill="#1a4a1a"/><ellipse cx="37" cy="27" rx="4" ry="4.5" fill="#1a4a1a"/><ellipse cx="23" cy="26" rx="1.5" ry="2" fill="white" opacity="0.7"/><ellipse cx="37" cy="26" rx="1.5" ry="2" fill="white" opacity="0.7"/><circle cx="23.8" cy="25.5" r="0.7" fill="white" opacity="0.9"/><circle cx="37.8" cy="25.5" r="0.7" fill="white" opacity="0.9"/><path d="M28.5 32 L30 34 L31.5 32 Z" fill="#e87070"/><line x1="8" y1="31" x2="22" y2="32" stroke="#888" stroke-width="0.7" opacity="0.7"/><line x1="38" y1="32" x2="52" y2="31" stroke="#888" stroke-width="0.7" opacity="0.7"/></svg>`},
  {id:"dog",name:"Dog",color:"#c8964a",rarity:"Common",svg:`<svg viewBox="0 0 60 80" width="60" height="80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="dBody" cx="40%" cy="35%" r="60%"><stop offset="0%" stop-color="#e8b870"/><stop offset="100%" stop-color="#a06830"/></radialGradient><radialGradient id="dHead" cx="38%" cy="32%" r="62%"><stop offset="0%" stop-color="#f0c880"/><stop offset="100%" stop-color="#a87030"/></radialGradient><filter id="sf1"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.3"/></filter></defs><path d="M44 58 Q58 48 56 38" stroke="#a06830" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="54" rx="17" ry="19" fill="url(#dBody)" filter="url(#sf1)"/><ellipse cx="30" cy="57" rx="10" ry="12" fill="#f8e0b0"/><ellipse cx="19" cy="71" rx="7" ry="4.5" fill="#a06830"/><ellipse cx="41" cy="71" rx="7" ry="4.5" fill="#a06830"/><ellipse cx="13" cy="26" rx="7" ry="10" fill="#8a5820" transform="rotate(-20 13 26)"/><ellipse cx="47" cy="26" rx="7" ry="10" fill="#8a5820" transform="rotate(20 47 26)"/><ellipse cx="30" cy="27" rx="16" ry="15" fill="url(#dHead)" filter="url(#sf1)"/><ellipse cx="30" cy="33" rx="8" ry="6" fill="#dda860"/><ellipse cx="23" cy="25" rx="4.5" ry="4.5" fill="#301808"/><ellipse cx="37" cy="25" rx="4.5" ry="4.5" fill="#301808"/><circle cx="23.8" cy="23.5" r="0.8" fill="white" opacity="0.95"/><circle cx="37.8" cy="23.5" r="0.8" fill="white" opacity="0.95"/><ellipse cx="30" cy="31" rx="3.5" ry="2.5" fill="#1a0a00"/><path d="M27 34.5 Q30 37.5 33 34.5" stroke="#805028" stroke-width="1" fill="none"/></svg>`},
  {id:"ghost",name:"Ghost",color:"#c8c8ff",rarity:"Common",svg:`<svg viewBox="0 0 60 80" width="60" height="80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="gBody" cx="42%" cy="30%" r="65%"><stop offset="0%" stop-color="#f0f0ff"/><stop offset="100%" stop-color="#9898cc"/></radialGradient><filter id="sf2"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#6060aa" flood-opacity="0.5"/></filter></defs><path d="M8 30 Q8 10 30 8 Q52 10 52 30 L52 58 Q46 52 40 58 Q34 52 30 58 Q26 52 20 58 Q14 52 8 58 Z" fill="url(#gBody)" filter="url(#sf2)"/><ellipse cx="30" cy="32" rx="12" ry="14" fill="rgba(255,255,255,0.12)"/><ellipse cx="21" cy="30" rx="5.5" ry="6.5" fill="#202070"/><ellipse cx="39" cy="30" rx="5.5" ry="6.5" fill="#202070"/><circle cx="20.5" cy="27.5" r="1.2" fill="white" opacity="0.9"/><circle cx="38.5" cy="27.5" r="1.2" fill="white" opacity="0.9"/><path d="M22 40 Q25 44 30 42 Q35 44 38 40" stroke="#5050aa" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M8 36 Q2 32 4 26" stroke="#b0b0e8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 36 Q58 32 56 26" stroke="#b0b0e8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="4" cy="25" r="4" fill="#c0c0ee"/><circle cx="56" cy="25" r="4" fill="#c0c0ee"/></svg>`},
  {id:"star",name:"Star",color:"#ffd700",rarity:"Rare",svg:`<svg viewBox="0 0 60 80" width="60" height="80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="sBody" cx="42%" cy="35%" r="60%"><stop offset="0%" stop-color="#fff0a0"/><stop offset="100%" stop-color="#c89000"/></radialGradient><filter id="sf3"><feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#ffd700" flood-opacity="0.6"/></filter></defs><polygon points="30,8 35,22 50,22 38,31 42,46 30,37 18,46 22,31 10,22 25,22" fill="url(#sBody)" filter="url(#sf3)"/><ellipse cx="24" cy="25" rx="3" ry="3.2" fill="#3a2000"/><ellipse cx="36" cy="25" rx="3" ry="3.2" fill="#3a2000"/><circle cx="24" cy="23.5" r="0.7" fill="white" opacity="0.9"/><circle cx="36" cy="23.5" r="0.7" fill="white" opacity="0.9"/><path d="M26 30 Q30 33 34 30" stroke="#7a5000" stroke-width="1" fill="none"/><rect x="24" y="46" width="5" height="14" rx="2.5" fill="#ffd700"/><rect x="31" y="46" width="5" height="14" rx="2.5" fill="#ffd700"/><ellipse cx="26.5" cy="61" rx="5" ry="3" fill="#c89000"/><ellipse cx="33.5" cy="61" rx="5" ry="3" fill="#c89000"/></svg>`},
  {id:"moon",name:"Moon",color:"#aaaaff",rarity:"Rare",svg:`<svg viewBox="0 0 60 80" width="60" height="80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="mBody" cx="38%" cy="32%" r="62%"><stop offset="0%" stop-color="#e8e8ff"/><stop offset="100%" stop-color="#8080cc"/></radialGradient><filter id="sf4"><feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#8888ff" flood-opacity="0.5"/></filter></defs><circle cx="6" cy="12" r="1.5" fill="#ffffaa" opacity="0.8"/><circle cx="54" cy="8" r="1" fill="#ffffaa" opacity="0.7"/><path d="M44 16 A22 22 0 1 0 44 54 A16 16 0 1 1 44 16 Z" fill="url(#mBody)" filter="url(#sf4)"/><circle cx="22" cy="40" r="3.5" fill="none" stroke="rgba(140,140,220,0.5)" stroke-width="1.2"/><circle cx="16" cy="28" r="2" fill="none" stroke="rgba(140,140,220,0.35)" stroke-width="0.8"/><ellipse cx="24" cy="27" rx="4" ry="4.2" fill="#202070"/><ellipse cx="34" cy="27" rx="4" ry="4.2" fill="#202070"/><circle cx="24" cy="25" r="0.8" fill="white" opacity="0.9"/><circle cx="34" cy="25" r="0.8" fill="white" opacity="0.9"/><path d="M22 33 Q28 37 34 33" stroke="#5050aa" stroke-width="1.2" fill="none"/><ellipse cx="29" cy="68" rx="12" ry="5" fill="#8080cc" opacity="0.7"/><ellipse cx="29" cy="66" rx="7" ry="2.5" fill="#d8d8ff"/></svg>`},
  {id:"flame",name:"Flame",color:"#ff6030",rarity:"Rare",svg:`<svg viewBox="0 0 60 80" width="60" height="80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fOut" cx="50%" cy="70%" r="60%"><stop offset="0%" stop-color="#ff4000"/><stop offset="100%" stop-color="#cc0000"/></radialGradient><radialGradient id="fMid" cx="50%" cy="65%" r="55%"><stop offset="0%" stop-color="#ffaa00"/><stop offset="100%" stop-color="#ff5500"/></radialGradient><radialGradient id="fCore" cx="50%" cy="60%" r="50%"><stop offset="0%" stop-color="#ffffff"/><stop offset="40%" stop-color="#ffee80"/><stop offset="100%" stop-color="#ffaa00"/></radialGradient><filter id="sf5"><feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#ff4000" flood-opacity="0.7"/></filter></defs><path d="M30 72 Q10 62 12 44 Q14 30 18 22 Q16 34 24 36 Q18 26 22 14 Q28 24 26 32 Q32 24 30 14 Q36 24 34 32 Q40 26 38 14 Q44 24 42 36 Q48 34 46 22 Q52 30 48 44 Q50 62 30 72 Z" fill="url(#fOut)" filter="url(#sf5)"/><path d="M30 68 Q16 58 18 44 Q20 34 22 28 Q21 36 26 38 Q22 30 26 20 Q30 28 28 36 Q34 28 32 20 Q36 30 34 36 Q38 34 38 28 Q42 34 42 44 Q44 58 30 68 Z" fill="url(#fMid)"/><path d="M30 62 Q22 54 24 44 Q26 36 28 32 Q29 38 30 36 Q31 38 32 32 Q34 36 36 44 Q38 54 30 62 Z" fill="url(#fCore)"/><ellipse cx="24" cy="44" rx="3.5" ry="3.8" fill="#4a0000" opacity="0.85"/><ellipse cx="36" cy="44" rx="3.5" ry="3.8" fill="#4a0000" opacity="0.85"/><circle cx="24" cy="42.5" r="0.7" fill="white" opacity="0.8"/><circle cx="36" cy="42.5" r="0.7" fill="white" opacity="0.8"/><path d="M26 50 Q30 54 34 50" stroke="#4a0000" stroke-width="1.2" fill="none"/></svg>`},
  {id:"crown",name:"Crown",color:"#ff8c00",rarity:"Epic",svg:`<svg viewBox="0 0 60 80" width="60" height="80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="crH" cx="38%" cy="35%" r="60%"><stop offset="0%" stop-color="#ffe0b0"/><stop offset="100%" stop-color="#d4a060"/></radialGradient><radialGradient id="crR" cx="50%" cy="30%" r="65%"><stop offset="0%" stop-color="#cc2020"/><stop offset="100%" stop-color="#880808"/></radialGradient><radialGradient id="crC" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#ffe060"/><stop offset="100%" stop-color="#cc7000"/></radialGradient><filter id="sf6"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.4"/></filter></defs><path d="M12 40 Q10 62 14 72 L46 72 Q50 62 48 40 Q40 44 30 43 Q20 44 12 40 Z" fill="url(#crR)" filter="url(#sf6)"/><circle cx="22" cy="54" r="2.5" fill="white" opacity="0.5"/><circle cx="30" cy="60" r="2.5" fill="white" opacity="0.5"/><circle cx="38" cy="54" r="2.5" fill="white" opacity="0.5"/><ellipse cx="30" cy="45" rx="4" ry="3" fill="#ffd700" opacity="0.9"/><ellipse cx="30" cy="26" rx="14" ry="13" fill="url(#crH)" filter="url(#sf6)"/><rect x="16" y="12" width="28" height="9" rx="1.5" fill="url(#crC)"/><polygon points="16,12 16,6 20,12" fill="#ffa800"/><polygon points="27,12 30,5 33,12" fill="#ffa800"/><polygon points="44,12 44,6 40,12" fill="#ffa800"/><circle cx="18" cy="8" r="2.8" fill="#ff4444"/><circle cx="30" cy="6.5" r="2.8" fill="#44aaff"/><circle cx="42" cy="8" r="2.8" fill="#44dd44"/><ellipse cx="24" cy="26" rx="4" ry="4.2" fill="#3a2000"/><ellipse cx="36" cy="26" rx="4" ry="4.2" fill="#3a2000"/><circle cx="24" cy="24" r="0.8" fill="white" opacity="0.9"/><circle cx="36" cy="24" r="0.8" fill="white" opacity="0.9"/><path d="M25 32 Q30 36 35 32" stroke="#8a5000" stroke-width="1.2" fill="none"/></svg>`},
  {id:"alien",name:"Alien",color:"#60ff80",rarity:"Epic",svg:`<svg viewBox="0 0 60 80" width="60" height="80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="aH" cx="38%" cy="32%" r="62%"><stop offset="0%" stop-color="#a0ff90"/><stop offset="100%" stop-color="#308040"/></radialGradient><radialGradient id="aB" cx="42%" cy="36%" r="60%"><stop offset="0%" stop-color="#80e870"/><stop offset="100%" stop-color="#408040"/></radialGradient><radialGradient id="aE" cx="35%" cy="30%" r="60%"><stop offset="0%" stop-color="#00ff88"/><stop offset="100%" stop-color="#002010"/></radialGradient><filter id="sf7"><feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#00ff80" flood-opacity="0.5"/></filter></defs><line x1="22" y1="10" x2="16" y2="2" stroke="#60cc60" stroke-width="1.8"/><line x1="38" y1="10" x2="44" y2="2" stroke="#60cc60" stroke-width="1.8"/><circle cx="16" cy="2" r="3" fill="#00ffcc" filter="url(#sf7)"/><circle cx="44" cy="2" r="3" fill="#00ffcc" filter="url(#sf7)"/><ellipse cx="30" cy="56" rx="12" ry="14" fill="url(#aB)" filter="url(#sf7)"/><ellipse cx="30" cy="56" rx="6" ry="7" fill="rgba(0,255,136,0.25)"/><path d="M18 50 Q8 44 10 36" stroke="#50aa50" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M42 50 Q52 44 50 36" stroke="#50aa50" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="10" cy="35" r="4" fill="#60cc60"/><circle cx="50" cy="35" r="4" fill="#60cc60"/><path d="M22 68 Q18 74 20 78" stroke="#50aa50" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M38 68 Q42 74 40 78" stroke="#50aa50" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="78" rx="6" ry="3" fill="#408040"/><ellipse cx="40" cy="78" rx="6" ry="3" fill="#408040"/><ellipse cx="30" cy="22" rx="18" ry="16" fill="url(#aH)" filter="url(#sf7)"/><ellipse cx="22" cy="21" rx="7.5" ry="8.5" fill="#001a00"/><ellipse cx="38" cy="21" rx="7.5" ry="8.5" fill="#001a00"/><ellipse cx="22" cy="21" rx="6" ry="7" fill="url(#aE)" opacity="0.7"/><ellipse cx="38" cy="21" rx="6" ry="7" fill="url(#aE)" opacity="0.7"/><circle cx="20.5" cy="17.5" r="1.5" fill="white" opacity="0.9"/><circle cx="36.5" cy="17.5" r="1.5" fill="white" opacity="0.9"/><path d="M24 29 Q30 32 36 29" stroke="#204020" stroke-width="1.2" fill="none"/></svg>`},
];

const COMP_WEIGHTS={Common:60,Rare:30,Epic:10};

// ── ROLL CHAT ──
const CHAT_TIER_NAMES=["Common","Uncommon","Rare","Epic","Unique","Legendary","Mythic","Exalted","Transcendent"];
const CHAT_TIER_COLS=["#999","#b070ff","#00e5ff","#ffd700","#ff70ff","#ff5050","#ffff40","#ffffff","#ffffff"];

function addChatEntry(name,chance,col,glow,tier){
  const min=S.chatMinChance||1;
  if(chance<min) return;
  const chat=document.getElementById("roll-chat");
  if(!chat) return;
  const t=Math.min(tier,CHAT_TIER_NAMES.length-1);
  const div=document.createElement("div");
  div.className="chat-entry";
  div.style.borderLeftColor="rgb("+col[0]+","+col[1]+","+col[2]+")";
  div.innerHTML=
    "<div style='font-size:9px;color:"+CHAT_TIER_COLS[t]+";letter-spacing:2px;text-transform:uppercase'>"+CHAT_TIER_NAMES[t]+"</div>"+
    "<div style='color:rgb("+glow[0]+","+glow[1]+","+glow[2]+");font-size:14px;font-weight:bold;text-shadow:0 0 8px rgb("+col[0]+","+col[1]+","+col[2]+")'>"+name+"</div>"+
    "<div style='color:#555;font-size:10px'>1 in "+chance.toLocaleString()+"</div>";
  chat.insertBefore(div,chat.firstChild||null);
  setTimeout(function(){div.style.opacity="0";setTimeout(function(){if(div.parentNode)div.parentNode.removeChild(div);},700);},7000);
  while(chat.childElementCount>20) chat.removeChild(chat.lastChild);
}

// ── OVERLAY HELPERS ──
function openOverlay(title){
  const o=document.getElementById("overlay");
  document.getElementById("overlay-title").textContent=title;
  document.getElementById("tab-bar").innerHTML="";
  const c=document.getElementById("overlay-content");
  c.className="grid";c.style.cssText="";c.innerHTML="";
  o.classList.add("open");
  return c;
}

function renderTabBar(tabs,onSwitch){
  const bar=document.getElementById("tab-bar");bar.innerHTML="";
  tabs.forEach((t,i)=>{
    const b=document.createElement("button");b.className="tab-btn"+(i===0?" active":"");
    b.textContent=t;
    b.onclick=()=>{bar.querySelectorAll(".tab-btn").forEach(x=>x.classList.remove("active"));b.classList.add("active");onSwitch(i);};
    bar.appendChild(b);
  });
}

// ── QUESTS ──
function openQuests() {
  const c = openOverlay("DAILY QUESTS");
  c.style.display = "flex"; c.style.flexDirection = "column"; c.style.gap = "10px";
  S.quests.forEach(q => {
    const card = document.createElement("div"); card.className = "card";
    const progress = Math.min(100, (q.current / q.target) * 100);
    card.innerHTML = `
      <div class="card-name" style="color:${q.done ? '#60e880' : '#fff'}">${q.desc}</div>
      <div style="background:rgba(255,255,255,0.1); height:6px; border-radius:3px; margin:8px 0; overflow:hidden;">
        <div style="background:#60e880; width:${progress}%; height:100%;"></div>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:10px; color:#888;">
        <span>${q.current.toLocaleString()} / ${q.target.toLocaleString()}</span>
        <span style="color:#ffd700">Reward: ${q.reward} 🪙</span>
      </div>
    `;
    c.appendChild(card);
  });
}

// ── LEADERBOARD ──
async function openLeaderboard() {
  const c = openOverlay("GLOBAL RANKING");
  c.style.display = "flex"; c.style.flexDirection = "column"; c.style.gap = "8px";
  c.innerHTML = "<div class='empty-msg'>Loading Top Players...</div>";
  const players = await getTopPlayers();
  c.innerHTML = "";
  if (!players || players.length === 0) {
    c.innerHTML = "<div class='empty-msg'>No records found.<br>Sign in to compete!</div>"; return;
  }
  players.forEach((p, i) => {
    const row = document.createElement("div"); row.className = "card";
    row.style.display = "flex"; row.style.justifyContent = "space-between"; row.style.alignItems = "center";
    row.style.borderColor = i === 0 ? "#ffd700" : "rgba(255,255,255,0.1)";
    row.innerHTML = `
      <div><span style="color:#ffd700; margin-right:10px;">#${i + 1}</span><span style="font-weight:bold">${p.email.split('@')[0]}</span></div>
      <div style="text-align:right"><div style="color:#60aaff; font-size:12px;">${p.aura_name}</div><div style="color:#555; font-size:9px;">1 in ${p.max_chance.toLocaleString()}</div></div>
    `;
    c.appendChild(row);
  });
}

// ── SHOP ──
let shopTab=0;
function openShop2(){
  renderTabBar(["⚔️ Gears","🧪 Potions","✨ Auras"],t=>{shopTab=t;renderCraftItems();});
  shopTab=0;renderCraftItems();
  document.getElementById("overlay-title").textContent="CRAFTING";
  document.getElementById("overlay").classList.add("open");
}
function renderCraftItems(){
  const c=document.getElementById("overlay-content"); c.innerHTML="";
  const recipes=shopTab===0?GEAR_RECIPES:shopTab===1?POTION_RECIPES:AURA_RECIPES;
  recipes.forEach(rec=>{
    const name=rec.gear||rec.name||rec.aura; const can=canCraft(rec);
    const card=document.createElement("div"); card.className="card";
    card.innerHTML=`<div class='card-name' style='color:${can?"#60e880":"#aaa"}'>${name}</div><div class='card-sub'>${rec.desc||""}</div><button style='margin-top:8px;width:100%;padding:6px;background:${can?"rgba(60,200,100,0.2)":"rgba(255,255,255,0.05)"};border:1px solid ${can?"#60e880":"#333"};color:${can?"#60e880":"#555"};border-radius:6px;cursor:pointer;'>CRAFT</button>`;
    card.querySelector("button").onclick=()=>{
      if(!can)return toast("❌ Missing ingredients!");
      consumeIngredients(rec); S.owned_items[name]=(S.owned_items[name]||0)+1; toast("✅ Crafted "+name); updateHUD(); save(); renderCraftItems();
    };
    c.appendChild(card);
  });
}

// ── INVENTORY ──
let invTab=0;
function openInventory2(){
  renderTabBar(["⚔️ Gears","🎒 Items","🔮 Talisman"],t=>{invTab=t;renderInventoryTab();});
  invTab=0;renderInventoryTab();
  document.getElementById("overlay-title").textContent="INVENTORY";
  document.getElementById("overlay").classList.add("open");
}
function renderInventoryTab(){
  const c=document.getElementById("overlay-content"); c.innerHTML="";
  if(invTab===1){
    Object.entries(S.owned_items).forEach(([name,qty])=>{
      if(qty<=0)return;
      const card=document.createElement("div"); card.className="card";
      card.innerHTML=`<div class='card-name'>${name}</div><div class='card-sub'>Owned: ${qty}</div>`;
      c.appendChild(card);
    });
  }
}

// ── COLLECTION ──
function openCollection(){
  const c = openOverlay("COLLECTION");
  Object.entries(S.collection).forEach(([name,data])=>{
    const aura = AURAS.find(a=>a[0]===name); if(!aura)return;
    const card = document.createElement("div"); card.className="card";
    card.style.borderColor = "rgb("+aura[2][0]+","+aura[2][1]+","+aura[2][2]+")";
    card.innerHTML = `<div class='card-name' style='color:rgb(${aura[3][0]},${aura[3][1]},${aura[3][2]})'>${name}</div><div class='card-sub'>Found: ${data.count}</div>`;
    c.appendChild(card);
  });
}

// ── SETTINGS ──
function openSettings(){
  const c = openOverlay("SETTINGS");
  c.style.display="flex"; c.style.flexDirection="column"; c.style.gap="15px";
  c.innerHTML = `
    <div class='card'>
      <div class='card-name'>Auto-Roll Speed</div>
      <input type='range' min='100' max='2000' value='${S.rollInterval}' onchange='S.rollInterval=this.value;save()'>
    </div>
    <div class='card'>
      <div class='card-name'>Cloud Sync</div>
      <div id='auth-status'></div>
    </div>
  `;
  updateAuthUI();
}

// ── COMPANIONS & EVENTS ──
function openEvents(){
  const c = openOverlay("EVENTS");
  renderTabBar(["🐾 Companions","🎟️ Tickets"], t=>{ if(t===0)renderCosmeticRoulette(); });
  renderCosmeticRoulette();
}

function renderCosmeticRoulette(){
  const c=document.getElementById("overlay-content"); c.className=""; c.innerHTML=`<div id='roulette-area' style='height:120px;background:#000;margin:10px 0;position:relative;overflow:hidden;'></div><button onclick='spinCosmetic()' style='width:100%;padding:15px;background:#ffd700;color:#000;border:none;border-radius:10px;font-weight:bold;cursor:pointer;'>SPIN (100 🪙)</button>`;
}

function spinCosmetic(){
  if(S.coins<100) return toast("❌ Not enough coins!");
  S.coins-=100; updateHUD();
  const picked = weightedRoulettePick(COMPANIONS, c=>COMP_WEIGHTS[c.rarity]);
  animateRoulette("roulette-area", COMPANIONS, c=>c.svg, ()=>picked, true);
  document.getElementById("roulette-area").addEventListener("landed", ()=>{
    if(!S.companions.includes(picked.id)) S.companions.push(picked.id);
    S.equipped_companion = picked.id; updateCompanion(); save();
    toast("🐾 You got "+picked.name+"!");
  }, {once:true});
}

function weightedRoulettePick(items,weightFn){
  const total=items.reduce((s,x)=>s+weightFn(x),0); let r=rnd()*total;
  for(const x of items){r-=weightFn(x);if(r<=0)return x;} return items[items.length-1];
}

function animateRoulette(id, items, displayFn, onLand, isSVG){
  const container=document.getElementById(id); container.innerHTML="";
  const strip=document.createElement("div"); strip.style.cssText="display:flex;transition:transform 3s cubic-bezier(0.1, 0, 0.1, 1);";
  const picked = onLand();
  for(let i=0;i<40;i++){
    const item = i===35?picked:items[Math.floor(rnd()*items.length)];
    const cell = document.createElement("div"); cell.style.cssText="width:80px;height:120px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-right:1px solid #222;";
    if(isSVG) cell.innerHTML=displayFn(item); else cell.textContent=displayFn(item);
    strip.appendChild(cell);
  }
  container.appendChild(strip);
  setTimeout(()=>{
    strip.style.transform="translateX(-"+(35*80 - container.offsetWidth/2 + 40)+"px)";
    setTimeout(()=>container.dispatchEvent(new CustomEvent("landed")), 3100);
  },50);
}

// ── UTILS ──
function canCraft(rec){
  return rec.ingredients.every(ing => {
    const have = (S.owned_auras[ing.name]||0) + (S.owned_items[ing.name]||0);
    return have >= ing.qty;
  });
}
function consumeIngredients(rec){
  rec.ingredients.forEach(ing => {
    if(S.owned_auras[ing.name]) S.owned_auras[ing.name]-=ing.qty;
    else if(S.owned_items[ing.name]) S.owned_items[ing.name]-=ing.qty;
  });
}
function updateBuffTray(){
  const t=document.getElementById("buff-tray"); if(!t)return; t.innerHTML="";
  S.active_potions.forEach(p=>{
    const d=document.createElement("div"); d.className="buff-icon";
    d.innerHTML=`<span>🧪</span><div><b>${p.name}</b><br>${Math.ceil(p.timer/1000)}s</div>`;
    t.appendChild(d);
  });
}

function updateCompanion(){
  const el = document.getElementById("companion-display"); if(!el)return;
  if(S.equipped_companion){
    const c = COMPANIONS.find(x=>x.id===S.equipped_companion);
    el.innerHTML = c?c.svg:""; el.style.opacity="1";
  } else el.style.opacity="0";
}