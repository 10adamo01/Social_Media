do $$ begin
 if (select count(*) from pg_proc where (proname,md5(prosrc)) in (('crypt_bonus','ab5230bade58640faca5a96be56b952b'),('pet_collection_v1','05ad6cacca1fdf9f9b73256ba9c02f5d'),('pet_crypt_v1','90b9b36766b36d4431ce569903c31941'),('pet_train_v1','fc5726f6a9017b61d02b321f1928483e')))<>4 then raise exception 'version mismatch'; end if;
end $$;
CREATE OR REPLACE FUNCTION nova_internal.crypt_bonus(d jsonb, base jsonb)
 RETURNS jsonb
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$
 select base||jsonb_build_object(
 '0',coalesce((base->>'0')::int,0)+case when d->'owned' ? '7' then least(3,coalesce((d#>>'{crypt,best}')::int,0)) else 0 end,
 '5',coalesce((base->>'5')::int,0)+case when d->'owned' ? '8' then least(3,coalesce((d#>>'{crypt,marks}')::int,(d#>>'{crypt,wins}')::int,0)/3) else 0 end)
$function$
;
CREATE OR REPLACE FUNCTION public.pet_collection_v1(p_pet text, p_action text, p_item integer, p_price integer, p_rev integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 u uuid:=auth.uid(); h nova_internal.pet_home; b jsonb; d jsonb; owned jsonb; kit jsonb;
 rev int; price int:=0; i int; k int; j text; points jsonb:='{}';
 prices int[]:=array[250,350,450,600,900,900,1100,2200,4500,0,0,0,300,450,650]; levels int[]:=array[1,3,4,6,8,8,10,20,40,1,1,1,10,12,15]; attrs int[]:=array[3,1,4,0,5,2,2,0,5,1,4,3,2,4,1];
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
 if p_action='equip' and p_item between 0 and 14 then
  if not (owned ? p_item::text) then
   price:=prices[p_item+1];
   if nova_internal.pet_lvl((h.pets->p_pet->>'xp')::bigint)<levels[p_item+1] then raise exception 'level';end if;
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
 for i in 0..14 loop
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
CREATE OR REPLACE FUNCTION public.pet_crypt_v1(p_pet text, p_move text, p_rev integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 u uuid:=auth.uid();h nova_internal.pet_home;b jsonb;d jsonb;c jsonb;base jsonb;
 marks int; extra int; block int;rev int;best int;wins int;t int;r int;hp int;foe int;charge int;intent int;atk int;hit int;loss int;state text;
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
  elsif foe=0 then r:=r+1;foe:=24+8*t+extra+10*(r-1);hp:=least(90,hp+8);
  end if;
 else raise exception 'invalid';end if;
 intent:=(array[5,9,20])[1+floor(random()*3)::int]+t+r-2;
 c:=jsonb_build_object('marks',marks,'block',block,'extra',extra,'state',state,'tier',t,'room',r,'hp',hp,'foe',foe,'charge',charge,'intent',intent,'atk',atk,'hit',hit,'loss',loss,'best',best,'wins',wins);
 base:=coalesce(d->'base24',d->'points','{}');
 d:=d||jsonb_build_object('crypt',c,'rev',rev+1,'base24',base);
 d:=d||jsonb_build_object('points',nova_internal.crypt_bonus(d,base));
 update nova_internal.pet_home set game=h.game||jsonb_build_object('collection24',b||jsonb_build_object(p_pet,d)) where viewer=u;
 return public.pet_quest('read');
end $function$
;
CREATE OR REPLACE FUNCTION public.pet_train_v1(p_pet text, p_stat integer, p_rank integer, p_price integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 u uuid:=auth.uid();
 price integer;
 h nova_internal.pet_home;
 book jsonb;
 skill jsonb;
begin
 if u is null then raise exception 'login';end if;
 if p_pet is null or p_stat is null or p_stat not between 0 and 6 or p_rank is null or p_rank not between 0 and 9 then raise exception 'invalid';end if;
 price:=(array[50,100,150,225,325,450,600,800,1050,1350])[p_rank+1];
 if p_price is distinct from price then raise exception 'price';end if;
 perform pg_advisory_xact_lock(hashtext('pts'||u::text));
 select * into h from nova_internal.pet_home where viewer=u for update;
 if not found or h.active is distinct from p_pet or h.pets->p_pet->>'xp' is null or h.game is null then raise exception 'pet';end if;
 if h.game->>'trip' is not null then raise exception 'fight';end if;
 book:=coalesce(h.game->'academy','{}'::jsonb);
 skill:=coalesce(book->p_pet,'{}'::jsonb);
 if coalesce((skill->>p_stat::text)::int,0)<>p_rank then raise exception 'stale';end if;
 if nova_internal.pet_lvl((h.pets->p_pet->>'xp')::bigint)<1+5*p_rank then raise exception 'level';end if;
 if coalesce(public.pts_balance(u),0)<price then raise exception 'funds';end if;
 insert into nova_internal.zc_adjust(viewer,zc,reason) values(u,-price,'Akademia Pets '||p_stat||' +'||(p_rank+1));
 update nova_internal.pet_home set game=h.game||jsonb_build_object('academy',book||jsonb_build_object(p_pet,skill||jsonb_build_object(p_stat::text,p_rank+1))) where viewer=u;
 return public.pet_quest('read');
end $function$
;