do $$ begin if (select count(*) from pg_proc where pronamespace='public'::regnamespace and (proname,md5(prosrc)) in (('pet_quest','2ca4316a35fe3a06547342712135d49e'),('pet_crypt_v1','c34507edfba97b8dcac5638345001bab'),('pet_collection_v1','af5beaa8345be57c10bbf6792f0d78f4')))<>3 then raise exception 'version mismatch'; end if; end $$;
CREATE OR REPLACE FUNCTION public.pet_quest(op text DEFAULT 'read'::text, choice integer DEFAULT 0, target text DEFAULT ''::text, token uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare special29 boolean:=false;u uuid:=auth.uid();h nova_internal.pet_home;g jsonb;b jsonb;e jsonb;trip jsonb;z jsonb;d text:=(now() at time zone 'Europe/Warsaw')::date::text;
ids text[]:=array['cat','dog','bunny','fox','panda','penguin','mech','paproc','szron','ember','mokka','luna','jade','dragon','ghost','zefir','zorza','onyx','phoenix','wolf','gaj','pyl','storm','gold','kometa','kosmos','sun','void','time','prism','ryszard','avo'];i int:=array_position(ids,target);need int:=case when i<=7 then 10 when i<=13 then 25 when i<=18 then 50 when i<=23 then 100 when i<=27 then 200 else 500 end;
n int;v int;slot int;cost int;roll int;item int;gift int;xp int;hx int;power int;sec int;pid text;res jsonb:='{}';mul numeric:=nova_internal.zp_mult();live int:=case when exists(select 1 from nova_internal.live_bonus where until>now()) then 2 else 1 end;wk jsonb;wkey text:=to_char(now() at time zone 'Europe/Warsaw','IYYY-IW');stats int[]:=array[0,0,0,0,0,0];t bigint:=floor(extract(epoch from now()));nest boolean:=false;typ int;ms jsonb;lvl int;elite boolean:=false;ts numeric:=extract(epoch from clock_timestamp());rnd int;blow numeric;auto numeric;hit boolean;dmg numeric;took numeric:=0;dealt numeric:=0;
tr numeric[];
begin
if u is null or op is null or choice is null then raise exception 'login';end if;
perform pg_advisory_xact_lock(hashtext('pts'||u::text));perform public.pet_home('read');
select * into h from nova_internal.pet_home where viewer=u for update;tr:=nova_internal.pet_trait(h.active);
if not found then if op='read' then return public.pet_home('read');end if;raise exception 'starter';end if;
g:=h.game;b:=coalesce(g->'bag','{}');e:=coalesce(g->'gear','{}');trip:=g->'trip';
if trip is not null and (trip->>'last' is null or ts-(trip->>'last')::numeric>40) then g:=(g-'trip')||jsonb_build_object('rest',t+60);trip:=null;end if;
if g->>'day' is distinct from d then g:=g||jsonb_build_object('day',d,'days',coalesce((g->>'days')::int,0)+1);end if;
z:=coalesce(g->'dz','{}');
if z->>'d' is distinct from d then
 z:=jsonb_build_object('d',d,'xp',0,'n',0,'k',0,'f',0,'v',0,'ok','[]'::jsonb,
   'q',(select jsonb_agg(x) from (select x from generate_series(0,5) x order by md5(u::text||d||x::text) limit 3) s));
end if;
if z->'ch' is null then
 z:=z||jsonb_build_object('co','[]'::jsonb,'ch',(select jsonb_agg(case when r<0.70 then 0 when r<0.92 then 1 when r<0.99 then 2 else 3 end) from (select random() r from generate_series(1,32)) s));
end if;
wk:=coalesce(g->'wk','{}');
if wk->>'w' is distinct from wkey then wk:=jsonb_build_object('w',wkey,'k0',coalesce((g->>'huntCount')::int,0),'c0',coalesce((g->>'chests')::int,0),'ok','[]'::jsonb);end if;
select coalesce(sum(l.xp),0) into hx from nova_internal.pet_hunts l where l.viewer=u and l.day=d::date;
for slot in 0..5 loop
 item:=(e->>slot::text)::int;
 if item is not null then stats[slot+1]:=(array[1,6,13,26,46,76])[1+item/30]+(item%5)*(array[1,1,3,4,7,11])[1+item/30]+coalesce((g->'forge'->>item::text)::int,0)+coalesce((g->'gems'->>item::text)::int,0);end if;
end loop;
select coalesce(max(cnt),0) into n from (select count(*) cnt from jsonb_each_text(e) group by value::int%5) ss;
if n>=3 then for slot in 1..6 loop stats[slot]:=round(stats[slot]*(case when n>=6 then 1.3 when n>=5 then 1.2 else 1.1 end))::int;end loop;end if;
for slot in 1..6 loop
 stats[slot]:=stats[slot]+coalesce((g->'collection24'->h.active->'points'->>(slot-1)::text)::int,0)+coalesce((g->'academy'->h.active->>(slot-1)::text)::int,0);
end loop;
n:=null;
if op in ('forge','salvage') then
 n:=coalesce((b->>choice::text)::int,0);
 if choice not between 0 and 179 or n<1 then raise exception 'missing';end if;
 v:=coalesce((g->'forge'->>choice::text)::int,0);
 gift:=coalesce((g->>'ore')::int,0);
 if op='forge' then
 if target is distinct from v::text then raise exception 'stale';end if;
 if v>=15 then raise exception 'maxed';end if;
 cost:=1+v/2;
 if gift<cost then raise exception 'ore';end if;
 if v>=2 then
 if least(100,1+coalesce((g#>>'{work,xp,6}')::int,0)/100)<(v-4)*3 then raise exception 'skill';end if;
 roll:=coalesce((g#>>'{work,inv,1}')::int,0)-(v-1);if roll<0 then raise exception 'crystals';end if;
 g:=jsonb_set(g,'{work}',g->'work'||jsonb_build_object('rev',coalesce((g#>>'{work,rev}')::bigint,0)+1,'inv',(g#>'{work,inv}')||jsonb_build_object('1',roll)));
 end if;
 g:=g||jsonb_build_object('ore',gift-cost,'forge',coalesce(g->'forge','{}')||jsonb_build_object(choice::text,v+1));
 z:=z||jsonb_build_object('f',coalesce((z->>'f')::int,0)+1);
 else
 if n<2 then raise exception 'last';end if;
 if target is distinct from n::text then raise exception 'stale';end if;
 b:=b||jsonb_build_object(choice::text,n-1);
 g:=g||jsonb_build_object('ore',gift+(array[1,2,4,7,11,16])[1+choice/30]);
 z:=z||jsonb_build_object('v',coalesce((z->>'v')::int,0)+1);
 end if;
elsif op='hunt' then
 if trip is not null or token is null or choice not between 0 and 7 or target is null or target !~ '^([0-9]|[1-5][0-9]|g[0-2]|([0-9]|1[0-5])@[1-5]|e(@[1-5])?)$' then raise exception 'invalid';end if;
 v:=case when position('@' in target)>0 then split_part(target,'@',2)::int else 0 end;
 if v>greatest(1,coalesce((g->'depth'->>choice::text)::int,1)) then raise exception 'locked';end if;
 if exists(select from generate_series(0,choice-1) zz where not (coalesce(g->'boss','{}') ? zz::text)) and not (coalesce(g->'boss','{}') ? choice::text) then raise exception 'locked';end if;
 pid:=choice||':'||target;
 if coalesce((g->'respawn'->>pid)::bigint,0)>t then raise exception 'wait';end if;
 nest:=target like 'g%';elite:=target like 'e%';
 if elite then
 ms:=g#>array['mis',choice::text];res:=nova_internal.pet_mission(choice,(ms->>'n')::int);
 if res is null or not (ms->>'on')::boolean or res->>'t'<>'elite' or (res->>'a')::int<>v or (ms->>'c')::int>0 then raise exception 'locked';end if;res:='{}';
 end if;
 if nest and exists(select from generate_series(48+4*substr(target,2,1)::int,51+4*substr(target,2,1)::int) m where coalesce((g->'respawn'->>(choice||':'||m))::bigint,0)<=t) then raise exception 'guards';end if;
 typ:=case when nest or elite then 2 else (split_part(target,'@',1)::int+choice)%3 end;
 lvl:=nova_internal.pet_lvl((h.pets->h.active->>'xp')::bigint);
 sec:=greatest(3,least(45,ceil(0.45*(array[60,150,240,350,500,700,980,1350])[choice+1]*(1+0.08*typ)*(1+0.3*greatest(0,v-1))*(case when nest then 4 when elite then 2.2 else 1 end)/((10+0.9*stats[1]+0.6*lvl)*tr[1])*greatest(420,830-3*stats[4])*tr[3]/1000.0)))::int;
 g:=g||jsonb_build_object('hunt',jsonb_build_object('id',token,'pet',h.active,'key',pid,'zone',choice,'end',t+sec,'sec',sec,'from',ts,'floor',v));
elsif op='loot' then
 if token is null or g->'hunt'->>'id' is distinct from token::text or h.active is distinct from g->'hunt'->>'pet' or trip is not null then raise exception 'wait';end if;
 blow:=greatest(coalesce((g->>'hv')::numeric,0),coalesce((g->'hunt'->>'from')::numeric,(g->'hunt'->>'end')::numeric-(g->'hunt'->>'sec')::int))+(g->'hunt'->>'sec')::int;
 if blow>ts+60 then raise exception 'wait';end if;
 choice:=(g->'hunt'->>'zone')::int;
 v:=coalesce((g->'hunt'->>'floor')::int,0);
 pid:=split_part(g->'hunt'->>'key',':',2);nest:=pid like 'g%';elite:=pid like 'e%';
 select least(round((8+choice*3)*(case when nest then 3 when elite then 4 else 1 end)*(case when coalesce((g#>>'{work,buff,10}')::bigint,0)>t then 1.25 else 1 end)*(1+0.02*coalesce((g->'academy'->h.active->>'6')::int,0))*(1+0.25*greatest(0,v-1))*mul)::int,greatest(0,1200*live-coalesce(sum(l.xp),0)-coalesce((z->>'xp')::int,0))),greatest(1,round(case when nest then 5 when elite then 4 when random()<0.10+least(0.15,stats[5]*0.0015) then 3 else 1 end*(4+2*choice)*(1+0.25*greatest(0,v-1))*mul))::int into xp,gift from nova_internal.pet_hunts l where l.viewer=u and l.day=d::date;
 if xp=0 and gift=0 then raise exception 'limit';end if;
 insert into nova_internal.pet_hunts values(u,token,d::date,xp,gift);
 h.pets:=jsonb_set(h.pets,array[h.active,'xp'],to_jsonb((h.pets->h.active->>'xp')::bigint+xp));h.total:=h.total+xp;
 g:=(g-'hunt')||jsonb_build_object('hv',round(blow,1),'respawn',coalesce((select jsonb_object_agg(key,value) from jsonb_each(coalesce(g->'respawn','{}')) where value::text::bigint>t),'{}')||jsonb_build_object(g->'hunt'->>'key',t+case when nest then 1200 when elite then 35 when v=0 and pid::int>=48 then 240 else 35 end));
 res:=jsonb_build_object('gain',xp,'coins',gift,'bag',not nest and not elite and gift>=round(3*(4+2*choice)*(1+0.25*greatest(0,v-1))*mul),'mult',mul,'slow',false,'nest',nest,'elite',elite);
 z:=z||jsonb_build_object('zc',coalesce((z->>'zc')::int,0)+gift);
 g:=g||jsonb_build_object('bestiary29',coalesce(g->'bestiary29','{}')||jsonb_build_object(choice::text,coalesce((g->'bestiary29'->>choice::text)::int,0)+1));
 g:=nova_internal.mis_tick(g,choice,case when nest then 'nest' when elite then 'elite' when v>0 then 'cave' else 'kill' end,v,case when nest or elite then -1 else (split_part(pid,'@',1)::int+choice)%3 end);
 if v>0 then
 pid:=choice||':'||v;
 g:=g||jsonb_build_object('cavek',coalesce(g->'cavek','{}')||jsonb_build_object(pid,coalesce((g->'cavek'->>pid)::int,0)+1));
 if (g->'cavek'->>pid)::int>=8 and v<5 and greatest(1,coalesce((g->'depth'->>choice::text)::int,1))<=v then
 g:=g||jsonb_build_object('depth',coalesce(g->'depth','{}')||jsonb_build_object(choice::text,v+1));res:=res||jsonb_build_object('unlocked',v+1);
 end if;
 end if;
 z:=z||jsonb_build_object('k',coalesce((z->>'k')::int,0)+1);
 g:=g||jsonb_build_object('huntCount',coalesce((g->>'huntCount')::bigint,0)+1);
 if nest or (g->>'huntCount')::bigint%3=0 then
 g:=g||jsonb_build_object('ore',coalesce((g->>'ore')::int,0)+case when nest then 2+choice/2 else 1 end);
 res:=res||jsonb_build_object('oreGain',case when nest then 2+choice/2 else 1 end);
 end if;
 if nest or elite or random()<0.12+least(0.10,stats[5]*0.001)+(case when coalesce((g#>>'{work,buff,8}')::bigint,0)>t then 0.1 else 0 end)+0.05*greatest(0,v-1)+0.05*(mul in (1.25,2.5))::int then
 roll:=floor(random()*100)::int;
 item:=30*least(1+(choice+1)/2,choice/2+case when v>=4 then 1 else 0 end+case when nest or elite then (case when roll<50 then 0 when roll<92 then 1 else 2 end) when roll<80 then 0 when roll<98 then 1 else 2 end)+floor(random()*30)::int;
 b:=b||jsonb_build_object(item::text,coalesce((b->>item::text)::int,0)+1);
 res:=res||jsonb_build_object('dropId',item);
 end if;
elsif op='chest' then
 if choice not between 0 and 7 or target !~ '^[0-3]$' then raise exception 'invalid';end if;
 if exists(select from generate_series(0,choice-1) zz where not (coalesce(g->'boss','{}') ? zz::text)) and not (coalesce(g->'boss','{}') ? choice::text) then raise exception 'locked';end if;
 if target is null or coalesce((z->'ready'->>(choice||':'||target))::bigint,0)>t then raise exception 'done';end if;
 v:=(z->'ch'->>(choice*4+target::int))::int;
 roll:=floor(random()*100)::int;
 item:=least(v+case when roll<60 then 0 when roll<90 then 1 else 2 end,1+(choice+1)/2)*30+floor(random()*30)::int;
 b:=b||jsonb_build_object(item::text,coalesce((b->>item::text)::int,0)+1);
 roll:=floor(random()*100)::int;
 z:=jsonb_set(z,array['ch',(choice*4+target::int)::text],to_jsonb(case when roll<70 then 0 when roll<92 then 1 when roll<99 then 2 else 3 end));
 z:=(z-'co')||jsonb_build_object('ready',coalesce(z->'ready','{}')||jsonb_build_object(choice||':'||target,t+1800));
 g:=nova_internal.mis_tick(g,choice,'chest',0,-1);
 g:=g||jsonb_build_object('chests',coalesce((g->>'chests')::int,0)+1,'cosmic',coalesce((g->>'cosmic')::int,0)+case when v=3 then 1 else 0 end);
 res:=jsonb_build_object('loot',item,'chest',v);
elsif op='plot' then
 if choice not between 0 and 7 or target not in ('plotki','mira','relikt') then raise exception 'invalid';end if;
 if not coalesce(g->'plot'->choice::text,'[]'::jsonb) @> to_jsonb(target) then
 g:=g||jsonb_build_object('plot',coalesce(g->'plot','{}')||jsonb_build_object(choice::text,coalesce(g->'plot'->choice::text,'[]'::jsonb)||to_jsonb(target)));end if;
elsif op in ('mission_take','mission_visit','mission_done','mission_find') then
 if choice not between 0 and 7 or target !~ '^([0-9]|1[0-4])(:[0-9])?$' or (op='mission_find')<>(position(':' in target)>0) then raise exception 'invalid';end if;
 if exists(select from generate_series(0,choice-1) zz where not (coalesce(g->'boss','{}') ? zz::text)) and not (coalesce(g->'boss','{}') ? choice::text) then raise exception 'locked';end if;
 v:=split_part(target,':',1)::int;ms:=coalesce(g#>array['mis',choice::text],'{"n":0,"on":false,"c":0}');
 if (ms->>'n')::int<>v or (ms->>'on')::boolean is not distinct from (op='mission_take') then raise exception 'locked';end if;
 res:=nova_internal.pet_mission(choice,v);
 if op='mission_take' then ms:=jsonb_build_object('n',v,'on',true,'c',0);res:='{}';
 elsif op='mission_find' then
 n:=split_part(target,':',2)::int;
 if res->>'t'<>'trace' or n>=(res->>'n')::int or coalesce(ms->'f','[]') @> to_jsonb(n) then raise exception 'invalid';end if;
 if (res->>'a')::int>greatest(1,coalesce((g->'depth'->>choice::text)::int,1)) then raise exception 'locked';end if;
 if coalesce((ms->>'l')::bigint,0)+2>t then raise exception 'wait';end if;
 ms:=ms||jsonb_build_object('c',(ms->>'c')::int+1,'l',t,'f',coalesce(ms->'f','[]')||to_jsonb(n));res:='{}';
 elsif op='mission_visit' then
 if res->>'t'<>'visit' then raise exception 'invalid';end if;ms:=ms||'{"c":1}';res:='{}';
 else
 if res->>'t'='give' then
 roll:=coalesce((g#>>array['work','inv',res->>'a'])::int,0)-(res->>'n')::int;if roll<0 then raise exception 'materials';end if;
 g:=jsonb_set(g,'{work}',g->'work'||jsonb_build_object('rev',coalesce((g#>>'{work,rev}')::bigint,0)+1,'inv',(g#>'{work,inv}')||jsonb_build_object(res->>'a',roll)));
 elsif (ms->>'c')::int<(res->>'n')::int then raise exception 'wait';end if;
 xp:=round((array[18,28,44,64,84,108,132,160])[choice+1]*(80+3*v)/100.0)::int;gift:=(10+8*choice+2*v)*(case when v=14 then 2 else 1 end);
 ms:=jsonb_build_object('n',v+1,'on',false,'c',0);
 insert into nova_internal.zc_adjust(viewer,zc,reason) values(u,gift,'Misja Zawlox Pets');
 h.pets:=jsonb_set(h.pets,array[h.active,'xp'],to_jsonb((h.pets->h.active->>'xp')::bigint+xp));h.total:=h.total+xp;
 g:=g||jsonb_build_object('ore',coalesce((g->>'ore')::int,0)+1+choice/4);
 res:=jsonb_build_object('gain',xp,'coins',gift,'oreGain',1+choice/4);
 if v%5=4 then item:=least(4,choice/2+v/14)*30+floor(random()*30)::int;b:=b||jsonb_build_object(item::text,coalesce((b->>item::text)::int,0)+1);res:=res||jsonb_build_object('loot',item);end if;
 end if;
 g:=g||jsonb_build_object('mis',coalesce(g->'mis','{}')||jsonb_build_object(choice::text,ms));
elsif op='prep' then
 if choice not between 0 and 7 then raise exception 'invalid';end if;
 if coalesce(g->'boss','{}') ? choice::text or coalesce(g->'prep','{}') ? choice::text then raise exception 'done';end if;
 if coalesce((g#>>array['mis',choice::text,'n'])::int,0)<15 then raise exception 'missions';end if;
 ms:=coalesce(g#>'{work,inv}','{}');
 for item,n in select (x->>0)::int,(x->>1)::int from jsonb_array_elements('[[[5,2],[4,1]],[[5,3],[4,2]],[[5,3],[7,2]],[[5,4],[9,2]],[[6,3],[7,2]],[[5,4],[6,3]],[[6,4],[8,2],[10,2]],[[5,5],[6,4],[9,3]]]'::jsonb->choice) x loop
 roll:=coalesce((ms->>item::text)::int,0)-n;if roll<0 then raise exception 'materials';end if;
 ms:=ms||jsonb_build_object(item::text,roll);
 end loop;
 g:=g||jsonb_build_object('prep',coalesce(g->'prep','{}')||jsonb_build_object(choice::text,true),'work',(g->'work')||jsonb_build_object('rev',coalesce((g#>>'{work,rev}')::bigint,0)+1,'inv',ms));
elsif op='weekly' then
 if choice not between 0 and 3 then raise exception 'invalid';end if;
 if (wk->'ok') @> to_jsonb(choice) then raise exception 'done';end if;
 n:=case choice when 0 then coalesce((g->>'huntCount')::int,0)-(wk->>'k0')::int when 1 then coalesce((g->>'chests')::int,0)-(wk->>'c0')::int
  when 2 then (select coalesce(sum(r.hits),0) from nova_internal.raid_hits r where r.viewer=u and r.day>=date_trunc('week',now() at time zone 'Europe/Warsaw')::date)
  else (select coalesce(max(value::int),1) from jsonb_each_text(coalesce(g->'depth','{}'))) end;
 if n<(array[300,15,40,4])[choice+1] then raise exception 'wait';end if;
 wk:=jsonb_set(wk,'{ok}',coalesce(wk->'ok','[]'::jsonb)||to_jsonb(choice));
 insert into nova_internal.zc_adjust(viewer,zc,reason) values(u,150,'zadanie tygodniowe');
 roll:=floor(random()*100)::int;item:=(1+case when roll<60 then 0 when roll<90 then 1 else 2 end)*30+floor(random()*30)::int;
 b:=b||jsonb_build_object(item::text,coalesce((b->>item::text)::int,0)+1);
 h.pets:=jsonb_set(h.pets,array[h.active,'xp'],to_jsonb((h.pets->h.active->>'xp')::bigint+150));h.total:=h.total+150;
 res:=jsonb_build_object('gain',150,'coins',150,'loot',item);
elsif op='buy' then
 if token is null or choice not between 0 and 3 then raise exception 'invalid';end if;
 select substring(prize from 6)::int into item from nova_internal.pet_boxes where viewer=u and ticket=token and prize like 'gear:%';
 if not found then
 if (select coalesce(max(nova_internal.pet_lvl((q.value->>'xp')::bigint)),0) from jsonb_each(h.pets) q)<(array[10,25,45,65])[choice+1] then raise exception 'level';end if;
 cost:=(array[150,450,1200,3000])[choice+1];if public.pts_balance(u)<cost then raise exception 'funds';end if;
 roll:=floor(random()*100);item:=(choice+case when roll<60 then 0 when roll<90 then 1 else 2 end)*30+floor(random()*30)::int;
 insert into nova_internal.pet_boxes(viewer,ticket,price,prize,bonus) values(u,token,cost,'gear:'||item,0);
 b:=b||jsonb_build_object(item::text,coalesce((b->>item::text)::int,0)+1);
 end if;res:=jsonb_build_object('loot',item);
elsif op='best_set' then
 if target is null or length(target)>32 or target !~ '^(-1|[0-9]{1,3})(,(-1|[0-9]{1,3})){5}$' then raise exception 'invalid';end if;
 for slot in 0..5 loop
 item:=split_part(target,',',slot+1)::int;
 if item=-1 then continue;end if;
 if item not between 0 and 179 or item%30/5<>slot or coalesce((b->>item::text)::int,0)<1 then raise exception 'missing';end if;
 if (e->>slot::text)::int is distinct from item and nova_internal.pet_gear_lvl(item)>nova_internal.pet_lvl((h.pets->h.active->>'xp')::bigint) then raise exception 'level';end if;
 e:=e||jsonb_build_object(slot::text,item);
 end loop;
elsif op='equip' then
 if coalesce((b->>choice::text)::int,0)<1 then raise exception 'missing';end if;
 if nova_internal.pet_gear_lvl(choice)>nova_internal.pet_lvl((h.pets->h.active->>'xp')::bigint) then raise exception 'level';end if;
 slot:=choice%30/5;e:=e||jsonb_build_object(slot::text,choice);
elsif op='remove' then e:=e-choice::text;
elsif op='start' then
 if trip is not null or choice not between 0 and 7 then raise exception 'invalid';end if;
 if coalesce((z->>'n')::int,0)>=40 then raise exception 'limit';end if;
 if exists(select from generate_series(0,choice-1) zz where not (coalesce(g->'boss','{}') ? zz::text)) and not (coalesce(g->'boss','{}') ? choice::text) then raise exception 'locked';end if;
 if not (coalesce(g->'boss','{}') ? choice::text) and coalesce((g#>>array['mis',choice::text,'n'])::int,0)<15 then raise exception 'missions';end if;
 if not (coalesce(g->'boss','{}') ? choice::text) and not (coalesce(g->'prep','{}') ? choice::text) then raise exception 'supplies';end if;
 if coalesce((g->>'rest')::bigint,0)>t then raise exception 'rest';end if;
 lvl:=nova_internal.pet_lvl((h.pets->h.active->>'xp')::bigint);
 blow:=greatest(1,(10+0.9*stats[1]+0.6*lvl)*tr[1]-(array[11,16,20,26,31,40,46,59])[choice+1]);
 auto:=blow*(1+0.8*(least(0.6,0.08+stats[6]*0.004)+tr[5]))*2000/(greatest(420,830-3*stats[4])*tr[3]);
 n:=round((110+2*stats[3]+3*lvl)*tr[2])::int;v:=(array[1550,2550,3150,4500,5800,8100,9850,15500])[choice+1];
 g:=(g-'rest')||jsonb_build_object('trip',jsonb_build_object('kit',e,'pet',h.active,'zone',choice,'pulse29',4,'t0',ts,'last',ts+1,'php',n,'pmax',n,'bhp',v,'bmax',v,'blow',round(blow,2),'auto',round(auto,2),'def',round((80+stats[2])/tr[4]-80)::int,'dodge',round(0.05+least(0.3,stats[4]*0.0015)+tr[6],3)));
elsif op='tower' then
 if trip is not null then raise exception 'invalid';end if;
 if not (coalesce(g->'boss','{}') ? '0') then raise exception 'locked';end if;
 if coalesce((g->>'rest')::bigint,0)>t then raise exception 'rest';end if;
 need:=coalesce((g#>>'{tower,n}')::int,0)+1;ms:=nova_internal.tower_floor(need);
 lvl:=nova_internal.pet_lvl((h.pets->h.active->>'xp')::bigint);
 blow:=greatest(1,(10+0.9*stats[1]+0.6*lvl)*tr[1]-(ms->>'arm')::numeric);
 auto:=blow*(1+0.8*(least(0.6,0.08+stats[6]*0.004)+tr[5]))*2000/(greatest(420,830-3*stats[4])*tr[3]);
 n:=round((110+2*stats[3]+3*lvl)*tr[2])::int;
 g:=(g-'rest')||jsonb_build_object('trip',jsonb_build_object('kit',e,'pet',h.active,'zone',(need-1)%8,'floor',need,'atk',ms->'atk','t0',ts,'last',ts+1,'php',n,'pmax',n,'bhp',ms->'hp','bmax',ms->'hp','blow',round(blow,2),'auto',round(auto,2),'def',round((80+stats[2])/tr[4]-80)::int,'dodge',round(0.05+least(0.3,stats[4]*0.0015)+tr[6],3)));
elsif op in ('strike','flee') then
 if trip is null then raise exception 'wait';end if;
 choice:=(trip->>'zone')::int;hit:=op='strike' and target='1';
 if op='strike' then
 if ts-(trip->>'last')::numeric<1.4 then raise exception 'wait';end if;
 rnd:=greatest(0,floor((ts-(trip->>'last')::numeric-1)/2)::int);
 for slot in 0..rnd loop
 blow:=(trip->>'auto')::numeric*(0.85+0.3*random()::numeric)+case when hit and slot=rnd then 1.5*(trip->>'blow')::numeric else 0 end;
 if trip ? 'pulse29' and not (trip ? 'floor') then
  special29:=(trip->>'pulse29')::int<=1;
  trip:=trip||jsonb_build_object('pulse29',case when special29 then case when (trip->>'bhp')::numeric<0.55*(trip->>'bmax')::numeric then 3 else 4 end else (trip->>'pulse29')::int-1 end);
  if special29 and not (hit and slot=rnd) then
   blow:=blow*(array[1,0.65,1,0.5,1,0.8,0.7,0.6])[choice+1];
   if choice in (0,6) then trip:=trip||jsonb_build_object('bhp',least((trip->>'bmax')::numeric,(trip->>'bhp')::numeric+round((trip->>'bmax')::numeric*(case when choice=0 then 0.04 else 0.02 end),1)));end if;
  end if;
 end if;
 dealt:=dealt+blow;trip:=trip||jsonb_build_object('bhp',greatest(0,round((trip->>'bhp')::numeric-blow,1)));
 exit when (trip->>'bhp')::numeric<=0;
 dmg:=coalesce((trip->>'atk')::numeric,(array[11,16,19,26,33,45,55,82])[choice+1])*80.0/(80+(trip->>'def')::int)
 *(case when (trip->>'bhp')::numeric<0.2*(trip->>'bmax')::numeric then 1.35 when (trip->>'bhp')::numeric<0.55*(trip->>'bmax')::numeric then 1.15 else 1 end)
 *greatest(1,1+(ts-(trip->>'t0')::numeric-75)/6);
 if special29 and not (hit and slot=rnd) then dmg:=dmg*(array[1,1.1,1.55,1,1.8,1.45,1.2,1.6])[choice+1];end if;
 dmg:=case when hit and slot=rnd then 0.4*dmg when random()<(trip->>'dodge')::numeric then 0 else dmg end;
 took:=took+dmg;trip:=trip||jsonb_build_object('php',greatest(0,round((trip->>'php')::numeric-dmg,1)));
 exit when (trip->>'php')::numeric<=0;
 end loop;
 trip:=trip||jsonb_build_object('last',ts);
 end if;
 res:=jsonb_build_object('fight',jsonb_build_object('hit',hit,'dealt',round(dealt),'took',round(took),'php',ceil((trip->>'php')::numeric),'bhp',ceil((trip->>'bhp')::numeric)));
 if op='flee' or (trip->>'php')::numeric<=0 then
 g:=(g-'trip')||jsonb_build_object('rest',t+120,'losses',coalesce((g->>'losses')::int,0)+1);trip:=null;res:=res||'{"lost":true}';
 elsif (trip->>'bhp')::numeric<=0 and trip ? 'floor' then
 pid:=trip->>'pet';need:=(trip->>'floor')::int;trip:=null;ms:=nova_internal.tower_floor(need);xp:=(ms->>'xp')::int;gift:=(ms->>'zc')::int;
 if ms->>'item' is not null then item:=(ms->>'item')::int*30+floor(random()*30)::int;
 b:=b||jsonb_build_object(item::text,coalesce((b->>item::text)::int,0)+1);res:=res||jsonb_build_object('loot',item);end if;
 insert into nova_internal.zc_adjust(viewer,zc,reason) values(u,gift,'Wieża Zawlox Pets');
 h.pets:=jsonb_set(h.pets,array[pid,'xp'],to_jsonb((h.pets->pid->>'xp')::bigint+xp));h.total:=h.total+xp;
 g:=(g-'trip')||jsonb_build_object('tower',jsonb_build_object('n',need,'at',t));
 res:=res||jsonb_build_object('won',true,'floor',need,'gain',xp,'coins',gift);
 elsif (trip->>'bhp')::numeric<=0 then
 pid:=trip->>'pet';trip:=null;v:=(array[18,28,44,64,84,108,132,160])[choice+1];
 if coalesce(g->'boss','{}') ? choice::text then
 xp:=least(10+choice*6,greatest(0,1200*live-hx-coalesce((z->>'xp')::int,0)));gift:=3+choice;n:=1;z:=z||jsonb_build_object('xp',coalesce((z->>'xp')::int,0)+xp);
 else xp:=v*3;gift:=50+50*choice;n:=2+choice/2;item:=least(5,1+(choice+1)/2)*30+floor(random()*30)::int;
 b:=b||jsonb_build_object(item::text,coalesce((b->>item::text)::int,0)+1);res:=res||jsonb_build_object('loot',item,'first',true);end if;
 insert into nova_internal.zc_adjust(viewer,zc,reason) values(u,gift,'Boss Zawlox Pets');
 h.pets:=jsonb_set(h.pets,array[pid,'xp'],to_jsonb((h.pets->pid->>'xp')::bigint+xp));h.total:=h.total+xp;
 g:=(g-'trip')||jsonb_build_object('wins',coalesce((g->>'wins')::int,0)+1,'boss',coalesce(g->'boss','{}')||jsonb_build_object(choice::text,true),'fangs',coalesce((g->>'fangs')::int,0)+1,'ore',coalesce((g->>'ore')::int,0)+n);
 z:=z||jsonb_build_object('n',coalesce((z->>'n')::int,0)+1);
 res:=res||jsonb_build_object('won',true,'gain',xp,'coins',gift,'oreGain',n);
 else g:=g||jsonb_build_object('trip',trip);end if;
elsif op='contract' then
 if choice not between 0 and 2 then raise exception 'invalid';end if;
 if (z->'ok') @> to_jsonb(choice) then raise exception 'done';end if;
 v:=(z->'q'->>choice)::int;
 if coalesce((z->>(array['k','k','n','n','f','v'])[v+1])::int,0)<(array[15,30,3,6,1,1])[v+1] then raise exception 'wait';end if;
 z:=jsonb_set(z,'{ok}',coalesce(z->'ok','[]'::jsonb)||to_jsonb(choice));
 g:=g||jsonb_build_object('ore',coalesce((g->>'ore')::int,0)+2);
 insert into nova_internal.pet_hunts values(u,gen_random_uuid(),d::date,0,15);
 h.pets:=jsonb_set(h.pets,array[h.active,'xp'],to_jsonb((h.pets->h.active->>'xp')::bigint+20));h.total:=h.total+20;
 res:=jsonb_build_object('gain',20,'coins',15,'oreGain',2);
elsif op<>'read' then raise exception 'invalid';end if;
g:=g||jsonb_build_object('bag',b,'gear',e,'dz',z,'wk',wk);
update nova_internal.pet_home set game=g,pets=h.pets,total=h.total,active=h.active where viewer=u;
return public.pet_home('read')||jsonb_build_object('game',g,'clock',t,'wkr',(select coalesce(sum(r.hits),0) from nova_internal.raid_hits r where r.viewer=u and r.day>=date_trunc('week',now() at time zone 'Europe/Warsaw')::date),'bonus',jsonb_build_object('mult',mul,'live',live=2))||res;
end$function$
;
CREATE OR REPLACE FUNCTION public.pet_crypt_v1(p_pet text, p_move text, p_rev integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 u uuid:=auth.uid();h nova_internal.pet_home;b jsonb;d jsonb;c jsonb;base jsonb;
 event29 int:=0; marks int; extra int; block int;rev int;best int;wins int;t int;r int;hp int;foe int;charge int;intent int;atk int;hit int;loss int;state text;
begin
 if u is null or p_pet is null or p_move is null then raise exception 'invalid';end if;
 perform pg_advisory_xact_lock(hashtext('pts'||u::text));
 select * into h from nova_internal.pet_home where viewer=u for update;
 if not found or h.active is distinct from p_pet or h.pets->p_pet->>'xp' is null or h.game is null then raise exception 'pet';end if;
 if h.game->>'trip' is not null then raise exception 'fight';end if;
 b:=coalesce(h.game->'collection24','{}');d:=coalesce(b->p_pet,'{}');c:=coalesce(d->'crypt','{}');
 rev:=coalesce((d->>'rev')::int,0);
 if p_rev is distinct from rev then raise exception 'stale';end if;
 best:=coalesce((c->>'best')::int,0);wins:=coalesce((c->>'wins')::int,0);
 marks:=least(9,coalesce((c->>'marks')::int,wins));extra:=coalesce((c->>'extra')::int,0);block:=coalesce((c->>'block')::int,1);
 state:=coalesce(c->>'state','idle');
 if p_move in ('1','2','3') and state<>'run' then
  t:=p_move::int;
  if best+1<t or nova_internal.pet_lvl((h.pets->p_pet->>'xp')::bigint)<(array[1,15,30])[t] then raise exception 'level';end if;
  atk:=12+least(9,nova_internal.pet_power(public.pet_card(u))/350);
  extra:=(array[26,39,56])[t];block:=t+1;hp:=90;foe:=24+8*t+extra;r:=1;charge:=0;state:='run';hit:=0;loss:=0;
 elsif state='run' and p_move in ('strike','guard','burst','leave') then
  t:=(c->>'tier')::int;r:=(c->>'room')::int;hp:=(c->>'hp')::int;foe:=(c->>'foe')::int;
  charge:=(c->>'charge')::int;intent:=(c->>'intent')::int;atk:=(c->>'atk')::int;
  if p_move='burst' and charge<2 then raise exception 'charge';end if;
  hit:=case p_move when 'strike' then atk when 'burst' then 3*atk else 0 end;
  charge:=case when p_move='burst' then 0 when p_move='guard' and intent<15 then charge else least(2,charge+1) end;
  foe:=greatest(0,foe-hit);
  loss:=case when foe=0 or p_move='leave' then 0 when p_move='guard' then block else intent end;
  hp:=greatest(0,hp-loss);
  if p_move='leave' or hp=0 then state:='lost';
  elsif foe=0 and r=3 then state:='won';best:=greatest(best,t);wins:=wins+1;marks:=greatest(marks,least(t*3,marks+1));
  elsif foe=0 then r:=r+1;foe:=24+8*t+extra+10*(r-1);event29:=floor(random()*4)::int;
   hp:=least(90,hp+case event29 when 1 then 16 when 3 then 5 else 8 end);
   if event29=2 then charge:=least(2,charge+1);elsif event29=3 then foe:=foe-10;end if;
  end if;
 else raise exception 'invalid';end if;
 intent:=(array[5,9,20])[1+floor(random()*3)::int]+t+r-2;
 c:=jsonb_build_object('event29',event29,'marks',marks,'block',block,'extra',extra,'state',state,'tier',t,'room',r,'hp',hp,'foe',foe,'charge',charge,'intent',intent,'atk',atk,'hit',hit,'loss',loss,'best',best,'wins',wins);
 base:=coalesce(d->'base24',d->'points','{}');
 d:=d||jsonb_build_object('crypt',c,'rev',rev+1,'base24',base);
 d:=d||jsonb_build_object('points',nova_internal.crypt_bonus(d,base));
 update nova_internal.pet_home set game=h.game||jsonb_build_object('collection24',b||jsonb_build_object(p_pet,d)) where viewer=u;
 return public.pet_quest('read');
end $function$
;
CREATE OR REPLACE FUNCTION public.pet_collection_v1(p_pet text, p_action text, p_item integer, p_price integer, p_rev integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 u uuid:=auth.uid(); h nova_internal.pet_home; b jsonb; d jsonb; owned jsonb; kit jsonb;
 room int; layout28 jsonb; work28 jsonb; inv28 jsonb; stamp bigint:=floor(extract(epoch from now())); fish int; rev int; price int:=0; i int; k int; j text; points jsonb:='{}';
 prices int[]:=array[250,350,450,600,900,900,1100,2200,4500,0,0,0,300,450,650,0,250,300,350,400,400,450,500,550,550,600,650,700,700,750,800,850,850,900,950,1000]; levels int[]:=array[1,3,4,6,8,8,10,20,40,1,1,1,10,12,15]; attrs int[]:=array[3,1,4,0,5,2,2,0,5,1,4,3,2,4,1,0,2,4,3,1,5,2,0,4,2,5,3,1,4,5,0,3,1,3,0,2];
begin
 if u is null or p_pet is null or p_item is null then raise exception 'invalid';end if;
 perform pg_advisory_xact_lock(hashtext('pts'||u::text));
 select * into h from nova_internal.pet_home where viewer=u for update;
 if not found or h.active is distinct from p_pet or h.pets->p_pet->>'xp' is null or h.game is null then raise exception 'pet';end if;
 if h.game->>'trip' is not null then raise exception 'fight';end if;
 b:=coalesce(h.game->'collection24','{}');d:=coalesce(b->p_pet,'{}');
 rev:=coalesce((d->>'rev')::int,0);
 if p_rev is distinct from rev then raise exception 'stale';end if;
 owned:=coalesce(d->'owned','{}');kit:=coalesce(d->'kit','{}');
 room:=coalesce((d->>'room')::int,1);
 layout28:=coalesce(d->'layout','{"0":12,"1":13,"2":14}'::jsonb);
 if p_action='seal' then
  if p_item not between 0 and 8 or (p_item<8 and not (coalesce(h.game->'boss','{}') ? p_item::text)) then raise exception 'locked';end if;
  d:=d-'seal29';
  if p_item<8 then d:=d||jsonb_build_object('seal29',p_item);end if;
 elsif p_action in ('upgrade','place','plant','collect','fish','release','open','close') then
  if not (owned ? '6') then raise exception 'house';end if;
  if p_action='upgrade' then
   if room>=5 or p_item<>room+1 then raise exception 'level';end if;
   price:=(array[1500,2500,4000,6000])[room];
   d:=d||jsonb_build_object('room',room+1);
  elsif p_action='place' then
   i:=p_item/100;k:=p_item%100;
   if p_item<0 or i not between 0 and 5 or (k<>0 and (k not between 12 and 35 or not (owned ? k::text))) then raise exception 'invalid';end if;
   for pos28 in 0..5 loop
    if (layout28->>pos28::text)::int=k then layout28:=layout28-pos28::text;end if;
   end loop;
   layout28:=layout28-i::text;
   if k<>0 then layout28:=layout28||jsonb_build_object(i::text,k);end if;
   d:=d||jsonb_build_object('layout',layout28);
  elsif p_action in ('open','close') then
   d:=d||jsonb_build_object('visits',p_action='open');
  elsif p_action='plant' then
   if d ? 'harvest' then raise exception 'busy';end if;
   d:=d||jsonb_build_object('harvest',stamp+14400);
  else
   work28:=coalesce(h.game->'work','{}');inv28:=coalesce(work28->'inv','{}');
   fish:=coalesce((d->>'fish')::int,0);
   if p_action='collect' then
    if not (d ? 'harvest') or (d->>'harvest')::bigint>stamp then raise exception 'early';end if;
    inv28:=inv28||jsonb_build_object('3',coalesce((inv28->>'3')::int,0)+room);
    d:=d-'harvest';
   else
    if p_action='fish' and (fish>=room+1 or coalesce((inv28->>'0')::int,0)<1) then raise exception 'fish';end if;
    if p_action='release' and fish<1 then raise exception 'fish';end if;
    i:=case when p_action='fish' then 1 else -1 end;
    inv28:=inv28||jsonb_build_object('0',coalesce((inv28->>'0')::int,0)-i);
    d:=d||jsonb_build_object('fish',fish+i);
   end if;
   h.game:=h.game||jsonb_build_object('work',work28||jsonb_build_object('inv',inv28,'rev',coalesce((work28->>'rev')::int,0)+1));
  end if;
 elsif p_action='equip' and p_item between 0 and 35 and p_item<>15 then
  if not (owned ? p_item::text) then
   if p_item>=16 and room<1+(p_item-16)/4 then raise exception 'level';end if;
   price:=prices[p_item+1];
   if p_item<15 and nova_internal.pet_lvl((h.pets->p_pet->>'xp')::bigint)<levels[p_item+1] then raise exception 'level';end if;
   if p_item>=12 and not (owned ? '6') then raise exception 'house';end if;
   if p_item between 9 and 11 and coalesce((h.game#>>'{tower,n}')::int,0)<(array[3,7,12])[p_item-8] then raise exception 'tower';end if;
   owned:=owned||jsonb_build_object(p_item::text,true);
  end if;
  if p_item<6 then kit:=kit||jsonb_build_object((p_item/2)::text,p_item);end if;
 elsif p_action='save' and p_item between 0 and 2 then
  d:=d||jsonb_build_object('set'||p_item,kit);
 elsif p_action='load' and p_item between 0 and 2 and d ? ('set'||p_item) then
  kit:=d->('set'||p_item);
 else raise exception 'invalid';end if;
 if p_price is distinct from price then raise exception 'price';end if;
 if price>0 then
  if coalesce(public.pts_balance(u),0)<price then raise exception 'funds';end if;
  insert into nova_internal.zc_adjust(viewer,zc,reason) values(u,-price,'Pets collection '||p_item);
 end if;
 for i in 0..35 loop
  if owned ? i::text and (i>=6 or (kit->>(i/2)::text)::int=i) then
   j:=attrs[i+1]::text;k:=case when i>=9 then 1 when i=8 then 5 when i=7 then 4 when i>=4 then 3 else 2 end;
   points:=points||jsonb_build_object(j,coalesce((points->>j)::int,0)+k);
  end if;
 end loop;
 if d ? 'seal29' then
  i:=(d->>'seal29')::int;
  j:=(array[2,1,3,1,0,5,4,0])[i+1]::text;
  k:=(array[2,2,3,4,4,5,5,6])[i+1];
  points:=points||jsonb_build_object(j,coalesce((points->>j)::int,0)+k);
 end if;
 d:=d||jsonb_build_object('owned',owned,'kit',kit,'rev',rev+1,'points',nova_internal.crypt_bonus(d||jsonb_build_object('owned',owned),points),'base24',points);
 update nova_internal.pet_home set game=h.game||jsonb_build_object('collection24',b||jsonb_build_object(p_pet,d)) where viewer=u;
 return public.pet_quest('read');
end $function$
;