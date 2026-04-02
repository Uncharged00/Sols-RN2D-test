function calcLuck(){
  let l = 100;
  if(S.equipped_R){ const g=GEARS.find(x=>x.name===S.equipped_R); if(g) l+=g.luck_add; }
  S.active_potions.forEach(p=> l+=p.luck_add);
  return l;
}

function doRoll(){
  const luck = calcLuck();
  const biome = BIOMES[S.biomeIdx];
  S.rolls++; S.bonusRollCtr++;

  // PROGRESS MISSIONS
  S.quests.forEach(q => {
    if(q.done) return;
    if(q.id === 1) q.current++;
    if(q.id === 3 && picked_chance >= 1000) q.current++;
  });

  const elig = AURAS.filter(a=> !a[4]||a[4]===biome.name);
  const weights = elig.map(a=> (luck/100)/a[1]);
  const total = weights.reduce((s,w)=>s+w,0);
  let r = rnd()*total, picked = elig[0];
  for(let i=0;i<elig.length;i++){ r-=weights[i]; if(r<=0){picked=elig[i]; break;} }

  const [name, chance, col, glow] = picked;
  const tier = auraTier(chance);

  if(chance >= 16) S.quests.find(q=>q.id===2).current = 1; // Mission 2

  S.coins += Math.floor(Math.log10(chance)*5)+5;
  S.owned_auras[name] = (S.owned_auras[name]||0)+1;
  if(!S.collection[name]) S.collection[name]={count:0};
  S.collection[name].count++;

  S.lastAura = {name, chance, col, glow, tier};
  updateHUD(); updateAuraDisplay(); updateLeaderboard(name, chance); save();
}

function updateBiomeBar(){
  const b = BIOMES[S.biomeIdx];
  const el = document.getElementById("biome-bar");
  el.textContent = `${b.emoji} ${b.name}`;
}

// Game Loop
setInterval(()=>{
  if(S.rollCooldown > 0) S.rollCooldown -= 100;
  if(S.autoRoll && S.rollCooldown <= 0) { doRoll(); S.rollCooldown = S.rollInterval; }
}, 100);

// Init
load(); updateHUD(); updateBiomeBar(); initSupabase();