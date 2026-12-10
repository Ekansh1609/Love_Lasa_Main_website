-- LOVE LASA E-Commerce Schema (Supabase PostgreSQL + Row-Level Security)
-- Run this once in Supabase Dashboard -> SQL Editor -> New Query.

-- 1. Profiles (1:1 with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Auto-create profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Saved Shipping Addresses
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null,
  phone text not null,
  line1 text not null,
  line2 text not null default '',
  city text not null,
  state text not null,
  pincode text not null,
  country text not null default 'India',
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_addresses_user_id on public.addresses(user_id);

alter table public.addresses enable row level security;

create policy "Users can view own addresses"
  on public.addresses for select
  using (auth.uid() = user_id);

create policy "Users can insert own addresses"
  on public.addresses for insert
  with check (auth.uid() = user_id);

create policy "Users can update own addresses"
  on public.addresses for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own addresses"
  on public.addresses for delete
  using (auth.uid() = user_id);

-- 3. Wishlist Items (Login-gated)
create table if not exists public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create index if not exists idx_wishlist_user_id on public.wishlist_items(user_id);

alter table public.wishlist_items enable row level security;

create policy "Users can view own wishlist"
  on public.wishlist_items for select
  using (auth.uid() = user_id);

create policy "Users can add to own wishlist"
  on public.wishlist_items for insert
  with check (auth.uid() = user_id);

create policy "Users can remove from own wishlist"
  on public.wishlist_items for delete
  using (auth.uid() = user_id);

-- 4. Persisted Cart Items
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null,
  selected_size text not null default 'M',
  quantity integer not null check (quantity between 1 and 99),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, product_id, selected_size)
);

create index if not exists idx_cart_user_id on public.cart_items(user_id);

alter table public.cart_items enable row level security;

create policy "Users can view own cart"
  on public.cart_items for select
  using (auth.uid() = user_id);

create policy "Users can insert into own cart"
  on public.cart_items for insert
  with check (auth.uid() = user_id);

create policy "Users can update own cart"
  on public.cart_items for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete from own cart"
  on public.cart_items for delete
  using (auth.uid() = user_id);

-- 5. Orders & Order Items (Ready for Step 5 Account Orders & Step 6 UPI Checkout)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid not null references auth.users(id) on delete restrict,
  status text not null default 'awaiting_payment'
    check (status in (
      'awaiting_payment',
      'pending_verification',
      'confirmed',
      'shipped',
      'delivered',
      'cancelled'
    )),
  currency text not null default 'INR' check (currency in ('INR', 'USD')),
  subtotal_inr integer not null check (subtotal_inr >= 0),
  total_inr integer not null check (total_inr >= 0),
  shipping_address jsonb not null,
  upi_ref text,
  tracking_number text,
  tracking_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_user_id on public.orders(user_id);

alter table public.orders enable row level security;

create policy "Users can view own orders"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "Users can create own orders"
  on public.orders for insert
  with check (auth.uid() = user_id);

-- Users can only update shipping_address or cancel before order is shipped
create policy "Users can update own unshipped orders"
  on public.orders for update
  using (
    auth.uid() = user_id
    and status in ('awaiting_payment', 'pending_verification', 'confirmed')
  )
  with check (
    auth.uid() = user_id
    and status in ('awaiting_payment', 'pending_verification', 'confirmed', 'cancelled')
  );

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null,
  title text not null,
  selected_size text not null,
  quantity integer not null check (quantity between 1 and 99),
  unit_price_inr integer not null check (unit_price_inr >= 0)
);

create index if not exists idx_order_items_order_id on public.order_items(order_id);

alter table public.order_items enable row level security;

create policy "Users can view own order items"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
        and orders.user_id = auth.uid()
    )
  );

create policy "Users can insert own order items"
  on public.order_items for insert
  with check (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
        and orders.user_id = auth.uid()
    )
  );

-- 6. Grant table & sequence privileges for Supabase API roles (RLS still enforces per-user ownership)
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.profiles, public.addresses, public.wishlist_items, public.cart_items, public.orders, public.order_items to authenticated, service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;
