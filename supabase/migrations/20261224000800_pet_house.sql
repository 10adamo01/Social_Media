do $$ begin if not exists(select 1 from pg_proc where pronamespace='public'::regnamespace and proname='pet_collection_v1' and md5(prosrc)='14df6c5d62f6eef7dbefec72817aeebe') then raise exception 'version mismatch'; end if;end $$;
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
 if p_action in ('upgrade','place','plant','collect','fish','release','open','close') then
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
 d:=d||jsonb_build_object('owned',owned,'kit',kit,'rev',rev+1,'points',nova_internal.crypt_bonus(d||jsonb_build_object('owned',owned),points),'base24',points);
 update nova_internal.pet_home set game=h.game||jsonb_build_object('collection24',b||jsonb_build_object(p_pet,d)) where viewer=u;
 return public.pet_quest('read');
end $function$
;
create function public.pet_visit_v1() returns jsonb language sql stable security definer set search_path='' as $v$
 select coalesce(jsonb_agg(r),'[]') from (
 select jsonb_build_object('pet',h.active,'name',left(h.pets->h.active->>'name',32),'room',coalesce(d->'room','1'::jsonb),'layout',coalesce(d->'layout','{"0":12,"1":13,"2":14}'::jsonb),'fish',d->'fish','decor',(select coalesce(jsonb_agg(i),'[]') from generate_series(12,35) i where d->'owned' ? i::text and exists(select 1 from jsonb_each_text(coalesce(d->'layout','{"0":12,"1":13,"2":14}'::jsonb)) l where l.value=i::text))) r
 from nova_internal.pet_home h cross join lateral (select h.game->'collection24'->h.active d) rooms
 where auth.uid() is not null and h.viewer<>auth.uid() and d->>'visits'='true' and d->'owned' ? '6' order by h.viewer limit 40) homes
$v$;
revoke all on function public.pet_visit_v1() from public,anon;
grant execute on function public.pet_visit_v1() to authenticated;