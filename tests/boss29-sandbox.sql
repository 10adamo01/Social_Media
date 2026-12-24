begin;
create temp table pet_home(viewer uuid,active text,pets jsonb,game jsonb);
insert into pg_temp.pet_home values('00000000-0000-0000-0000-000000000001','cat','{"cat":{"xp":80000}}','{"boss":{"0":true,"7":true},"collection24":{"cat":{"owned":{"6":true}}}}');
CREATE OR REPLACE FUNCTION pg_temp.pet_collection_v1(p_pet text, p_action text, p_item integer, p_price integer, p_rev integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 u uuid:='00000000-0000-0000-0000-000000000001'; h pg_temp.pet_home; b jsonb; d jsonb; owned jsonb; kit jsonb;
 room int; layout28 jsonb; work28 jsonb; inv28 jsonb; stamp bigint:=floor(extract(epoch from now())); fish int; rev int; price int:=0; i int; k int; j text; points jsonb:='{}';
 prices int[]:=array[250,350,450,600,900,900,1100,2200,4500,0,0,0,300,450,650,0,250,300,350,400,400,450,500,550,550,600,650,700,700,750,800,850,850,900,950,1000]; levels int[]:=array[1,3,4,6,8,8,10,20,40,1,1,1,10,12,15]; attrs int[]:=array[3,1,4,0,5,2,2,0,5,1,4,3,2,4,1,0,2,4,3,1,5,2,0,4,2,5,3,1,4,5,0,3,1,3,0,2];
begin
 if u is null or p_pet is null or p_item is null then raise exception 'invalid';end if;
 perform pg_advisory_xact_lock(hashtext('pts'||u::text));
 select * into h from pg_temp.pet_home where viewer=u for update;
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
  if coalesce(0,0)<price then raise exception 'funds';end if;
  insert into pg_temp.zc_adjust(viewer,zc,reason) values(u,-price,'Pets collection '||p_item);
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
 update pg_temp.pet_home set game=h.game||jsonb_build_object('collection24',b||jsonb_build_object(p_pet,d)) where viewer=u;
 return d;
end $function$
;
CREATE OR REPLACE FUNCTION pg_temp.pet_crypt_v1(p_pet text, p_move text, p_rev integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 u uuid:='00000000-0000-0000-0000-000000000001';h pg_temp.pet_home;b jsonb;d jsonb;c jsonb;base jsonb;
 event29 int:=0; marks int; extra int; block int;rev int;best int;wins int;t int;r int;hp int;foe int;charge int;intent int;atk int;hit int;loss int;state text;
begin
 if u is null or p_pet is null or p_move is null then raise exception 'invalid';end if;
 perform pg_advisory_xact_lock(hashtext('pts'||u::text));
 select * into h from pg_temp.pet_home where viewer=u for update;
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
  atk:=12+least(9,3200/350);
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
 update pg_temp.pet_home set game=h.game||jsonb_build_object('collection24',b||jsonb_build_object(p_pet,d)) where viewer=u;
 return d;
end $function$
;
do $test$
declare d jsonb;trip jsonb;hit boolean;choice int;slot int;rnd int:=0;special29 boolean:=false;dealt numeric:=0;took numeric:=0;dmg numeric;blow numeric;ts numeric:=2;
begin
 begin perform pg_temp.pet_collection_v1('cat','seal',1,0,0);raise exception 'wrong';exception when others then if sqlerrm<>'locked' then raise;end if;end;
 d:=pg_temp.pet_collection_v1('cat','seal',0,0,0);
 if d#>>'{points,2}' is distinct from '5' then raise exception 'first';end if;
 d:=pg_temp.pet_collection_v1('cat','seal',7,0,1);
 if d#>>'{points,2}' is distinct from '3' or d#>>'{points,0}' is distinct from '6' then raise exception 'swap';end if;
 d:=pg_temp.pet_crypt_v1('cat','1',2);
 update pg_temp.pet_home set game=jsonb_set(game,'{collection24,cat,crypt,foe}','1');
 d:=pg_temp.pet_crypt_v1('cat','strike',3);
 if d#>>'{points,0}' is distinct from '6' or d#>>'{crypt,room}' is distinct from '2' or d#>>'{crypt,event29}' is null then raise exception 'crypt';end if;
 for choice in 0..7 loop
 foreach hit in array array[true,false] loop
 trip:='{"auto":10,"blow":10,"bhp":500,"bmax":1000,"php":1000,"def":0,"dodge":0,"t0":0,"pulse29":1}';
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

 if not special29 or trip->>'pulse29'<>'3' or dmg is null or (hit and (blow<23 or dmg>38)) then raise exception 'special';end if;
 end loop;
 end loop;
end $test$;
select 'ok' as result;rollback;