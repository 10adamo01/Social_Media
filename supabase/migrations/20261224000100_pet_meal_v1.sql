-- Single-use meals share the existing potion channels. No inventory migration.
create function public.pet_meal_v1(kind integer, revision bigint, expected_price integer)
returns jsonb language plpgsql security definer set search_path = '' as $meal$
declare
  u uuid := auth.uid();
  price integer;
  g jsonb;
  w jsonb;
  buffs jsonb;
  t bigint;
  funds bigint;
begin
  if u is null then raise exception 'login'; end if;
  if kind is null or kind not between 7 and 10 then raise exception 'invalid'; end if;
  price := (array[35,65,75,90])[kind-6];
  if expected_price is distinct from price then raise exception 'price'; end if;
  perform pg_advisory_xact_lock(hashtext('pts'||u::text));
  select game into g from nova_internal.pet_home where viewer=u and active is not null for update;
  if g is null then raise exception 'starter'; end if;
  if g->>'trip' is not null then raise exception 'fight'; end if;
  w := coalesce(g->'work','{}'::jsonb);
  if revision is distinct from coalesce((w->>'rev')::bigint,0) then raise exception 'stale'; end if;
  t := floor(extract(epoch from clock_timestamp()));
  buffs := coalesce(w->'buff','{}'::jsonb);
  if (buffs->>kind::text)::bigint > t then raise exception 'active'; end if;
  funds := public.pts_balance(u);
  if funds is null or funds < price then raise exception 'funds'; end if;
  w := w || jsonb_build_object('rev',revision+1,'buff',buffs||jsonb_build_object(kind::text,t+180),
      'meals',coalesce(w->'meals','{}'::jsonb)||jsonb_build_object(kind::text,t+180));
  insert into nova_internal.zc_adjust(viewer,zc,reason) values(u,-price,'Posiłek Pets '||kind);
  update nova_internal.pet_home set game=g||jsonb_build_object('work',w) where viewer=u;
  return jsonb_build_object('work',w,'balance',funds-price,'clock',t);
end
$meal$;
revoke all on function public.pet_meal_v1(integer,bigint,integer) from public, anon, authenticated;
grant execute on function public.pet_meal_v1(integer,bigint,integer) to authenticated;
