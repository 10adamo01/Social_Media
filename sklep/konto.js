
        const $ = (id) => document.getElementById(id);
        const P = window.ZawloxPunkty, W = window.ZawloxWyglad;
        const cfg = window.ZAWLOX_CONFIG || {};
        const nf = new Intl.NumberFormat('pl-PL');
        const sb = (cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase)
            ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey) : null;

        let toastTimer;
        function toast(msg, isError) {
            const t = $('toast'); t.textContent = msg; t.classList.toggle('error', !!isError); t.classList.add('show');
            clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
        }
        function gate(title, text, el) {
            $('shop').hidden = true; $('gate').hidden = false;
            $('gate-title').textContent = title; $('gate-text').textContent = text || '';
            const a = $('gate-actions'); a.innerHTML = ''; if (el) a.appendChild(el);
        }
        function displayName(u) { const m = (u && u.user_metadata) || {}; return (m.custom_claims && m.custom_claims.global_name) || m.full_name || m.name || 'Gracz'; }
        function initial(n) { const m = String(n || '').match(/[\p{L}\p{N}]/u); return m ? m[0].toUpperCase() : '?'; }
        function avatar(url, name, cls) {
            if (url) { const i = document.createElement('img'); i.className = cls; i.src = url; i.alt = ''; i.referrerPolicy = 'no-referrer'; return i; }
            const d = document.createElement('span'); d.className = cls + ' avatar-fallback'; d.textContent = initial(name); return d;
        }

        let user = null, me = null, items = [], kind = 'frame';
        const armed = new Map();

        function renderWallet() {
            const name = displayName(user), av = (user.user_metadata || {}).avatar_url;
            const box = $('me-av'); box.innerHTML = '';
            box.appendChild(W.frame(avatar(av, name, 'me-av'), me.frame));
            const n = $('me-name'); n.textContent = name; W.color(n, me.name_color);
            const tb = $('me-title'); tb.innerHTML = ''; const tt = W.title(me.title); if (tt) tb.appendChild(tt);
            W.banner(document.querySelector('.wallet > .hud-in'), me.banner);
            const lv = P.level(me.points).level, rank = P.rankOf(lv);
            $('me-sub').innerHTML = me.role === 'owner'
                ? '<b>★ Twórca</b> · <a href="ustawienia.html#doladuj" style="color:inherit">Dodaj sobie AP lub ZC →</a>'
                : `Ranga <b></b> · zdobyte łącznie <b>${nf.format(me.points)} AP</b>`;
            if (me.role !== 'owner') $('me-sub').querySelector('b').textContent = rank.icon + ' ' + rank.name;
            $('bal').textContent = nf.format(me.balance);
            
            $('bal-hint').textContent = 'Z Coins · sklep i skrzynki';
        }

        function renderItems() {
            document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.kind === kind)));
            const box = $('items'); box.innerHTML = '';
            const name = displayName(user), av = (user.user_metadata || {}).avatar_url;
            
            const lv = P.level(me.points).level;
            const owned = new Set(me.owned || []);
            const equipped = me[SLOT[kind]];

            for (const it of items.filter(i => i.kind === kind)) {
                if(inventory&&!owned.has(it.id))continue;
                if(/-(kuznia|glebiny)-/.test(it.id)&&!owned.has(it.id))continue;
                if(inventory&&$('dupes').checked&&!(me.copies?.[it.id]>1))continue;
                if(it.id.includes('-pass-')&&!owned.has(it.id))continue;
                const has = owned.has(it.id), on = equipped === it.id;
                const ach = it.buyable === false;                       // tylko za osiągnięcie
                const locked = !has && !ach && lv < it.min_level;
                const price = it.price;
                const card = document.createElement('div');
                card.className = 'item' + (on ? ' is-on' : '') + (locked ? ' is-locked' : '');

                const prev = document.createElement('div'); prev.className = 'prev';
                if (kind === 'frame') prev.appendChild(W.frame(avatar(av, name, 'av'), it.id));
                else if (kind === 'name') { const n = document.createElement('span'); n.className = 'nm'; n.textContent = name; W.color(n, it.id); prev.appendChild(n); }
                else if (kind === 'title') {
                    const w = document.createElement('div'); w.className = 'nm-wrap';
                    const n = document.createElement('span'); n.className = 'nm'; n.textContent = name; W.color(n, me.name_color);
                    w.append(n, W.title(it.id)); prev.appendChild(w);
                } else {
                    prev.classList.add('is-banner');
                    const c = document.createElement('div'); c.className = 'mini-card';
                    const n = document.createElement('span'); n.className = 'nm'; n.textContent = name; W.color(n, me.name_color);
                    c.append(W.frame(avatar(av, name, 'av'), me.frame), n);
                    W.banner(c, it.id); prev.appendChild(c);
                }

                const title = document.createElement('div'); title.className = 'item-name'; title.textContent = it.name;
                const desc = document.createElement('div'); desc.className = 'item-desc'; desc.textContent = it.description || '';
                const foot = document.createElement('div'); foot.className = 'item-foot';

                if (has) {
                    const tag = document.createElement('span'); tag.className = 'tag ok'; tag.textContent = on ? '✓ Założone' : '✓ Kupione';
                    const b = document.createElement('button'); b.type = 'button';
                    b.className = 'btn ' + (on ? 'btn-ghost' : 'btn-primary');
                    b.textContent = on ? 'Zdejmij' : 'Załóż';
                    b.addEventListener('click', () => equip(on ? null : it.id));
                    tag.textContent=(on?'✓ Założone':'W kolekcji')+' · ×'+(me.copies?.[it.id]||1);
                    foot.append(tag, b);
                    const sell=sellButton(it);if(sell)foot.append(sell);
                    if(sell && window.Nova?.byId.has(it.id)){
                        const link=document.createElement('a');
                        link.className='btn btn-ghost';link.href='rynek.html?item='+encodeURIComponent(it.id)+'#wystaw';
                        link.textContent='Wystaw na rynku';foot.append(link);
                    }
                } else if (ach) {
                    const tag = document.createElement('span'); tag.className = 'tag ach';
                    tag.textContent = '🏅 ' + (it.how || 'Tylko za osiągnięcie');
                    foot.appendChild(tag);
                } else {
                    const pr = document.createElement('span'); pr.className = 'price';
                    pr.innerHTML = `${nf.format(price)} <small>ZC</small>`;
                    foot.appendChild(pr);
                    if (locked) {
                        const r = P.rankOf(it.min_level);
                        const tag = document.createElement('span'); tag.className = 'tag';
                        tag.textContent = `🔒 od ${r.icon} ${r.name}`;
                        foot.appendChild(tag);
                    } else {
                        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-primary';
                        const missing = price - me.balance;
                        if (missing > 0) { b.disabled = true; b.textContent = `Brakuje ${nf.format(missing)} ZC`; }
                        else {
                            b.textContent = 'Kup';
                            b.addEventListener('click', () => {
                                if (armed.get(it.id)) { armed.delete(it.id); buy(it, b); return; }
                                armed.set(it.id, true); b.textContent = 'Na pewno?';
                                setTimeout(() => { if (armed.get(it.id)) { armed.delete(it.id); b.textContent = 'Kup'; } }, 3000);
                            });
                        }
                        foot.appendChild(b);
                    }
                }
                const novaItem=window.Nova?.byId.get(it.id);
                if(novaItem){
                    const badge=document.createElement('span');
                    badge.className='nv-grade';badge.style.background='#121526';
                    badge.style.setProperty('--ink',Nova.inks[novaItem.g]);badge.textContent=Nova.grades[novaItem.g];
                    card.append(prev,badge,title,desc,foot);
                } else card.append(prev,title,desc,foot);
                box.appendChild(card);
            }
            if (!inventory&&!box.children.length) box.innerHTML = '<p class="note-small">Brak przedmiotów w tej kategorii.</p>';
            if(inventory){
              $('count').textContent=owned.size+' różnych przedmiotów · '+Object.values(me.copies||{}).reduce((a,b)=>a+Number(b),0)+' szt.';
              if(!box.children.length)box.textContent=$('dupes').checked?'Brak powtórek w tej kategorii.':'Nie masz jeszcze przedmiotów w tej kategorii.';
            }
            $('kind-note').hidden = inventory || kind !== 'title';
        }

        const SLOT = { frame: 'frame', name: 'name_color', title: 'title', banner: 'banner' };
        const ERR = { not_for_sale: 'Ten tytuł zdobywa się tylko za osiągnięcie', funds: 'Masz za mało Z Coins', level: 'Masz za niską rangę na ten przedmiot', owned: 'Już to masz', no_item: 'Tego przedmiotu nie ma w sklepiku' };
        function errText(e) { const k = Object.keys(ERR).find(k => (e.message || '').includes(k)); return k ? ERR[k] : 'Coś poszło nie tak – spróbuj ponownie'; }

        let selling=false;
        function sellButton(it) {
            const count=me?.copies?.[it.id], price=me?.resale?.[it.id];
            if(!count || !Number.isInteger(price)) return null;
            const b=document.createElement('button');
            b.type='button'; b.className='btn btn-ghost sale-btn';
            b.textContent='Sprzedaj · +'+nf.format(price)+' ZC';
            const uid=me.uid;
            b.onclick=()=>{
                if(selling||me?.uid!==uid)return;
                const last=count===1, worn=me[SLOT[it.kind]]===it.id;
                const info=last?'To ostatnia sztuka. '+(worn?'Zostanie zdjęta z profilu. ':'')+(it.id.includes('-pass-')?'Nagrody sezonowej nie odbierzesz drugi raz.':/-(kuznia|glebiny)-/.test(it.id)?'Ten przedmiot możesz ponownie wylosować w skrzynce.':it.buyable===false?'Aby ją odzyskać, musisz ponownie zdobyć tytuł.':''):'Po sprzedaży zostanie '+(count-1)+' szt.';
                if(!confirm('Sprzedać 1 × „'+it.name+'” za '+nf.format(price)+' ZC?\n\n'+info))return;
                selling=true;b.disabled=true;
                const request=crypto.randomUUID();
                (async()=>{
                    try{
                        const args={p_item:it.id,p_request:request,p_expected:count,p_price:price};
                        let res=await sb.rpc('sell_cosmetic',args);
                        if(res.error&&!res.error.code&&me?.uid===uid)res=await sb.rpc('sell_cosmetic',args);
                        if(res.error)throw res.error;
                        toast('Sprzedano „'+it.name+'” · +'+res.data.credit+' ZC');
                        document.dispatchEvent(new Event('zawlox-points-changed'));
                    }catch(err){
                        toast(err.message==='reserved'?'Wycofaj ofertę z rynku, aby sprzedać tę kopię.':'Sprawdź stan kolekcji i saldo przed kolejną sprzedażą.',true);
                    }finally{
                        document.querySelectorAll('#nova .nv-result').forEach(node=>{if(node.dataset.prize===it.id)node.replaceChildren()});
                        try{ if(user?.id===uid) await reload(); } finally{selling=false;b.disabled=false}
                    }
                })();
            };
            return b;
        }

        async function buy(it, btn) {
            btn.disabled = true;
            const { data, error } = await sb.rpc('buy_item', { p_item: it.id });
            if (error) { toast(errText(error), true); btn.disabled = false; return; }
            toast(`Kupione: ${it.name}${data && data.paid ? ` (−${nf.format(data.paid)} ZC)` : ''}`);
            await reload();
        }
        async function equip(id) {
            const { error } = await sb.rpc('equip_item', { p_kind: kind, p_item: id });
            if (error) { toast(errText(error), true); return; }
            toast(id ? 'Założone' : 'Zdjęte');
            await reload();
        }

        const inventory=location.pathname.endsWith("/ekwipunek.html");
        window.buyPetGear=async(choice,token)=>{if(!user)throw {message:'login',code:1};const r=await sb.rpc('pet_quest',{op:'buy',choice,token});if(!r.error)await reload();return r};
        const updateNova=inventory?null:window.Nova?.shop({
            sell:sellButton, uid:()=>user?.id||'', me:()=>me, items:()=>items, name:()=>user?displayName(user):'Zawlox',
            buy:(p_request,p_box)=>p_box==='nova'?sb.rpc('open_nova',{p_request}):sb.rpc('open_relic',{p_request,p_box}),
            equip:x=>{kind=x.kind;return equip(x.id)},reload
        });
        $('dupes')?.addEventListener('change',renderItems);
        async function reload() {
            const account=user?.id;
            const [prof, list, pets] = await Promise.all([
                sb.rpc('my_profile'),
                sb.from('shop_items').select('id, kind, name, description, price, min_level, sort, buyable, how').eq('active', true).order('sort'),
                sb.rpc('pet_home', { action: 'read' }).then(r => r, () => ({}))   // poziom pupila odblokowuje skrzynki wyposażenia
            ]);
            if(!account||user?.id!==account)return;
            if (prof.error || prof.data?.uid!==account || list.error) { gate('Sklepik jeszcze nie działa', 'Właściciel strony musi najpierw włączyć sklepik w bazie.'); return; }
            me = prof.data;
            me.petLevel = !pets.data ? null : Math.max(0, ...Object.values(pets.data.pets || {}).map(p => Math.min(100, Math.max(1, Math.floor((Math.sqrt(3025 + 20 * (p.xp || 0)) - 45) / 10)))));
            me.points = Number(me.points) || 0; me.balance = Number(me.balance) || 0;
            items = list.data || [];
            $('gate').hidden = true; $('shop').hidden = false;
            renderWallet(); renderItems(); updateNova?.(); document.dispatchEvent(new CustomEvent('zawlox-profile',{detail:me}));
        }

        document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => { kind = b.dataset.kind; renderItems(); }));

        let startedFor;
        async function start(session) {
            const key = session ? session.user.id : 'anon';
            if (key === startedFor) return; startedFor = key;
            user = session ? session.user : null; me=null; items=[];$('shop').hidden=true;$('items').replaceChildren(); updateNova?.();
            if (!user) {
                const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-discord';
                b.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-discord"/></svg> Zaloguj przez Discord';
                b.addEventListener('click', () => sb.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo: location.origin + location.pathname } }));
                gate('Zaloguj się', inventory?'Zaloguj się przez Discord, aby zobaczyć swoje przedmioty.':'Sklepik jest dla zalogowanych widzów – Z Coins zbierasz na swoim koncie Discord.', b);
                return;
            }
            await reload();
        }

        if (!sb) gate('Nie udało się połączyć', 'Coś poszło nie tak przy ładowaniu. Sprawdź internet i spróbuj ponownie.', (() => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-primary'; b.textContent = 'Spróbuj ponownie'; b.onclick = () => location.reload(); return b; })());
        else {
            sb.auth.getSession().then(({ data }) => start(data.session));
            sb.auth.onAuthStateChange((_e, session) => { setTimeout(() => start(session), 0); });   // setTimeout: wywołania bazy w tym miejscu blokują logowanie
        }
    