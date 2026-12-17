import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // --- CATEGORY 1: Stationery & Cards (5 items, all unique images) ---
  {
    id: 'KK-ST-01',
    title: 'Botanical Press & Gold Leaf Ephemera Journal Set',
    category: 'Stationery & Cards',
    priceUSD: 85,
    priceINR: 7100,
    images: [
      '/src/assets/images/product_stationery_st_01_1797493524476.jpg'
    ],
    story: 'Handcrafted in Bengal with traditional Kantha hand-stitching on the spine, using recycled cotton rag pulp infused with Himalayan flora and finished with hand-stamped gold leaf.',
    materials: ['100% Cotton Handloom Paper', 'Kantha Cotton Thread', '24k Gold Leaf'],
    dimensions: '21cm × 15cm × 2.5cm',
    weight: '420g',
    shippingInfo: 'Shipped in recycled archival cotton pouch with certificate of provenance.',
    careInstructions: 'Keep away from direct humid moisture. Store flat in dry shade.',
    status: 'available',
    createdAt: '2026-12-01',
    artisanName: 'Ananya Sen',
    region: 'Santiniketan, West Bengal'
  },
  {
    id: 'KK-ST-02',
    title: 'Indigo Resist-Dyed Silk Bound Poetry Codex',
    category: 'Stationery & Cards',
    priceUSD: 95,
    priceINR: 7900,
    images: [
      '/src/assets/images/phone_photo_notebook_1797406278447.jpg'
    ],
    story: 'Covered in genuine hand-spun Ahimsa silk dyed in natural indigo vats using ancient block-printing blocks. Contains 160 deckle-edged pages of handmade linen paper.',
    materials: ['Ahimsa Silk', 'Natural Indigo Vat Dyes', 'Handmade Linen Paper'],
    dimensions: '24cm × 18cm × 3cm',
    weight: '550g',
    shippingInfo: 'Shipped in custom cotton sleeve with handwritten artisan note.',
    careInstructions: 'Keep away from direct sunlight.',
    status: 'available',
    createdAt: '2026-12-04',
    artisanName: 'Ismail Khatri',
    region: 'Kutch, Gujarat'
  },
  {
    id: 'KK-ST-03',
    title: 'Monsoon Herbarium Pressed Flower Note Cards (Pack of 6)',
    category: 'Stationery & Cards',
    priceUSD: 45,
    priceINR: 3750,
    images: [
      '/src/assets/images/phone_photo_stationery_1797406277546.jpg'
    ],
    story: 'Six unique greeting cards featuring wild marigold, jasmine, and eucalyptus pressed during the Bengal monsoon with burgundy sealing wax.',
    materials: ['Handmade Mulberry Paper', 'Wild Botanical Pressings'],
    dimensions: '15cm × 10cm each',
    weight: '180g',
    shippingInfo: 'Packaged in a rigid kraft presentation envelope.',
    careInstructions: 'Store in dry storage box.',
    status: 'available',
    createdAt: '2026-12-08',
    artisanName: 'Ananya Sen',
    region: 'Santiniketan, West Bengal'
  },
  {
    id: 'KK-ST-04',
    title: 'Santiniketan Kantha Stitch & Wax-Sealed Ledger',
    category: 'Stationery & Cards',
    priceUSD: 110,
    priceINR: 9200,
    images: [
      '/src/assets/images/bengali_kantha_stationery_1797406887565.jpg'
    ],
    story: 'A keepsake heavy-bound journal stitched along the spine with crimson cotton thread and closed with hand-woven raw silk ribbon ties.',
    materials: ['Handmade Cotton Rag Paper', 'Raw Silk Ribbon Tie'],
    dimensions: '28cm × 20cm × 4cm',
    weight: '850g',
    shippingInfo: 'Gift-wrapped in mulberry tissue with custom twine knot.',
    careInstructions: 'Store flat away from dampness.',
    status: 'available',
    createdAt: '2026-12-10',
    artisanName: 'Pandit Shastri Guild',
    region: 'Varanasi, Uttar Pradesh'
  },
  {
    id: 'KK-ST-05',
    title: 'Marigold Botanical Postcard Folio (Set of 12)',
    category: 'Stationery & Cards',
    priceUSD: 55,
    priceINR: 4600,
    images: [
      '/src/assets/images/product_card_stationery_1797402986720.jpg'
    ],
    story: 'Twelve frameable postcards showcasing archival botanical illustrations hand-printed with organic plant inks.',
    materials: ['Organic Plant Inks', 'Vintage Heavy Paper Stock'],
    dimensions: '18cm × 12cm',
    weight: '220g',
    shippingInfo: 'Shipped in protective cardboard folio case.',
    careInstructions: 'Keep dry.',
    status: 'sold',
    createdAt: '2026-11-15',
    artisanName: 'Meera & Team',
    region: 'Jaipur, Rajasthan'
  },

  // --- CATEGORY 2: Sculptural Candles (5 items, all unique images) ---
  {
    id: 'KK-SC-01',
    title: 'Bankura Terracotta & Saporous Soy Candle',
    category: 'Sculptural Candles',
    priceUSD: 68,
    priceINR: 5650,
    images: [
      '/src/assets/images/bengali_terracotta_candle_1797406888361.jpg'
    ],
    story: 'Poured by hand in Bankura using organic soy wax scented with sandalwood and saffron, paired alongside an authentic terracotta horse figurine.',
    materials: ['Pure Soy Wax', 'Bankura Terracotta', 'Cotton Wick', 'Sandalwood & Saffron Oils'],
    dimensions: '10cm diameter × 12cm height',
    weight: '680g',
    shippingInfo: 'Wrapped in handmade mulberry tissue and cushioned in honeycomb wrap.',
    careInstructions: 'Trim wick to 5mm before every burn.',
    status: 'available',
    createdAt: '2026-12-02',
    artisanName: 'Debabrata Pal',
    region: 'Bankura, West Bengal'
  },
  {
    id: 'KK-SC-02',
    title: 'Monolith Sandalwood & Amber Sculptural Wax',
    category: 'Sculptural Candles',
    priceUSD: 78,
    priceINR: 6500,
    images: [
      '/src/assets/images/phone_photo_candle_1797406278020.jpg'
    ],
    story: 'A striking architectural pillar candle inspired by ancient temple geometry. Hand-sculpted in soy and beeswax blend.',
    materials: ['Soy & Beeswax Blend', 'Mysore Sandalwood Resin'],
    dimensions: '14cm height × 9cm width',
    weight: '720g',
    shippingInfo: 'Packaged in rigid kraft presentation box.',
    careInstructions: 'Place on heat-resistant ceramic plate.',
    status: 'available',
    createdAt: '2026-12-05',
    artisanName: 'Radha & Co.',
    region: 'Mysore, Karnataka'
  },
  {
    id: 'KK-SC-03',
    title: 'Jasmine Rain Ceramic Tumbler Candle',
    category: 'Sculptural Candles',
    priceUSD: 62,
    priceINR: 5150,
    images: [
      '/src/assets/images/product_card_candle_1797402985447.jpg'
    ],
    story: 'Hand-thrown ceramic cup finished in reactive cream glaze, filled with clean soy wax infused with Madurai night-blooming jasmine.',
    materials: ['Stoneware Ceramic', 'Soy Wax', 'Madurai Jasmine Absolute'],
    dimensions: '8cm diameter × 9cm height',
    weight: '520g',
    shippingInfo: 'Packaged in corrugated artisanal gift box.',
    careInstructions: 'Allow wax pool to reach edges.',
    status: 'available',
    createdAt: '2026-12-07',
    artisanName: 'Kavita Potter',
    region: 'Auroville, Tamil Nadu'
  },
  {
    id: 'KK-SC-04',
    title: 'Saffron & Spun Honey Honeycomb Pillar',
    category: 'Sculptural Candles',
    priceUSD: 85,
    priceINR: 7100,
    images: [
      '/src/assets/images/product_candle_sc_04_1797493500239.jpg'
    ],
    story: 'Crafted from 100% pure Himalayan beeswax infused with Kashmiri saffron threads and dried wildflower clusters tied with natural jute.',
    materials: ['Pure Himalayan Beeswax', 'Kashmiri Saffron', 'Pressed Wildflowers'],
    dimensions: '16cm height × 7cm width',
    weight: '600g',
    shippingInfo: 'Shipped in protective linen pouch.',
    careInstructions: 'Keep away from drafts.',
    status: 'available',
    createdAt: '2026-12-09',
    artisanName: 'Himalayan Hive Collective',
    region: 'Kullu, Himachal Pradesh'
  },
  {
    id: 'KK-SC-05',
    title: 'Celadon Ceramic Lotus Candle Dish with Terracotta Saucer',
    category: 'Sculptural Candles',
    priceUSD: 72,
    priceINR: 6000,
    images: [
      '/src/assets/images/product_candle_sc_05_1797493497122.jpg'
    ],
    story: 'A hand-sculpted celadon stoneware lotus bowl filled with creamy soy wax studded with night-blooming jasmine buds, paired with an unglazed terracotta saucer.',
    materials: ['Glazed Stoneware Ceramic', 'Soy Wax', 'Dried Jasmine Buds'],
    dimensions: '16cm diameter lotus dish',
    weight: '750g',
    shippingInfo: 'Boxed in handmade textured paper carton.',
    careInstructions: 'Rest bowl on terracotta coaster before lighting.',
    status: 'sold',
    createdAt: '2026-11-20',
    artisanName: 'Sujata Ceramicist',
    region: 'Pondicherry, India'
  },

  // --- CATEGORY 3: Handcrafted Clay Jewellery & Art (5 items — 100% clay jewellery, zero metal jewellery, all unique images) ---
  {
    id: 'KK-JW-01',
    title: 'Marigold Terracotta Clay Jhumkas & Floral Cuff Set',
    category: 'Jewellery & Art',
    priceUSD: 145,
    priceINR: 12100,
    images: [
      '/src/assets/images/product_clay_jw_01_1797493472984.jpg'
    ],
    story: 'Kiln-baked earthen terracotta clay jhumka bell earrings and a hand-carved floral clay cuff painted in warm crimson and antique ochre slip.',
    materials: ['Kiln-Fired Terracotta Clay', 'Natural Mineral Pigments', 'Raw Cotton Ear Threads'],
    dimensions: 'Clay cuff: 6.5cm; Clay Jhumka: 5cm',
    weight: '95g',
    shippingInfo: 'Presented in a padded archival kraft box lined with ivory cotton tissue.',
    careInstructions: 'Keep dry and wipe softly with a dry muslin cloth.',
    status: 'available',
    createdAt: '2026-12-03',
    artisanName: 'Kishore Pal',
    region: 'Krishnanagar, West Bengal'
  },
  {
    id: 'KK-JW-02',
    title: 'Ivory Ceramic Clay Crescent Moon Pendant & Braided Cord',
    category: 'Jewellery & Art',
    priceUSD: 118,
    priceINR: 9850,
    images: [
      '/src/assets/images/product_clay_jw_02_1797493470156.jpg'
    ],
    story: 'Hand-shaped in matte ivory stoneware clay impressed with real meadow fern and wildflower silhouettes before firing, threaded onto hand-braided natural jute cord.',
    materials: ['Matte Porcelain Stoneware Clay', 'Botanical Relief Impression', 'Braided Jute Cord'],
    dimensions: 'Pendant: 4.5cm × 3.8cm',
    weight: '42g',
    shippingInfo: 'Delivered in raw khadi cotton drawstring pouch.',
    careInstructions: 'Avoid harsh chemicals; dust gently with soft brush.',
    status: 'available',
    createdAt: '2026-12-06',
    artisanName: 'Subrata Mistry',
    region: 'Santiniketan, West Bengal'
  },
  {
    id: 'KK-JW-03',
    title: 'Sage & Dusty Rose Marbled Clay Lotus Drop Earrings',
    category: 'Jewellery & Art',
    priceUSD: 92,
    priceINR: 7680,
    images: [
      '/src/assets/images/product_clay_jw_03_1797493470840.jpg'
    ],
    story: 'Feather-light sculptural lotus petals hand-marbled in botanical sage green and dusty rose artisan clay, individually carved and matte-cured once.',
    materials: ['Botanical Polymer & Earthen Clay Blend', 'Natural Earth Tints'],
    dimensions: '4.5cm drop length',
    weight: '18g pair',
    shippingInfo: 'Packaged in cushioned handmade paper jewellery card.',
    careInstructions: 'Store flat away from sharp objects.',
    status: 'available',
    createdAt: '2026-12-08',
    artisanName: 'Nandini Studio',
    region: 'Jaipur, Rajasthan'
  },
  {
    id: 'KK-JW-04',
    title: 'Sacred Banyan Leaf Terracotta Clay Brooch & Hairpin',
    category: 'Jewellery & Art',
    priceUSD: 64,
    priceINR: 5350,
    images: [
      '/src/assets/images/product_clay_jw_04_1797493497498.jpg'
    ],
    story: 'Hand-carved terracotta red clay medallion and matching carved clay hair stick detailed with traditional white kaolin slip folk-art dots.',
    materials: ['Kiln-Baked Red Terracotta Clay', 'White Kaolin Clay Slip', 'Carved Rosewood Stick'],
    dimensions: 'Brooch: 5.5cm diameter; Hairpin: 16cm',
    weight: '48g',
    shippingInfo: 'Shipped in lined cotton-paper gift sleeve.',
    careInstructions: 'Store cushioned when travelling.',
    status: 'available',
    createdAt: '2026-12-11',
    artisanName: 'Lakshmi Pottery Guild',
    region: 'Chennai, Tamil Nadu'
  },
  {
    id: 'KK-JW-05',
    title: 'Moss Glazed Stoneware Clay Ring & Earthen Bead Collar',
    category: 'Jewellery & Art',
    priceUSD: 135,
    priceINR: 11250,
    images: [
      '/src/assets/images/product_clay_jw_05_1797493494218.jpg'
    ],
    story: 'An organic mossy-green wood-ash glazed ceramic clay statement ring paired with a matte hand-rolled terracotta and charcoal clay bead collar.',
    materials: ['Wood-Ash Glazed Stoneware Clay', 'Hand-Rolled Terracotta Beads', 'Waxed Cotton Cord'],
    dimensions: 'Ring US 7; Collar circumference 42cm',
    weight: '76g',
    shippingInfo: 'Delivered in dark espresso kraft archival tray.',
    careInstructions: 'Wipe glazed clay lightly with damp soft cloth.',
    status: 'sold',
    createdAt: '2026-11-18',
    artisanName: 'Auroville Clay Collective',
    region: 'Puducherry, India'
  },

  // --- CATEGORY 4: Curated Gift Sets (5 items, all unique images) ---
  {
    id: 'KK-GS-01',
    title: 'The Bengali Festive Blessing Gift Chest',
    category: 'Curated Gift Sets',
    priceUSD: 295,
    priceINR: 24500,
    images: [
      '/src/assets/images/bengali_gift_chest_1797406888324.jpg'
    ],
    story: 'A wooden keepsake chest tied with raw silk ribbon, accompanied by handwritten calligraphy greeting cards, unglazed earthen lamps, and marigold blessings.',
    materials: ['Hand-Carved Wooden Chest', 'Earthen Clay Diyas', 'Raw Silk Ribbon', 'Calligraphy Card'],
    dimensions: '28cm × 22cm × 10cm',
    weight: '1.8kg',
    shippingInfo: 'Double-boxed with insured international courier delivery.',
    careInstructions: 'Dust wooden chest gently with dry cotton cloth.',
    status: 'available',
    createdAt: '2026-12-03',
    artisanName: 'Collective Kora & Katha',
    region: 'Pan-India Artisans'
  },
  {
    id: 'KK-GS-02',
    title: 'The Monsoon Tea & Manuscript Cask Set',
    category: 'Curated Gift Sets',
    priceUSD: 240,
    priceINR: 19900,
    images: [
      '/src/assets/images/phone_photo_giftset_1797406278187.jpg'
    ],
    story: 'Organic first-flush Darjeeling white tea in a glazed ceramic tea caddy, handmade stoneware tea bowl, and hand-bound botanical journal.',
    materials: ['Handmade Ceramics', 'Organic Loose Leaf Tea', 'Cotton Rag Paper'],
    dimensions: '30cm × 25cm × 12cm',
    weight: '2.1kg',
    shippingInfo: 'Insured international parcel with tracking.',
    careInstructions: 'Store tea in airtight ceramic canister.',
    status: 'available',
    createdAt: '2026-12-06',
    artisanName: 'Himalayan Craft Guild',
    region: 'Darjeeling, West Bengal'
  },
  {
    id: 'KK-GS-03',
    title: 'The Royal Jaipur Correspondence Chest',
    category: 'Curated Gift Sets',
    priceUSD: 215,
    priceINR: 17900,
    images: [
      '/src/assets/images/product_card_giftset_1797402986945.jpg'
    ],
    story: 'Handmade rag paper stationery, bottled walnut ink, a glass calligraphy nib pen, handmade sealing wax sticks, and a carved stoneware stamp seal.',
    materials: ['Mango Wood Box', 'Cotton Rag Stationery', 'Glass Nib Pen', 'Sealing Wax'],
    dimensions: '25cm × 18cm × 8cm',
    weight: '1.4kg',
    shippingInfo: 'Securely packed in custom cushioned sleeve.',
    careInstructions: 'Clean glass nib after use.',
    status: 'available',
    createdAt: '2026-12-09',
    artisanName: 'Jaipur Stationery Guild',
    region: 'Jaipur, Rajasthan'
  },
  {
    id: 'KK-GS-04',
    title: 'The Sanctuary Scent & Clay Meditation Box',
    category: 'Curated Gift Sets',
    priceUSD: 180,
    priceINR: 15000,
    images: [
      '/src/assets/images/product_gift_gs_04_1797493500878.jpg'
    ],
    story: 'Curated for mindful pause: a creamy soy candle, a hand-pinched stoneware incense holder, sculptural ivory clay trinket dish, and organic sandalwood cones.',
    materials: ['Pure Soy Wax', 'Hand-Thrown Stoneware Clay', 'Sandalwood Cones'],
    dimensions: '22cm × 22cm × 9cm',
    weight: '1.5kg',
    shippingInfo: 'Gift boxed with linen twine and botanical tag.',
    careInstructions: 'Wipe stoneware tray gently after burning incense.',
    status: 'available',
    createdAt: '2026-12-11',
    artisanName: 'Auroville Wellness Atelier',
    region: 'Puducherry, India'
  },
  {
    id: 'KK-GS-05',
    title: 'The Bengal Terracotta & Jasmine Evening Set',
    category: 'Curated Gift Sets',
    priceUSD: 195,
    priceINR: 16200,
    images: [
      '/src/assets/images/product_gift_gs_05_1797493498215.jpg'
    ],
    story: 'Two fluted unglazed terracotta clay tealight vessels, hand-loomed golden tussar silk ribbon runner, and dried white jasmine potpourri.',
    materials: ['Unglazed Terracotta Clay', 'Tussar Silk', 'Night Jasmine Potpourri'],
    dimensions: '32cm × 20cm × 10cm',
    weight: '1.7kg',
    shippingInfo: 'Dispatched in reinforced archival carton.',
    careInstructions: 'Hand wash silk runner in cold water.',
    status: 'sold',
    createdAt: '2026-11-10',
    artisanName: 'Bankura Artisans',
    region: 'Bankura, West Bengal'
  }
];
