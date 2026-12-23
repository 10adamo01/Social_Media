// Logowanie w programie: sesja zostaje w programie, a Discord otwiera się we własnym oknie (powloka.zaloguj).
(()=>{const o=window.supabase?.createClient;if(!o)return;let k=null;window.supabase.createClient=(u,a,opt={})=>{if(k)return k;
 k=o(u,a,{...opt,auth:{...(opt.auth||{}),flowType:'pkce',storageKey:'zawlox-pets-konto',detectSessionInUrl:false,persistSession:true,autoRefreshToken:true}});
 const zal=k.auth.signInWithOAuth.bind(k.auth),P=window.powloka||window.parent?.powloka;k.auth.signInWithOAuth=async q=>{const {data,error}=await zal({provider:q?.provider||'discord',options:{...(q?.options||{}),redirectTo:'https://zawlox.pl/zawlox-pets.html',skipBrowserRedirect:true}});if(error||!P)return{data,error};const w=await P.zaloguj(data.url);if(!w?.kod)return{data:null,error:Error(w?.blad||'anulowano')};const r=await k.auth.exchangeCodeForSession(w.kod);if(!r.error)location.reload();return r};
 return k}})();
