begin;
create temp table pet_home(viewer uuid,active text,pets jsonb,game jsonb);
create temp table zc_adjust(viewer uuid,zc int,reason text);
insert into pg_temp.pet_home values('00000000-0000-0000-0000-000000000001','cat','{"cat":{"xp":0},"dog":{"xp":80000}}','{"forge":{"0":15},"gems":{"0":6}}');
create function pg_temp.pet_train_v1(p_pet text,p_stat integer,p_rank integer,p_price integer)
returns jsonb language plpgsql security definer set search_path='' as $train$
declare
 u uuid:='00000000-0000-0000-0000-000000000001';
 price integer;
 h pg_temp.pet_home;
 book jsonb;
 skill jsonb;
begin
 if u is null then raise exception 'login';end if;
 if p_pet is null or p_stat is null or p_stat not between 0 and 6 or p_rank is null or p_rank not between 0 and 9 then raise exception 'invalid';end if;
 price:=(array[50,100,175,275,425,650,950,1400,2100,3000])[p_rank+1];
 if p_price is distinct from price then raise exception 'price';end if;
 perform pg_advisory_xact_lock(hashtext('pts'||u::text));
 select * into h from pg_temp.pet_home where viewer=u for update;
 if not found or h.active is distinct from p_pet or h.pets->p_pet->>'xp' is null or h.game is null then raise exception 'pet';end if;
 if h.game->>'trip' is not null then raise exception 'fight';end if;
 book:=coalesce(h.game->'academy','{}'::jsonb);
 skill:=coalesce(book->p_pet,'{}'::jsonb);
 if coalesce((skill->>p_stat::text)::int,0)<>p_rank then raise exception 'stale';end if;
 if nova_internal.pet_lvl((h.pets->p_pet->>'xp')::bigint)<1+5*p_rank then raise exception 'level';end if;
 if coalesce((select sum(zc) from pg_temp.zc_adjust),0)<price then raise exception 'funds';end if;
 insert into pg_temp.zc_adjust(viewer,zc,reason) values(u,-price,'Akademia Pets '||p_stat||' +'||(p_rank+1));
 update pg_temp.pet_home set game=h.game||jsonb_build_object('academy',book||jsonb_build_object(p_pet,skill||jsonb_build_object(p_stat::text,p_rank+1))) where viewer=u;
 return (select game from pg_temp.pet_home);
end $train$;

do $t$
begin
begin perform pg_temp.pet_train_v1('cat',0,0,50);raise exception 'wrong';exception when others then if sqlerrm<>'funds' then raise;end if;end;
begin perform pg_temp.pet_train_v1('cat',0,1,100);raise exception 'wrong';exception when others then if sqlerrm<>'stale' then raise;end if;end;
begin perform pg_temp.pet_train_v1('dog',1,0,50);raise exception 'wrong';exception when others then if sqlerrm<>'pet' then raise;end if;end;
begin perform pg_temp.pet_train_v1('cat',0,0,0);raise exception 'wrong';exception when others then if sqlerrm<>'price' then raise;end if;end;
begin perform pg_temp.pet_train_v1('cat',7,0,50);raise exception 'wrong';exception when others then if sqlerrm<>'invalid' then raise;end if;end;
begin perform pg_temp.pet_train_v1('cat',1,10,50);raise exception 'wrong';exception when others then if sqlerrm<>'invalid' then raise;end if;end;
insert into pg_temp.zc_adjust(zc) values(100000);
perform pg_temp.pet_train_v1('cat',0,0,50);
begin perform pg_temp.pet_train_v1('cat',0,1,100);raise exception 'wrong';exception when others then if sqlerrm<>'level' then raise;end if;end;
update pg_temp.pet_home set active='dog';
for k in 0..6 loop for i in 0..9 loop perform pg_temp.pet_train_v1('dog',k,i,(array[50,100,175,275,425,650,950,1400,2100,3000])[i+1]);end loop;end loop;
end $t$;
select game,(select sum(zc) from pg_temp.zc_adjust) balance from pg_temp.pet_home;rollback;