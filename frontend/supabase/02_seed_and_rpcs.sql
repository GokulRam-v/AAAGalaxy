-- AAA Galaxy — Seed Data, Secure RPCs & Storage Setup
-- Run this once in Supabase Dashboard -> SQL Editor -> New query
-- Safe to re-run (all inserts and policies are idempotent).

-- 1. Seed Products (7 catalog items matching frontend/src/lib/data.ts)
insert into public.products (
  slug,
  title,
  subtitle,
  wishlist_subtitle,
  category,
  price,
  rating,
  reviews_count,
  image_url,
  description,
  craftsmanship,
  is_active
)
values
  (
    'chandbali-kundan-earrings',
    'Chandbali Kundan Earrings',
    'Handcrafted Kundan',
    'Kundan & Pearl Drops — Bridal',
    'Kundan',
    3250,
    4.9,
    184,
    '/images/chandbali-kundan-earrings.png',
    'Ornate Chandbali Kundan earrings crafted with floral uncut polki tops, delicate pavé accents, luminous pearls, and peach-amber bead drops.',
    '{"base":"22K Gold Plated Brass","setting":"Uncut Kundan & Seed Pearls","finish":"Hand-Strung Amber Bead Drops"}'::jsonb,
    true
  ),
  (
    'galaxy-resin-set',
    'Galaxy Resin Set',
    'Handcrafted Resin',
    'Bespoke Resin — Keychains & Earrings',
    'Resin',
    1499,
    4.8,
    142,
    '/images/galaxy-resin-set.png',
    'Curated bespoke resin gift set featuring hand-poured floral, monogram, and botanical keepsakes sealed in crystal-clear archival epoxy with gold foil.',
    '{"base":"Crystal Archival Epoxy Resin","setting":"24K Gold Leaf & Botanicals","finish":"Mirror-Glaze Hand Polish"}'::jsonb,
    true
  ),
  (
    'midnight-galaxy-clock',
    'Midnight Galaxy Clock',
    'Handcrafted Resin',
    'Resin & Gold Leaf — 12 inch',
    'Decor',
    3499,
    4.9,
    215,
    '/images/midnight-clock-home.jpg',
    'Statement 12-inch obsidian resin wall timepiece swirled with champagne gold leaf, cosmic metallic veining, and brushed brass Roman numerals.',
    '{"base":"Tempered Hardwood & Resin","setting":"Champagne Gold Leaf Veining","finish":"Silent Sweep Quartz Movement"}'::jsonb,
    true
  ),
  (
    'royal-noor-choker',
    'Royal Noor Choker',
    '22k Gold Plated Kundan',
    'Kundan & Pearl — Bridal',
    'Bridal',
    5899,
    4.9,
    276,
    '/images/royal-noor-choker-home.jpg',
    'Regal bridal Kundan choker set in antique champagne gold with multi-tier pearl drops, handcrafted by heritage karigars for grand celebrations.',
    '{"base":"22K Gold Plated Brass","setting":"Heritage Polki & Seed Pearls","finish":"Adjustable Silk Dori Tie"}'::jsonb,
    true
  ),
  (
    'maharani-kundan-choker',
    'Maharani Kundan Choker',
    'Ruby-Pink Stones & Gold Chain',
    'Uncut Kundan & Ruby — Choker',
    'Kundan',
    3499,
    4.9,
    320,
    '/images/maharani-choker-detail.jpg',
    'Handcrafted Kundan medallion choker featuring luminous uncut stones, vibrant ruby-pink accents, and an adjustable 22K gold-plated link chain.',
    '{"base":"22K Gold Plated Brass","setting":"Uncut Kundan & Ruby Stones","finish":"Adjustable Link Chain"}'::jsonb,
    true
  ),
  (
    'maharani-kundan-bracelet',
    'Maharani Kundan Bracelet',
    'Ruby-Pink Stones & Link Chain',
    'Kundan Medallion — Bracelet',
    'Kundan',
    2499,
    4.8,
    196,
    '/images/maharani-kundan-bracelet.png',
    'Signature circular Kundan medallion bracelet flanked by floral ruby-pink stone motifs on an adjustable 22K gold-plated curb chain.',
    '{"base":"22K Gold Plated Brass","setting":"Uncut Kundan & Ruby Petals","finish":"Adjustable Lobster Clasp"}'::jsonb,
    true
  ),
  (
    'emerald-platter-set',
    'Emerald Platter Set',
    'Handcrafted Resin — Set of 2',
    'Handcrafted Resin — Set of 2',
    'Decor',
    2199,
    4.7,
    98,
    '/images/wishlist-emerald-platter.jpg',
    'Bespoke emerald green resin serving platter and matching coaster trio finished with organic marble veining and hand-gilded champagne rims.',
    '{"base":"Heat-Resistant Epoxy Resin","setting":"Emerald Pigment & Marble Swirl","finish":"Hand-Gilded Champagne Rim"}'::jsonb,
    true
  )
on conflict (slug) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  wishlist_subtitle = excluded.wishlist_subtitle,
  category = excluded.category,
  price = excluded.price,
  rating = excluded.rating,
  reviews_count = excluded.reviews_count,
  image_url = excluded.image_url,
  description = excluded.description,
  craftsmanship = excluded.craftsmanship,
  is_active = excluded.is_active;

-- 2. Seed Collections (4 curated categories)
insert into public.collections (
  slug,
  title,
  description,
  price,
  rating,
  image_url,
  category,
  product_slug,
  sort_order
)
values
  (
    'resin-studio',
    'Resin Studio',
    'Obsidian & champagne gold celestial timepieces',
    1499,
    4.8,
    '/images/discover-resin-studio.jpg',
    'Resin',
    'galaxy-resin-set',
    1
  ),
  (
    'royal-kundan',
    'Royal Kundan',
    'Uncut polki & antique gold heritage chokers',
    5899,
    4.9,
    '/images/discover-royal-kundan.jpg',
    'Kundan',
    'royal-noor-choker',
    2
  ),
  (
    'bridal-edit',
    'Bridal Edit',
    'Filigree jhumkas & ceremonial heirloom sets',
    3250,
    4.9,
    '/images/discover-bridal-edit.jpg',
    'Bridal',
    'chandbali-kundan-earrings',
    3
  ),
  (
    'dining-decor',
    'Dining & Decor',
    'Gilded emerald resin platters & table accents',
    2199,
    4.7,
    '/images/discover-dining-decor.jpg',
    'Decor',
    'emerald-platter-set',
    4
  )
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  price = excluded.price,
  rating = excluded.rating,
  image_url = excluded.image_url,
  category = excluded.category,
  product_slug = excluded.product_slug,
  sort_order = excluded.sort_order;

-- 3. Ensure Loyalty Rewards are seeded
insert into public.loyalty_rewards (slug, title, points_cost, sort_order)
values
  ('free-delivery', 'Free delivery', 500, 1),
  ('free-keychain', 'Get keychain free', 1000, 2),
  ('free-earring', 'Get a free Earring', 1500, 3)
on conflict (slug) do update set
  title = excluded.title,
  points_cost = excluded.points_cost,
  sort_order = excluded.sort_order;

-- 4. Allow signed-in users to initialize their own profile row if needed
drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = id);

-- 5. Keep handle_new_user() synced with shipping address & avatar metadata
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  raw_name text;
  first_name text;
  generated_member_id text;
begin
  raw_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    split_part(coalesce(new.email, 'Member'), '@', 1)
  );
  first_name := split_part(raw_name, ' ', 1);
  generated_member_id := 'AAA-' || floor(1000 + random() * 8999)::int || '-' || floor(100 + random() * 899)::int;

  insert into public.profiles (
    id,
    full_name,
    display_name,
    email,
    email_verified,
    phone,
    shipping_address_line,
    shipping_city_pin,
    avatar_url,
    member_id
  )
  values (
    new.id,
    raw_name,
    first_name,
    coalesce(new.email, ''),
    (new.email_confirmed_at is not null or coalesce((new.raw_user_meta_data ->> 'email_verified')::boolean, false)),
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    coalesce(new.raw_user_meta_data ->> 'shipping_address_line', ''),
    coalesce(new.raw_user_meta_data ->> 'shipping_city_pin', ''),
    coalesce(nullif(new.raw_user_meta_data ->> 'avatar_url', ''), '/images/logo-a.png'),
    generated_member_id
  )
  on conflict (id) do nothing;

  insert into public.loyalty_accounts (user_id, stamps, points)
  values (new.id, 1, 250)
  on conflict (user_id) do nothing;

  if not exists (
    select 1 from public.points_ledger
    where user_id = new.id and title = 'Royal Member Welcome Bonus'
  ) then
    insert into public.points_ledger (user_id, title, points)
    values (new.id, 'Royal Member Welcome Bonus', 250);
  end if;

  return new;
end;
$$;

-- 6. Atomic Checkout RPC (computes totals from DB prices, creates order, awards stamp & points)
create or replace function public.place_order(
  p_items jsonb,
  p_promo_code text default null,
  p_payment_method text default 'UPI / Visa •••• 4242',
  p_shipping_name text default null,
  p_shipping_address text default null,
  p_clear_cart boolean default true
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_item jsonb;
  v_slug text;
  v_qty integer;
  v_product record;
  v_subtotal integer := 0;
  v_discount integer := 0;
  v_total_paid integer := 0;
  v_items_count integer := 0;
  v_summary_parts text[] := '{}';
  v_promo text := nullif(upper(trim(coalesce(p_promo_code, ''))), '');
  v_order_number text;
  v_order_id uuid;
  v_earned_points integer;
  v_shipping_name text;
  v_shipping_address text;
  v_loyalty record;
  v_new_stamps integer;
  v_new_points integer;
begin
  if v_user_id is null then
    raise exception 'Authentication required to place an order';
  end if;

  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'Order must include at least one item';
  end if;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    v_slug := trim(coalesce(v_item ->> 'slug', ''));
    v_qty := coalesce((v_item ->> 'quantity')::integer, 0);

    if v_slug = '' or v_qty <= 0 then
      raise exception 'Invalid order item payload';
    end if;

    select id, slug, title, subtitle, price, image_url
    into v_product
    from public.products
    where slug = v_slug and is_active = true;

    if not found then
      raise exception 'Product not found: %', v_slug;
    end if;

    v_subtotal := v_subtotal + (v_product.price * v_qty);
    v_items_count := v_items_count + v_qty;
    v_summary_parts := array_append(v_summary_parts, v_product.title);
  end loop;

  if v_promo in ('ROYAL10', 'GALAXY10') then
    v_discount := round(v_subtotal * 0.10)::integer;
  end if;

  v_total_paid := greatest(0, v_subtotal - v_discount);
  v_earned_points := greatest(100, round(v_total_paid / 10.0)::integer);

  select
    coalesce(nullif(trim(p_shipping_name), ''), nullif(trim(full_name), ''), 'Royal Member'),
    coalesce(
      nullif(trim(p_shipping_address), ''),
      nullif(trim(concat_ws(', ', nullif(shipping_address_line, ''), nullif(shipping_city_pin, ''))), ''),
      'Address pending'
    )
  into v_shipping_name, v_shipping_address
  from public.profiles
  where id = v_user_id;

  v_shipping_name := coalesce(v_shipping_name, nullif(trim(p_shipping_name), ''), 'Royal Member');
  v_shipping_address := coalesce(v_shipping_address, nullif(trim(p_shipping_address), ''), 'Address pending');

  loop
    v_order_number := '#AAA-' || floor(85000 + random() * 14999)::int;
    exit when not exists (select 1 from public.orders where order_number = v_order_number);
  end loop;

  insert into public.orders (
    order_number,
    user_id,
    status,
    items_count,
    items_summary,
    subtotal,
    discount_amount,
    total_paid,
    promo_code,
    stamp_earned,
    payment_method,
    shipping_name,
    shipping_address
  )
  values (
    v_order_number,
    v_user_id,
    'Preparing',
    v_items_count,
    array_to_string(v_summary_parts, ', '),
    v_subtotal,
    v_discount,
    v_total_paid,
    v_promo,
    true,
    coalesce(nullif(trim(p_payment_method), ''), 'UPI / Visa •••• 4242'),
    v_shipping_name,
    v_shipping_address
  )
  returning id into v_order_id;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    v_slug := trim(v_item ->> 'slug');
    v_qty := (v_item ->> 'quantity')::integer;

    select id, slug, title, subtitle, price, image_url
    into v_product
    from public.products
    where slug = v_slug and is_active = true;

    insert into public.order_items (
      order_id, product_id, product_slug, title, subtitle, unit_price, quantity, image_url
    )
    values (
      v_order_id, v_product.id, v_product.slug, v_product.title, v_product.subtitle, v_product.price, v_qty, v_product.image_url
    );
  end loop;

  if p_clear_cart then
    delete from public.cart_items where user_id = v_user_id;
  end if;

  insert into public.loyalty_accounts (user_id, stamps, points)
  values (v_user_id, 0, 0)
  on conflict (user_id) do nothing;

  select * into v_loyalty
  from public.loyalty_accounts
  where user_id = v_user_id
  for update;

  v_new_stamps := least(10, v_loyalty.stamps + 1);
  v_new_points := v_loyalty.points + v_earned_points;

  update public.loyalty_accounts
  set stamps = v_new_stamps,
      points = v_new_points,
      updated_at = now()
  where user_id = v_user_id;

  insert into public.points_ledger (user_id, title, points, order_id)
  values (v_user_id, 'Order ' || v_order_number || ' Purchase', v_earned_points, v_order_id);

  return jsonb_build_object(
    'order', jsonb_build_object(
      'dbId', v_order_id,
      'id', v_order_number,
      'dateLabel', 'Today',
      'status', 'Preparing',
      'itemsCount', v_items_count,
      'itemsSummary', array_to_string(v_summary_parts, ', '),
      'totalPaid', v_total_paid,
      'stampEarned', true,
      'paymentMethod', coalesce(nullif(trim(p_payment_method), ''), 'UPI / Visa •••• 4242'),
      'shippingName', v_shipping_name,
      'shippingAddress', v_shipping_address
    ),
    'stamps', v_new_stamps,
    'points', v_new_points,
    'earnedPoints', v_earned_points
  );
end;
$$;

grant execute on function public.place_order(jsonb, text, text, text, text, boolean) to authenticated;

-- 7. Atomic Loyalty Reward Redemption RPC
create or replace function public.redeem_loyalty_reward(
  p_reward_slug text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_reward record;
  v_loyalty record;
  v_new_points integer;
  v_redemption_id uuid;
  v_ledger_id uuid;
begin
  if v_user_id is null then
    raise exception 'Authentication required to redeem rewards';
  end if;

  select * into v_reward
  from public.loyalty_rewards
  where slug = trim(p_reward_slug) and is_active = true;

  if not found then
    raise exception 'Reward not found or inactive';
  end if;

  if exists (
    select 1
    from public.reward_redemptions
    where user_id = v_user_id
      and reward_id = v_reward.id
      and status in ('claimed', 'applied', 'fulfilled')
  ) then
    raise exception 'Reward already claimed';
  end if;

  insert into public.loyalty_accounts (user_id, stamps, points)
  values (v_user_id, 0, 0)
  on conflict (user_id) do nothing;

  select * into v_loyalty
  from public.loyalty_accounts
  where user_id = v_user_id
  for update;

  if v_loyalty.points < v_reward.points_cost then
    raise exception 'Insufficient points balance';
  end if;

  v_new_points := v_loyalty.points - v_reward.points_cost;

  update public.loyalty_accounts
  set points = v_new_points,
      updated_at = now()
  where user_id = v_user_id;

  insert into public.reward_redemptions (user_id, reward_id, points_spent, status)
  values (v_user_id, v_reward.id, v_reward.points_cost, 'claimed')
  returning id into v_redemption_id;

  insert into public.points_ledger (user_id, title, points, redemption_id)
  values (v_user_id, 'Redeemed: ' || v_reward.title, -v_reward.points_cost, v_redemption_id)
  returning id into v_ledger_id;

  return jsonb_build_object(
    'rewardSlug', v_reward.slug,
    'rewardTitle', v_reward.title,
    'pointsCost', v_reward.points_cost,
    'points', v_new_points,
    'ledgerEntry', jsonb_build_object(
      'id', v_ledger_id,
      'title', 'Redeemed: ' || v_reward.title,
      'date', 'Today',
      'points', -v_reward.points_cost
    )
  );
end;
$$;

grant execute on function public.redeem_loyalty_reward(text) to authenticated;

-- 8. Optional Storage Bucket for User Profile Avatars
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

drop policy if exists "Avatar images are publicly accessible" on storage.objects;
create policy "Avatar images are publicly accessible"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'avatars');

drop policy if exists "Users can upload own avatar" on storage.objects;
create policy "Users can upload own avatar"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can update own avatar" on storage.objects;
create policy "Users can update own avatar"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
