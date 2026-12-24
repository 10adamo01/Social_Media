begin;
create temp table pet_home(viewer uuid,active text,pets jsonb,game jsonb);
create temp table zc_adjust(viewer uuid,zc int,reason text);
insert into pg_temp.pet_home values('00000000-0000-0000-0000-000000000001','cat','{"cat":{"xp":0},"dog":{"xp":80000}}','{"tower":{"n":12},"forge":{"0":15},"gems":{"0":6}}');
create function pg_temp.pet_collection_v1(p_pet text,p_action text,p_item int,p_price int,p_rev int)
returns jsonb language plpgsql security definer set search_path='' as $fn$
declare
 u uuid:='00000000-0000-0000-0000-000000000001'; h pg_temp.pet_home; b jsonb; d jsonb; owned jsonb; kit jsonb;
 rev int; price int:=0; i int; k int; j text; points jsonb:='{}';
 prices int[]:=array[250,350,450,600,900,900,1100,2200,4500,0,0,0]; levels int[]:=array[1,3,4,6,8,8,10,20,40,1,1,1]; attrs int[]:=array[3,1,4,0,5,2,2,0,5,1,4,3];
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
 if p_action='equip' and p_item between 0 and 11 then
  if not (owned ? p_item::text) then
   price:=prices[p_item+1];
   if 50<levels[p_item+1] then raise exception 'level';end if;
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
  if coalesce(50000,0)<price then raise exception 'funds';end if;
  insert into pg_temp.zc_adjust(viewer,zc,reason) values(u,-price,'Pets collection '||p_item);
 end if;
 for i in 0..11 loop
  if owned ? i::text and (i>=6 or (kit->>(i/2)::text)::int=i) then
   j:=attrs[i+1]::text;k:=case when i>=9 then 1 when i=8 then 5 when i=7 then 4 when i>=4 then 3 else 2 end;
   points:=points||jsonb_build_object(j,coalesce((points->>j)::int,0)+k);
  end if;
 end loop;
 d:=d||jsonb_build_object('owned',owned,'kit',kit,'rev',rev+1,'points',points);
 update pg_temp.pet_home set game=h.game||jsonb_build_object('collection24',b||jsonb_build_object(p_pet,d)) where viewer=u;
 return d;
end $fn$;

do $t$
declare d jsonb;i int;
begin
 for i in 0..11 loop
 d:=pg_temp.pet_collection_v1('cat','equip',i,(array[250,350,450,600,900,900,1100,2200,4500,0,0,0])[i+1],i);
 end loop;
 begin perform pg_temp.pet_collection_v1('cat','equip',0,0,0); raise exception 'duplicate';exception when others then if sqlerrm<>'stale' then raise;end if;end;
 perform pg_temp.pet_collection_v1('cat','save',0,0,12);
 perform pg_temp.pet_collection_v1('cat','equip',0,0,13);
 d:=pg_temp.pet_collection_v1('cat','load',0,0,14);
 if d->'points'<>'{"0":6,"1":3,"2":6,"3":1,"4":1,"5":5}'::jsonb or (select sum(zc) from pg_temp.zc_adjust)<>-11250 then raise exception 'bad %',d;end if;
end $t$;
select count(*),sum(zc) from pg_temp.zc_adjust;
rollback;