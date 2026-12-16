-- Tryshot 使用者測試資料庫
-- 用法：Supabase → SQL Editor → 整份貼上 → Run。重複執行不會清掉已有的資料。
--
-- 權限設計
--   受測者（網站訪客）只能呼叫 save_session 寫入自己的紀錄，讀不到也刪不掉任何資料。
--   只有登入 Supabase 後台的你，能在 Table Editor 看到 test_results。

-- 1. 資料表：一列是一位受測者的一次測試，V1、V2 共用
create table if not exists public.test_sessions (
  id         text primary key,
  write_key  uuid not null,                       -- 受測者瀏覽器產生的隨機碼，只有同一次測試能更新自己的紀錄
  data       jsonb not null,                      -- 完整紀錄，包含每一步操作
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. 開啟 RLS，不建立任何 policy：用 Publishable Key 無法直接讀寫這張表
alter table public.test_sessions enable row level security;
revoke all on public.test_sessions from anon, authenticated;

-- 3. 寫入函式：網站唯一能做的事
create or replace function public.save_session(p_key uuid, p_data jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_key is null or coalesce(p_data->>'id', '') !~ '^[A-Z0-9]{2,6}-V[12]-[a-z0-9]{6,12}$' then
    raise exception '紀錄編號格式不正確' using errcode = '22023';
  end if;
  if octet_length(p_data::text) > 300000 then
    raise exception '紀錄太大' using errcode = '22023';
  end if;

  insert into public.test_sessions as t (id, write_key, data)
  values (p_data->>'id', p_key, p_data)
  on conflict (id) do update
    set data = excluded.data, updated_at = now()
    where t.write_key = excluded.write_key;

  if not found then
    raise exception '不能修改別人的紀錄' using errcode = '42501';
  end if;
end;
$$;

revoke all on function public.save_session(uuid, jsonb) from public;
grant execute on function public.save_session(uuid, jsonb) to anon, authenticated;

-- 4. 結果表：把紀錄攤平，可以直接匯出 CSV
create or replace view public.test_results
with (security_invoker = on)
as
select
  data->>'version'                      as "版本",
  data->>'pid'                          as "測試編號",
  created_at at time zone 'Asia/Taipei' as "測試時間",
  data->>'device'                       as "裝置",
  (data->>'completed')::boolean         as "任務完成",
  (data->>'success')::boolean           as "任務正確",
  (data->>'durationSec')::numeric       as "完成時間_秒",
  (data->>'errors')::int                as "錯誤次數",
  (data->>'warnings')::int              as "不相容提示",
  (data->>'backs')::int                 as "返回次數",
  (data->>'clicks')::int                as "點擊數",
  data->>'longestView'                  as "停留最久的畫面",
  (data->'checks'->>'mount')::boolean   as "卡口正確",
  (data->'checks'->>'night')::boolean   as "適合夜景",
  (data->'checks'->>'start')::boolean   as "取件日正確",
  (data->'checks'->>'end')::boolean     as "歸還日正確",
  (data->'checks'->>'loc')::boolean     as "取件點正確",
  data->'final'->>'item'                as "預約器材",
  data->'final'->>'start'               as "取件日",
  data->'final'->>'end'                 as "歸還日",
  data->'final'->>'loc'                 as "取件點",
  (data->>'susScore')::numeric          as "SUS_網站問卷",
  (data->>'ueqPrag')::numeric           as "UEQS_實用_網站問卷",
  (data->>'ueqHed')::numeric            as "UEQS_享樂_網站問卷",
  data->>'hardest'                      as "最困難_網站問卷",
  id                                    as "紀錄編號"
from public.test_sessions
order by data->>'version', created_at;

revoke all on public.test_results from anon, authenticated;

-- 5. 讓 API 立刻認得新的函式
notify pgrst, 'reload schema';
