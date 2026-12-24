-- Add pet-specific points after set multipliers. Existing gear / gem values stay unchanged.
do $upgrade$
declare f regprocedure; src text; patched text;
begin
 select oid::regprocedure into strict f from pg_proc where pronamespace='public'::regnamespace and proname='pet_quest' and md5(prosrc)='da63b758bdb3dd47cc39ea8ff25e09e9';
 src:=pg_get_functiondef(f);
 patched:=replace(src,$old$end loop;end if;
n:=null;
if op in ('forge','salvage')$old$,$new$end loop;end if;
for slot in 1..6 loop
 stats[slot]:=stats[slot]+coalesce((g->'academy'->h.active->>(slot-1)::text)::int,0);
end loop;
n:=null;
if op in ('forge','salvage')$new$);
 if patched=src then raise exception 'pet_quest mismatch'; end if;
 src:=patched;
 patched:=replace(src,$old$then 1.25 else 1 end)*(1+0.25*greatest(0,v-1))*mul)::int$old$,$new$then 1.25 else 1 end)*(1+0.02*coalesce((g->'academy'->h.active->>'6')::int,0))*(1+0.25*greatest(0,v-1))*mul)::int$new$);
 if patched=src then raise exception 'pet_quest mismatch'; end if;
 src:=patched;
 execute src;
 select oid::regprocedure into strict f from pg_proc where pronamespace='public'::regnamespace and proname='pet_card' and md5(prosrc)='b84bbd822edea8d605392f1d835d2a75';
 src:=pg_get_functiondef(f);
 patched:=replace(src,$old$'active',active,'pet',pets->active$old$,$new$'active',active,'training',coalesce(game->'academy'->active,'{}'::jsonb),'pet',pets->active$new$);
 if patched=src then raise exception 'pet_card mismatch'; end if;
 src:=patched;
 execute src;
 select oid::regprocedure into strict f from pg_proc where pronamespace='nova_internal'::regnamespace and proname='pet_power' and md5(prosrc)='feac41ac2664f61ea077905391298efe';
 src:=pg_get_functiondef(f);
 patched:=replace(src,$old$return p+12*s;$old$,$new$for v in 0..5 loop s:=s+coalesce((c->'training'->>v::text)::int,0);end loop;
 return p+12*s;$new$);
 if patched=src then raise exception 'pet_power mismatch'; end if;
 src:=patched;
 execute src;
 select oid::regprocedure into strict f from pg_proc where pronamespace='nova_internal'::regnamespace and proname='duel_fight' and md5(prosrc)='7bb0b52f8eb3daaa8c83aa66e5ead83a';
 src:=pg_get_functiondef(f);
 patched:=replace(src,$old$lv:=nova_internal.pet_lvl$old$,$new$for v in 1..6 loop s[v]:=s[v]+coalesce((c->'training'->>(v-1)::text)::int,0);end loop;
 lv:=nova_internal.pet_lvl$new$);
 if patched=src then raise exception 'duel_fight mismatch'; end if;
 src:=patched;
 execute src;
end $upgrade$;

create function public.pet_train_v1(p_pet text,p_stat integer,p_rank integer,p_price integer)
returns jsonb language plpgsql security definer set search_path='' as $train$
declare
 u uuid:=auth.uid();
 price integer;
 h nova_internal.pet_home;
 book jsonb;
 skill jsonb;
begin
 if u is null then raise exception 'login';end if;
 if p_pet is null or p_stat is null or p_stat not between 0 and 6 or p_rank is null or p_rank not between 0 and 9 then raise exception 'invalid';end if;
 price:=(array[50,100,175,275,425,650,950,1400,2100,3000])[p_rank+1];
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
end $train$;
revoke all on function public.pet_train_v1(text,integer,integer,integer) from public,anon,authenticated;
grant execute on function public.pet_train_v1(text,integer,integer,integer) to authenticated;