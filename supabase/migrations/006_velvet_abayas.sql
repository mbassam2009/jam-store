-- 19 Dec 2026: the Versailles sets come off the site. The velvet abayas go on: eleven designs, 599 SAR, one piece each.
-- Money is in halalas. name_ar carries the style number so an order row says which piece to pack.

delete from public.products where set_key = 'versailles';

insert into public.products (sku, set_key, name_ar, color_ar, price, stock) values
  ('velvet-botanical',        'velvet', 'عباية مخمل 8171', 'بنفسجي بنقشة نباتية', 59900, 1),
  ('velvet-garnet-lace',      'velvet', 'عباية مخمل 8172', 'عنابي بدانتيل',       59900, 1),
  ('velvet-silver-dot',       'velvet', 'عباية مخمل 8173', 'أسود منقّط بالفضي',   59900, 1),
  ('velvet-bordeaux-crystal', 'velvet', 'عباية مخمل 8174', 'بوردو بالكريستال',    59900, 1),
  ('velvet-silver-loop',      'velvet', 'عباية مخمل 8176', 'أسود بحواف فضية',     59900, 1),
  ('velvet-onyx-crystal',     'velvet', 'عباية مخمل 8177', 'أسود بالكريستال',     59900, 1),
  ('velvet-midnight-lace',    'velvet', 'عباية مخمل 8179', 'كحلي بدانتيل',        59900, 1),
  ('velvet-graphite-chevron', 'velvet', 'عباية مخمل 8180', 'رمادي ببطانة منقوشة', 59900, 1),
  ('velvet-copper-fringe',    'velvet', 'عباية مخمل 8181', 'نحاسي بشراشيب',       59900, 1),
  ('velvet-cocoa-lace',       'velvet', 'عباية مخمل 8182', 'بني بدانتيل ذهبي',    59900, 1),
  ('velvet-marigold',         'velvet', 'عباية مخمل 8183', 'أصفر بتطريز ذهبي',    59900, 1)
on conflict (sku) do nothing;
