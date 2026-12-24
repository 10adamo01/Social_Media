-- Keep normal forge levels, recipes and achievements independent from gems.
do $upgrade$
declare f regprocedure; src text; patched text;
begin
 select oid::regprocedure into strict f from pg_proc where pronamespace='public'::regnamespace and proname='pet_quest' and md5(prosrc)='51226be416315db189faaf059400bf42';
 src:=pg_get_functiondef(f);
 patched:=replace(src,$a$coalesce((g->'forge'->>item::text)::int,0)$a$,$b$coalesce((g->'forge'->>item::text)::int,0)+coalesce((g->'gems'->>item::text)::int,0)$b$);
 if patched=src then raise exception 'quest mismatch'; end if;
 execute patched;
 select oid::regprocedure into strict f from pg_proc where pronamespace='public'::regnamespace and proname='pet_card' and md5(prosrc)='cc84bf1e29bfd775cd34de82a0ac7174';
 src:=pg_get_functiondef(f);
 patched:=replace(src,$a$coalesce(game->'forge'->value,'0'::jsonb)$a$,$b$coalesce((game->'forge'->>value)::int,0)+coalesce((game->'gems'->>value)::int,0)$b$);
 if patched=src then raise exception 'card mismatch'; end if;
 patched:=replace(patched,$a$'wins',game->'wins',$a$,$b$'gems',(select coalesce(jsonb_object_agg(value,game->'gems'->value),'{}') from jsonb_each_text(coalesce(game->'gear','{}')) where game->'gems'->value is not null),'wins',game->'wins',$b$);
 execute patched;
end $upgrade$;

create function public.pet_gem_v1(item_id integer, old_rank integer, expected_price integer)
returns jsonb language plpgsql security definer set search_path='' as $gem$
declare
 u uuid:=auth.uid();
 price integer;
 g jsonb;
 gems jsonb;
begin
 if u is null then raise exception 'login'; end if;
 if item_id is null or item_id not between 0 and 179 or old_rank is null or old_rank not between 0 and 5 then raise exception 'invalid';end if;
 price:=(array[100,250,600,1500,3500,8000])[old_rank+1];
 if expected_price is distinct from price then raise exception 'price';end if;
 perform pg_advisory_xact_lock(hashtext('pts'||u::text));
 select game into g from nova_internal.pet_home where viewer=u and active is not null for update;
 if g is null or coalesce((g->'bag'->>item_id::text)::int,0)<1 then raise exception 'missing';end if;
 if g->>'trip' is not null then raise exception 'fight';end if;
 gems:=coalesce(g->'gems','{}'::jsonb);
 if coalesce((gems->>item_id::text)::int,0)<>old_rank then raise exception 'stale';end if;
 if coalesce(public.pts_balance(u),0)<price then raise exception 'funds';end if;
 insert into nova_internal.zc_adjust(viewer,zc,reason) values(u,-price,'Klejnot Pets '||item_id||' +'||(old_rank+1));
 update nova_internal.pet_home set game=g||jsonb_build_object('gems',gems||jsonb_build_object(item_id::text,old_rank+1)) where viewer=u;
 return public.pet_quest('read');
end $gem$;
revoke all on function public.pet_gem_v1(integer,integer,integer) from public,anon,authenticated;
grant execute on function public.pet_gem_v1(integer,integer,integer) to authenticated;