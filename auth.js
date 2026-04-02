const SUPABASE_URL="https://nuesftiqwqrlofiexhmz.supabase.co";
const SUPABASE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im51ZXNmdGlxd3FybG9maWV4aG16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM5MTIxNjIsImV4cCI6MjA4OTQ4ODE2Mn0.Of6JQNGHtVqZAmYQEowT_u9OTBi25o-jAOo8yeE85bs";
let sbClient=null,sbUser=null,sbLoadedOnce=false,_sbJustSignedIn=false;

function initSupabase(){
  try{
    const sb=window.supabase||window.Supabase;
    if(!sb){ setTimeout(initSupabase,1000); return; }
    sbClient=sb.createClient(SUPABASE_URL,SUPABASE_KEY);
    sbClient.auth.onAuthStateChange((event,session)=>{
      sbUser=session?.user||null;
      updateAuthUI();
      if(event==="SIGNED_IN"&&!sbLoadedOnce&&_sbJustSignedIn){
        _sbJustSignedIn=false; sbLoadedOnce=true;
        loadCloudSave(); toast("☁️ Signed in as "+sbUser.email);
      }
      if(event==="SIGNED_OUT"){sbLoadedOnce=false;_sbJustSignedIn=false;toast("👋 Signed out");}
    });
    sbClient.auth.getSession().then(({data:{session}})=>{
      sbUser=session?.user||null; updateAuthUI();
      if(sbUser&&!sbLoadedOnce){ sbLoadedOnce=true; loadCloudSave(); }
    });
  }catch(e){ console.error(e); }
}

async function authSignUp(email,password){
  const {error}=await sbClient.auth.signUp({email,password});
  if(error) toast("❌ "+error.message); else toast("✅ Account created! Check email.");
}

async function authSignIn(email,password){
  _sbJustSignedIn=true;
  const {error}=await sbClient.auth.signInWithPassword({email,password});
  if(error){_sbJustSignedIn=false;toast("❌ "+error.message);}
  else{document.getElementById("overlay").classList.remove("open");}
}

function _doSignIn(){const e=document.getElementById("auth-email"),p=document.getElementById("auth-pass");if(e&&p)authSignIn(e.value,p.value);}
function _doSignUp(){const e=document.getElementById("auth-email"),p=document.getElementById("auth-pass");if(e&&p)authSignUp(e.value,p.value);}

async function saveCloudSave(silent=false){
  if(!sbClient||!sbUser) return;
  const d=JSON.stringify(S);
  await sbClient.from("saves").upsert({user_id:sbUser.id,save_data:d,updated_at:new Date().toISOString()},{onConflict:"user_id"});
  if(!silent) toast("☁️ Progress saved!");
}

async function loadCloudSave(){
  if(!sbClient||!sbUser) return;
  const {data}=await sbClient.from("saves").select("save_data").eq("user_id",sbUser.id).single();
  if(data){ Object.assign(S, JSON.parse(data.save_data)); updateHUD(); updateAuraDisplay(); toast("☁️ Loaded!"); }
}

async function updateLeaderboard(auraName, chance) {
  if (!sbClient || !sbUser || chance <= (S.max_chance_seen||0)) return;
  S.max_chance_seen = chance;
  await sbClient.from("leaderboard").upsert({
    user_id: sbUser.id, email: sbUser.email, aura_name: auraName, max_chance: chance, updated_at: new Date().toISOString()
  }, { onConflict: "user_id" });
}

async function getTopPlayers() {
  if (!sbClient) return [];
  const { data } = await sbClient.from("leaderboard").select("*").order("max_chance", { ascending: false }).limit(20);
  return data || [];
}

function updateAuthUI(){
  const el=document.getElementById("auth-status"); if(!el) return;
  if(sbUser){
    el.innerHTML=`<div style='color:#60e880;font-size:11px;'>✅ ${sbUser.email}</div>
    <div style='display:flex;gap:5px;margin-top:5px'>
      <button onclick='saveCloudSave()' class='btn' style='padding:5px'>Save</button>
      <button onclick='sbClient.auth.signOut()' class='btn' style='padding:5px;background:#522'>Exit</button>
    </div>`;
  }else{
    el.innerHTML=`<input id='auth-email' placeholder='Email' style='width:100%;margin-bottom:5px'/><input id='auth-pass' type='password' placeholder='Pass' style='width:100%'/>
    <button onclick='_doSignIn()' class='btn' style='margin-top:5px'>Sign In</button>`;
  }
}