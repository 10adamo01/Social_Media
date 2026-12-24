create function nova_internal.crypt_bonus(d jsonb,base jsonb)
returns jsonb language sql immutable set search_path='' as $b$
 select base||jsonb_build_object(
 '0',coalesce((base->>'0')::int,0)+case when d->'owned' ? '7' then least(3,coalesce((d#>>'{crypt,best}')::int,0)) else 0 end,
 '5',coalesce((base->>'5')::int,0)+case when d->'owned' ? '8' then least(3,coalesce((d#>>'{crypt,wins}')::int,0)/3) else 0 end)
$b$;
revoke all on function nova_internal.crypt_bonus(jsonb,jsonb) from public,anon,authenticated;
do $patch$
declare f regprocedure;src text;patched text;
begin
 select oid::regprocedure into strict f from pg_proc where pronamespace='public'::regnamespace and proname='pet_collection_v1' and md5(prosrc)='0213a6910a246b498249ad8c036eac8b';
 src:=pg_get_functiondef(f);
 patched:=replace(src,$a$'points',points);$a$,$z$'points',nova_internal.crypt_bonus(d||jsonb_build_object('owned',owned),points),'base24',points);$z$);
 if patched=src then raise exception 'collection mismatch';end if;
 execute patched;
end $patch$;
create function public.pet_crypt_v1(p_pet text,p_move text,p_rev int)
returns jsonb language plpgsql security definer set search_path='' as $c$
declare
 u uuid:=auth.uid();h nova_internal.pet_home;b jsonb;d jsonb;c jsonb;base jsonb;
 rev int;best int;wins int;t int;r int;hp int;foe int;charge int;intent int;atk int;hit int;loss int;state text;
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
 state:=coalesce(c->>'state','idle');
 if p_move in ('1','2','3') and state<>'run' then
  t:=p_move::int;
  if best+1<t or nova_internal.pet_lvl((h.pets->p_pet->>'xp')::bigint)<(array[1,15,30])[t] then raise exception 'level';end if;
  atk:=12+least(9,nova_internal.pet_power(public.pet_card(u))/350);
  hp:=90;foe:=24+8*t;r:=1;charge:=0;state:='run';hit:=0;loss:=0;
 elsif state='run' and p_move in ('strike','guard','burst','leave') then
  t:=(c->>'tier')::int;r:=(c->>'room')::int;hp:=(c->>'hp')::int;foe:=(c->>'foe')::int;
  charge:=(c->>'charge')::int;intent:=(c->>'intent')::int;atk:=(c->>'atk')::int;
  if p_move='burst' and charge<2 then raise exception 'charge';end if;
  hit:=case p_move when 'strike' then atk when 'burst' then 3*atk else 0 end;
  charge:=case when p_move='burst' then 0 when p_move='guard' and intent<15 then charge else least(2,charge+1) end;
  foe:=greatest(0,foe-hit);
  loss:=case when foe=0 or p_move='leave' then 0 when p_move='guard' then 1 else intent end;
  hp:=greatest(0,hp-loss);
  if p_move='leave' or hp=0 then state:='lost';
  elsif foe=0 and r=3 then state:='won';best:=greatest(best,t);wins:=wins+1;
  elsif foe=0 then r:=r+1;foe:=24+8*t+10*(r-1);hp:=least(90,hp+8);
  end if;
 else raise exception 'invalid';end if;
 intent:=(array[5,9,20])[1+floor(random()*3)::int]+t+r-2;
 c:=jsonb_build_object('state',state,'tier',t,'room',r,'hp',hp,'foe',foe,'charge',charge,'intent',intent,'atk',atk,'hit',hit,'loss',loss,'best',best,'wins',wins);
 base:=coalesce(d->'base24',d->'points','{}');
 d:=d||jsonb_build_object('crypt',c,'rev',rev+1,'base24',base);
 d:=d||jsonb_build_object('points',nova_internal.crypt_bonus(d,base));
 update nova_internal.pet_home set game=h.game||jsonb_build_object('collection24',b||jsonb_build_object(p_pet,d)) where viewer=u;
 return public.pet_quest('read');
end $c$;
revoke all on function public.pet_crypt_v1(text,text,int) from public,anon;
grant execute on function public.pet_crypt_v1(text,text,int) to authenticated;