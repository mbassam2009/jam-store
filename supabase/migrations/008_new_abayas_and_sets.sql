-- 30 Dec 2026: four new velvet abayas and seven new two-piece sets go on the site, one piece each.
-- Velvet abayas 647 SAR. Velvet and patterned sets 429 SAR. Chamois sets 399 SAR. Money is in halalas.
-- The new abayas have no style number yet, so name_ar carries the design name instead.

insert into public.products (sku, set_key, name_ar, color_ar, price, stock) values
  ('velvet-mauve-lace',   'velvet', 'عباية مخمل Mauve Lace',   'موف بدانتيل',        64700, 1),
  ('velvet-gold-chevron', 'velvet', 'عباية مخمل Gold Chevron', 'أسود بحواف ذهبية',   64700, 1),
  ('velvet-sage-lace',    'velvet', 'عباية مخمل Sage Lace',    'أخضر فاتح بدانتيل',  64700, 1),
  ('velvet-eclipse-lace', 'velvet', 'عباية مخمل Eclipse Lace', 'كحلي غامق بدانتيل',  64700, 1),
  ('lyon-smoke',          'lyon',   'طقم ليون',                'رمادي دخاني',        42900, 1),
  ('lyon-aubergine',      'lyon',   'طقم ليون',                'باذنجاني',           42900, 1),
  ('verona-charcoal',     'verona', 'طقم فيرونا',              'رمادي غامق',         42900, 1),
  ('verona-plum',         'verona', 'طقم فيرونا',              'باذنجاني غامق',      42900, 1),
  ('sintra-black',        'sintra', 'طقم سينترا',              'أسود',               42900, 1),
  ('kyoto-teal',          'kyoto',  'طقم كيوتو',               'رمادي مخضر',         39900, 1),
  ('siena-taupe',         'siena',  'طقم سيينا',               'رمادي بيج',          39900, 1)
on conflict (sku) do nothing;

-- Three abayas were described wrongly. The labels on order rows follow the site.
update public.products set color_ar = 'غامق بنقشة نباتية'   where sku = 'velvet-botanical';
update public.products set color_ar = 'أسود بكريستال أبيض'  where sku = 'velvet-onyx-crystal';
update public.products set color_ar = 'بوردو بكريستال أحمر' where sku = 'velvet-bordeaux-crystal';
