do $upgrade$
declare f regprocedure; src text; patched text;
begin
 select oid::regprocedure into strict f from pg_proc where pronamespace='public'::regnamespace and proname='pet_quest' and md5(prosrc)='6133ccba8b61f7f2330b7abeaadb597d';
 src:=pg_get_functiondef(f);
 patched:=replace(src,$old$stats[slot]:=stats[slot]+coalesce((g->'academy'$old$,$new$stats[slot]:=stats[slot]+coalesce((g->'collection24'->h.active->'points'->>(slot-1)::text)::int,0)+coalesce((g->'academy'$new$);
 if patched=src then raise exception 'pet_quest mismatch'; end if;
 execute patched;
 select oid::regprocedure into strict f from pg_proc where pronamespace='public'::regnamespace and proname='pet_card' and md5(prosrc)='f1d5cd22f0f303365cf4de7eee6005fc';
 src:=pg_get_functiondef(f);
 patched:=replace(src,$old$'training',coalesce(game->'academy'->active,'{}'::jsonb)$old$,$new$'training',(select jsonb_object_agg(i::text,coalesce((game->'academy'->active->>i::text)::int,0)+coalesce((game->'collection24'->active->'points'->>i::text)::int,0)) from generate_series(0,6) as t24(i))$new$);
 if patched=src then raise exception 'pet_card mismatch';end if;
 execute patched;
end $upgrade$;
create function public.pet_collection_v1(p_pet text,p_action text,p_item int,p_price int,p_rev int)
returns jsonb language plpgsql security definer set search_path='' as $fn$
declare
 u uuid:=auth.uid(); h nova_internal.pet_home; b jsonb; d jsonb; owned jsonb; kit jsonb;
 rev int; price int:=0; i int; k int; j text; points jsonb:='{}';
 prices int[]:=array[250,350,450,600,900,900,1100,2200,4500,0,0,0]; levels int[]:=array[1,3,4,6,8,8,10,20,40,1,1,1]; attrs int[]:=array[3,1,4,0,5,2,2,0,5,1,4,3];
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
 if p_action='equip' and p_item between 0 and 11 then
  if not (owned ? p_item::text) then
   price:=prices[p_item+1];
   if nova_internal.pet_lvl((h.pets->p_pet->>'xp')::bigint)<levels[p_item+1] then raise exception 'level';end if;
   if p_item>=9 and coalesce((h.game#>>'{tower,n}')::int,0)<(array[3,7,12])[p_item-8] then raise exception 'tower';end if;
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
 for i in 0..11 loop
  if owned ? i::text and (i>=6 or (kit->>(i/2)::text)::int=i) then
   j:=attrs[i+1]::text;k:=case when i>=9 then 1 when i=8 then 5 when i=7 then 4 when i>=4 then 3 else 2 end;
   points:=points||jsonb_build_object(j,coalesce((points->>j)::int,0)+k);
  end if;
 end loop;
 d:=d||jsonb_build_object('owned',owned,'kit',kit,'rev',rev+1,'points',points);
 update nova_internal.pet_home set game=h.game||jsonb_build_object('collection24',b||jsonb_build_object(p_pet,d)) where viewer=u;
 return public.pet_quest('read');
end $fn$;
revoke all on function public.pet_collection_v1(text,text,int,int,int) from public,anon;
grant execute on function public.pet_collection_v1(text,text,int,int,int) to authenticated;
