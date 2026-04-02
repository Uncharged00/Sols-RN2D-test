// --- COMPANIONS & EVENTS ---
function openEvents(){
  const c = openOverlay("EVENTS");
  renderTabBar(["🐾 Companions","🎰 Tickets"], t=>{ 
    if(t===0) renderCosmeticRoulette(); 
    else c.innerHTML = "<div class='empty-msg'>Item Roulette coming soon!</div>";
  });
  renderCosmeticRoulette();
}

function openOverlay(title){
  const o=document.getElementById("overlay");
  document.getElementById("overlay-title").textContent=title;
  document.getElementById("tab-bar").innerHTML="";
  const c=document.getElementById("overlay-content");
  c.className="grid"; c.style.cssText=""; c.innerHTML="";
  o.classList.add("open");
  return c;
}

function renderTabBar(tabs,onSwitch){
  const bar=document.getElementById("tab-bar"); bar.innerHTML="";
  tabs.forEach((t,i)=>{
    const b=document.createElement("button"); b.className="tab-btn"+(i===0?" active":"");
    b.textContent=t;
    b.onclick=()=>{bar.querySelectorAll(".tab-btn").forEach(x=>x.classList.remove("active"));b.classList.add("active");onSwitch(i);};
    bar.appendChild(b);
  });
}

function updateHUD(){
  document.getElementById("hud-coins").textContent = S.coins.toLocaleString();
  document.getElementById("hud-rolls").textContent = S.rolls.toLocaleString();
  document.getElementById("hud-luck").textContent = calcLuck() + "%";
}

function updateAuraDisplay(){
  if(!S.lastAura) return;
  const nameEl = document.getElementById("aura-name");
  nameEl.textContent = S.lastAura.name;
  nameEl.style.color = rgb(S.lastAura.glow);
  document.getElementById("aura-tier").textContent = TIER_NAMES[S.lastAura.tier].toUpperCase();
}

function openQuests() {
  const c = openOverlay("DAILY MISSIONS");
  c.style.display="flex"; c.style.flexDirection="column"; c.style.gap="10px";
  S.quests.forEach(q => {
    const card = document.createElement("div"); card.className = "card";
    const progress = Math.min(100, (q.current / q.target) * 100);
    card.innerHTML = `
      <div class="card-name" style="color:${q.done ? '#60e880' : '#fff'}">${q.desc}</div>
      <div style="background:#111; height:6px; border-radius:3px; margin:8px 0; overflow:hidden;"><div style="background:#60e880; width:${progress}%; height:100%;"></div></div>
      <div style="display:flex; justify-content:space-between; font-size:10px;">
        <span>${q.current} / ${q.target}</span><span style="color:#ffd700">${q.reward} 🪙</span>
      </div>`;
    c.appendChild(card);
  });
}

async function openLeaderboard() {
  const c = openOverlay("TOP PLAYERS");
  c.style.display="flex"; c.style.flexDirection="column";
  c.innerHTML = "<div class='empty-msg'>Loading...</div>";
  const players = await getTopPlayers();
  c.innerHTML = "";
  players.forEach((p, i) => {
    const row = document.createElement("div"); row.className = "card";
    row.style.display="flex"; row.style.justifyContent="space-between";
    row.innerHTML = `<div>#${i+1} <b>${p.email.split('@')[0]}</b></div><div style='text-align:right'><div style='color:#60aaff'>${p.aura_name}</div><div style='font-size:9px'>1 in ${p.max_chance.toLocaleString()}</div></div>`;
    c.appendChild(row);
  });
}

function openInventory2(){
  openOverlay("INVENTORY");
  renderTabBar(["🎒 Items","⚔️ Gears"], t=>{
    const c = document.getElementById("overlay-content"); c.innerHTML="";
    if(t===0){
       Object.entries(S.owned_items).forEach(([n,q])=>{
         if(q>0) c.innerHTML+=`<div class='card'><div class='card-name'>${n}</div><div class='card-sub'>Qty: ${q}</div></div>`;
       });
    } else {
       Object.keys(S.owned_gears).forEach(n=> c.innerHTML+=`<div class='card'><div class='card-name'>${n}</div><div class='card-sub'>Equipped</div></div>`);
    }
  });
}

function openShop2(){
  openOverlay("CRAFTING");
  renderTabBar(["⚔️ Gears","✨ Auras"], t=>{
    const c = document.getElementById("overlay-content"); c.innerHTML="<div class='empty-msg'>Coming soon...</div>";
  });
}

function openCollection(){
  const c = openOverlay("COLLECTION");
  Object.entries(S.collection).forEach(([n,d])=> {
    c.innerHTML+=`<div class='card'><div class='card-name'>${n}</div><div class='card-sub'>Found: ${d.count}</div></div>`;
  });
}

function openSettings(){
  const c = openOverlay("SETTINGS");
  c.style.display="flex"; c.style.flexDirection="column";
  c.innerHTML = `<div class='card'><div class='card-name'>Cloud Backup</div><div id='auth-status'></div></div>`;
  updateAuthUI();
}

function renderCosmeticRoulette(){
  const c=document.getElementById("overlay-content"); c.className=""; 
  c.innerHTML=`<div id='roulette-area' style='height:100px;background:#000;margin-bottom:10px;overflow:hidden'></div><button class='btn' onclick='spinCosmetic()'>SPIN (100 🪙)</button>`;
}