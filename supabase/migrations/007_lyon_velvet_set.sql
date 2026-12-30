-- 30 Dec 2026: the Lyon set goes on the site: a velvet shirt with knot buttons and wide-leg velvet pants, 429 SAR, one piece.
-- Money is in halalas.

insert into public.products (sku, set_key, name_ar, color_ar, price, stock) values
  ('lyon-chestnut', 'lyon', 'طقم ليون', 'كستنائي', 42900, 1)
on conflict (sku) do nothing;
