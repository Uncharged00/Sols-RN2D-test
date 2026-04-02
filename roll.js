// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// roll.js — Main roll logic and game loop
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function doRoll(){
  const luck=calcLuck();
  const biome=BIOMES[S.biomeIdx];
  S.rolls++;
  S.bonusRollCtr++;

  // --- QUEST PROGRESS: ROLLS ---
  S.quests.forEach(q => {
    if(!q.done && (q.id === 1 || q.id === 3)) {
      q.current++;
      if(q.current >= q.target) {
        q.done = true; S.coins += q.reward;
        toast(`✅ Quest Done: ${q.desc}! +${q.reward}🪙`);
      }
    }
  });

  let bonusMult=2;
  const isBonus=(S.bonusRollCtr%10===0);
  const effLuck=luck*(isBonus?bonusMult:1);

  const biomeMult=BIOMES[S.biomeIdx].mult;
  const elig=AURAS.filter(a=>!a[4]||a[4]===biome.name);
  const weights=elig.map(a=>{
    const base=(effLuck/100)/a[1];
    let w=(a[4]&&a[4]===biome.name)?base*biomeMult:base;
    if(a[0]==="Solar"&&S.isDay) w*=10;
    if(a[0]==="Lunar"&&!S.isDay) w*=10;
    return w;
  });

  const total=weights.reduce((s,w)=>s+w,0);
  let r=rnd()*total,picked=elig[0];
  for(let i=0;i<elig.length;i++){r-=weights[i];if(r<=0){picked=elig[i];break;}}

  const [name,chance,col,glow]=picked;
  const tier=auraTier(chance);
  
  // Moedas baseadas na raridade
  S.coins += Math.round(Math.max(10, Math.log10(chance) * 5));

  // --- QUEST PROGRESS: RARE FIND ---
  S.quests.forEach(q => {
    if(!q.done && q.id === 2 && chance >= 16) {
      q.current++;
      if(q.current >= q.target) {
        q.done = true; S.coins += q.reward;
        toast(`✅ Quest Done: ${q.desc}! +${q.reward}🪙`);
      }
    }
  });

  // --- LEADERBOARD UPDATE ---
  if(chance > 1000) updateLeaderboard(name, chance);

  // Registro de coleção
  if(!S.collection[name]) S.collection[name]={count:0,unlocked:true};
  S.collection[name].count++;

  // Auto-delete
  if(S.autoDelete.includes(name)){ updateHUD(); save(); return; }

  S.owned_auras[name]=(S.owned_auras[name]||0)+1;
  S.lastAura={name,chance,col,glow,tier,isBonus};

  if(S.autoEquip===name) S.equipped_aura=name;

  spawnParticles(col,glow,tier);
  
  if(tier>=4) playCutscene(picked,tier);
  else if(chance>=10000) playStarCutscene(picked,tier);
  else updateAuraDisplay();

  updateHUD();save();
}

// Game loop e outras funções originais do roll.js seguem o mesmo padrão...