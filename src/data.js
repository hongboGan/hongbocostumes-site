// ---------------------------------------------------------------
// Site content data — Hongbo Costumes B2B independent site
// Products & company facts sourced from the owner's Alibaba store:
// https://ouwanni.en.alibaba.com  (Wuhan Ouwanni Clothing Co., Ltd.)
// ---------------------------------------------------------------

export const SITE = {
  name: 'Hongbo Costumes',
  wordmark: 'HONG&nbsp;BO',
  tagline: 'Halloween, Cosplay & Fancy-Dress Costume Manufacturer',
  legalName: 'Wuhan Ouwanni Clothing Co., Ltd.',
  location: 'Wuhan, Hubei, China',
  email: 'Zoe@hoburn.group',
  whatsapp: '8618120424228',
  whatsappDisplay: '+86 181 2042 4228',
};

export const waLink = (msg) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const WA_DEFAULT = waLink(
  `Hi ${SITE.name}! I'm interested in your costumes. Could you send me the catalog and wholesale prices?`
);

// Social profiles shown next to the WhatsApp entry points.
// Facebook stays empty until a verified, publicly viewable page URL is supplied
// — an unverified link must never be shipped to a live site.
const FACEBOOK_URL = '';

export const SOCIALS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@maxxu508',
    url: 'https://www.instagram.com/maxxu508/',
  },
  ...(FACEBOOK_URL
    ? [{ id: 'facebook', label: 'Facebook', handle: '', url: FACEBOOK_URL }]
    : []),
];

export const COMPANY = {
  headline: 'A costume factory that moves as fast as your selling season.',
  stats: [
    { value: '7+', label: 'Years exporting' },
    { value: '41', label: 'In-house team' },
    { value: '3', label: 'Production lines' },
    { value: '1,540㎡', label: 'Factory floor' },
  ],
  proofs: [
    { value: '4.7/5', label: 'Supplier rating' },
    { value: '≤4h', label: 'Response time' },
    { value: '91%', label: 'On-time dispatch' },
    { value: '25%', label: 'Reorder rate' },
  ],
  services: [
    {
      title: 'Custom OEM & ODM',
      text: 'Custom colors, sizes, prints and logos on stock patterns — or build your own design from sketch, drawing or sample.',
      icon: 'pen',
    },
    {
      title: '7-Day Samples',
      text: 'Sample orders ship within about 7 days so you can validate quality before bulk production.',
      icon: 'rocket',
    },
    {
      title: 'Rigorous QC',
      text: '4 QC inspectors plus needle detection on kid-safe lines. 91% on-time dispatch across orders.',
      icon: 'shield',
    },
    {
      title: 'Amazon FBA Ready',
      text: 'E-commerce-friendly packing, retail-ready labeling and FBA support for marketplace sellers.',
      icon: 'box',
    },
  ],
  process: [
    { step: '01', title: 'Send inquiry', text: 'Tell us your styles, quantities and target price.' },
    { step: '02', title: 'Get quote & sample', text: 'We confirm specs, produce samples in ~7 days.' },
    { step: '03', title: 'Bulk production', text: '3 production lines run your order with QC checks.' },
    { step: '04', title: 'Ship worldwide', text: 'Sea, air or express — tracked to your door.' },
  ],
};

export const CATEGORIES = [
  {
    id: 'halloween',
    label: 'Halloween Costumes',
    tag: 'Scare & shine',
    blurb: 'Adult & kids Halloween sets for parties, haunted houses and events.',
    image: 'https://sc04.alicdn.com/kf/H170c9a1eac524f45a2bac7c0cab2ec52N/Girls-Renaissance-Velvet-Dress-and-Hooded-Cloak.png',
  },
  {
    id: 'movie',
    label: 'Superhero, Movie & TV',
    tag: 'Screen icons',
    blurb: 'Character-style jumpsuits and movie looks with custom 3D print options.',
    image: '/products/custom-3d-bodysuit.jpg',
  },
  {
    id: 'anime',
    label: 'Anime & Cosplay',
    tag: 'Con-ready',
    blurb: 'Lolita, maid, kimono and cosplay sets for conventions and collectors.',
    image: 'https://sc04.alicdn.com/kf/H4d0e420388f944418a413e9df4ae9272S/Cute-Lolita-Maid-Dress-Plus-Size-Apron.jpg',
  },
  {
    id: 'kids',
    label: 'Kids, Princess & Party',
    tag: 'Little stars',
    blurb: 'Tutu princess gowns, sparkle dresses and playful animal sets for kids.',
    image: 'https://sc04.alicdn.com/kf/H9c5d88933b1a4ec18883992314c0719c8/Kids-Sequin-Princess-Tulle-Dress-Girls-Sparkly.png',
  },
  {
    id: 'funny',
    label: 'Funny, Career & Novelty',
    tag: 'Make them laugh',
    blurb: 'Career day outfits and novelty costumes that stand out in any crowd.',
    image: 'https://sc04.alicdn.com/kf/H0fac5017e4ee493eb80557b39587e46ao/Funny-Beer-Mug-Costume-for-Kids-Oktoberfest.png',
  },
  {
    id: 'props',
    label: 'Party Masks, Hats & Props',
    tag: 'Finishing touch',
    blurb: 'Crowns, masks & accessories that complete any costume.',
    image: 'https://sc04.alicdn.com/kf/Hc5db7cb48cb846d8b2089005a6a5fcf2t/Halloween-Carnival-Half-Face-Phantom-Mask-One.jpg',
  },
  {
    id: 'christmas',
    label: 'Christmas & Thanksgiving',
    tag: 'Holiday hits',
    blurb: 'Santa sets, Christmas tree suits and festive cosplay for the holiday season.',
    image: 'https://sc04.alicdn.com/kf/H5edf6297ca38439089280d8e48ebc9335/New-Arrival-Christmas-Costume-Family-Santa-Claus.jpg',
  },
];

export const PRODUCTS = [
  {
    id: 'victorian-tailcoat-boys',
    cat: 'halloween',
    ali: 'Halloween Costume',
    name: "Boys' Victorian Tailcoat 3-Piece Suit",
    fullTitle:
      "Boys Kids Victorian Tailcoat Suit 3 Piece Set Gold Buttons Bowtie Halloween Party Stage Performance Fancy Costume",
    image:
      'https://sc04.alicdn.com/kf/Haf44b63b7d2142c9a60ea7be4dc2589dC/Boys-Kids-Victorian-Tailcoat-Suit-3-Piece.jpg',
    priceFrom: 9.99,
    priceTo: 11.59,
    url: '/inquiry',
    blurb: 'Tailcoat, gold buttons and bowtie — a stage-ready 3-piece set for kids.',
  },
  {
    id: 'renaissance-velvet-cloak',
    cat: 'halloween',
    ali: 'Halloween Costume',
    name: "Girls' Renaissance Velvet Dress & Cloak",
    fullTitle:
      "Girls Renaissance Velvet Dress and Hooded Cloak Set Gold Trim Medieval Faire Halloween Stage Performance Costume",
    image:
      'https://sc04.alicdn.com/kf/H170c9a1eac524f45a2bac7c0cab2ec52N/Girls-Renaissance-Velvet-Dress-and-Hooded-Cloak.png',
    priceFrom: 16.29,
    priceTo: 19.99,
    url: '/inquiry',
    blurb: 'Velvet dress with hooded cloak and gold trim — medieval faire elegance.',
  },
  {
    id: 'gothic-lolita-maid',
    cat: 'halloween',
    ali: 'Halloween Costume',
    name: "Women's Gothic Lolita Maid Outfit",
    fullTitle:
      'Japanese Maid Costume Women Gothic Lolita Pinstripe Apron Dress Choker Ruffled Sleeve Cosplay Halloween Outfit',
    image:
      'https://sc04.alicdn.com/kf/Hf7d8db79ec344b7c96339e27f87995638/Japanese-Maid-Costume-Women-Gothic-Lolita-Pinstripe.png',
    priceFrom: 14.41,
    priceTo: 16.89,
    url: '/inquiry',
    blurb: 'Pinstripe apron dress, choker and ruffled sleeves — gothic maid cosplay.',
  },
  {
    id: 'templar-knight-set',
    cat: 'halloween',
    ali: 'Anime Costume',
    name: 'Templar Knight Crusader Tunic Set',
    fullTitle:
      'Deluxe Cross Print Halloween Templar Knight Medieval Tunic Warrior Costume Crusader Costume Vest Coat With Belt',
    image:
      'https://sc04.alicdn.com/kf/Hcff9723cbd61436e956cd3ef8a381fe9E/Deluxe-Cross-Print-Halloween-Templar-Knight-Medieval.jpg',
    priceFrom: 9.8,
    priceTo: 10.5,
    url: '/inquiry',
    blurb: 'Cross-print tunic, vest coat and belt — a deluxe crusader warrior look.',
  },
  {
    id: 'custom-3d-bodysuit',
    cat: 'movie',
    ali: 'Spider Man Costume',
    name: 'Custom 3D-Print Bodysuit Jumpsuit',
    fullTitle:
      'High Quality Custom Logo OEM Costumes Bodysuit 3D Print Adult Halloween Costume Custom Jumpsuit',
    image: '/products/custom-3d-bodysuit.jpg',
    priceFrom: 1.8,
    priceTo: 9.9,
    url: '/inquiry',
    blurb: 'Your artwork, our sewing — custom logo 3D-print bodysuits for brands.',
  },
  {
    id: 'moana-maui-set',
    cat: 'movie',
    ali: 'Princess&Prince Costume',
    name: 'Moana Movie Maui Cosplay Set',
    fullTitle:
      'New Movie Moana 4 Costume Maui Cosplay Costume Girls Carnival Party Princess Moana Dress With Necklace',
    image: '/products/moana-maui-set.jpg',
    priceFrom: null,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Movie-style Moana costume with matching necklace — carnival party ready.',
  },
  {
    id: 'pirate-captain-coat-vintage',
    cat: 'halloween',
    ali: `1688 - Costume (Vintage Pirate Coat)`,
    name: `Vintage Pirate Captain Coat`,
    seoTitle: `Vintage Pirate Captain Coat - Wholesale Long Pirate Coat`,
    fullTitle:
      `Vintage Pirate Captain Coat - Long Double-Breasted 18th Century Style Coat in Four Colours`,
    image: '/products/pirate-captain-coat-vintage.jpg',
    priceFrom: 15.56,
    priceTo: 16.11,
    url: '/inquiry',
    blurb: `Long-line captain's coat with double-breasted brass buttons, frog-loop trim and deep buttoned cuffs. Polyester, 553g in size M. S-2XL, in brown, black, green and red.`,
  },
  {
    id: 'black-bat-hero-bodysuit-cape',
    cat: 'movie',
    ali: `1688 - Costume (Black Cowled Hero Suit)`,
    name: `Black Bat Hero Bodysuit with Cape`,
    seoTitle: `Black Bat Hero Bodysuit - Wholesale Cowled Costume with Cape`,
    fullTitle:
      `Black Bat Hero Bodysuit with Cape - Full-Body Ribbed Suit, Cowl, Gold Utility Belt and Scalloped Cape`,
    image: '/products/black-bat-hero-bodysuit-cape.jpg',
    priceFrom: 15.56,
    priceTo: 15.56,
    url: '/inquiry',
    blurb: `Full-body ribbed bodysuit with a bat-eared cowl, scalloped detachable cape and gold utility belt with buckle. Glossy torso panels, segmented leg armour. Wholesale pricing on request.`,
  },
  {
    id: 'blue-chevron-hero-bodysuit',
    cat: 'movie',
    ali: `1688 - Costume (Blue Chevron Hero Suit)`,
    name: `Blue Chevron Hero Bodysuit`,
    seoTitle: `Blue Chevron Hero Bodysuit - Wholesale Blue and Black Suit`,
    fullTitle:
      `Blue Chevron Hero Bodysuit - Black Carbon-Weave Suit with Blue Chest Chevron, Silver Mask and Twin Batons`,
    image: '/products/blue-chevron-hero-bodysuit.jpg',
    priceFrom: 26.0,
    priceTo: 26.0,
    url: '/inquiry',
    blurb: `Black carbon-weave bodysuit with a bright blue chevron across the chest, blue shoulder caps and forearm panels, silver featureless mask with blue eye trim, twin baton handles behind the shoulders and blue-tipped boots.`,
  },
  {
    id: 'feline-hero-bodysuit',
    cat: 'movie',
    ali: `1688 - Costume (Feline Hero Catsuit)`,
    name: `Feline Hero Bodysuit with Whip`,
    seoTitle: `Feline Hero Bodysuit - Wholesale Glossy Catsuit with Cowl`,
    fullTitle:
      `Feline Hero Bodysuit with Whip - Glossy Black Latex Catsuit, Cat-Ear Cowl and Lace-Up Boots`,
    image: '/products/feline-hero-bodysuit.jpg',
    priceFrom: 6.96,
    priceTo: 6.96,
    url: '/inquiry',
    blurb: `Glossy black latex catsuit with white topstitching, corset-style waist panel, cat-ear cowl with white oval eye lenses, knee-high lace-up boots and a coiled whip.`,
  },
  {
    id: 'space-rogue-leather-jacket',
    cat: 'movie',
    ali: `1688 - Costume (Space Rogue Jacket Set)`,
    name: `Space Rogue Leather Jacket Costume`,
    seoTitle: `Space Rogue Costume - Wholesale Red Leather Jacket Set`,
    fullTitle:
      `Space Rogue Leather Jacket Costume - Oxblood Jacket, Graphic Tee, Tactical Trousers and Boots`,
    image: '/products/space-rogue-leather-jacket.jpg',
    priceFrom: 23.44,
    priceTo: 23.44,
    url: '/inquiry',
    blurb: `Oxblood leather jacket with quilted shoulder panels and stud detail, grey graphic tee, black tactical trousers with side straps and black leather boots.`,
  },
  {
    id: 'visor-hero-bodysuit',
    cat: 'movie',
    ali: `1688 - Costume (Visor Team Suit)`,
    name: `Visor Hero Bodysuit`,
    seoTitle: `Visor Hero Bodysuit - Wholesale Blue and Yellow Team Suit`,
    fullTitle:
      `Visor Hero Bodysuit - Blue and Yellow Suit with Chest Harness, Utility Belt, Thigh Straps and Tall Boots`,
    image: '/products/visor-hero-bodysuit.jpg',
    priceFrom: 14.28,
    priceTo: 14.28,
    url: '/inquiry',
    blurb: `Blue bodysuit with sculpted muscle shading, yellow diagonal chest harness with round red-lens buckle, yellow utility belt with red X emblem, thigh straps, gloves and tall yellow boots.`,
  },
  {
    id: 'kpop-stage-outfit-black-gold',
    cat: 'anime',
    ali: "1688 - Costume (K-Pop Stage Outfit)",
    name: "Black & Gold K-Pop Stage Outfit",
    seoTitle: "K-Pop Stage Outfit - Wholesale Black & Gold Performance Costume",
    fullTitle:
      "K-Pop Stage Outfit - Black Sequin Jacket with Iridescent Skirt or Shorts, Wholesale Performance Costume",
    image: '/products/kpop-stage-outfit-black-gold.jpg',
    priceFrom: 24.72,
    priceTo: 28.68,
    url: '/inquiry',
    blurb: "Black sequin cropped jacket with gold epaulettes, iridescent skirt or shorts, gold belt and chain harness. S-3XL plus kids 120-150.",
  },
  {
    id: 'lolita-catgirl-maid',
    cat: 'anime',
    ali: 'Anime Costume',
    name: 'Lolita Catgirl Maid Dress Set',
    fullTitle:
      'Cute Lolita Maid Dress Plus Size Apron Set Catgirl Roleplay Costume Black White Kawaii Lolita Dress',
    image:
      'https://sc04.alicdn.com/kf/H4d0e420388f944418a413e9df4ae9272S/Cute-Lolita-Maid-Dress-Plus-Size-Apron.jpg',
    priceFrom: 11.18,
    priceTo: 12.59,
    url: '/inquiry',
    blurb: 'Kawaii black-white maid dress with apron — plus-size catgirl roleplay.',
  },
  {
    id: 'japanese-kimono-robe',
    cat: 'anime',
    ali: 'Anime Costume',
    name: 'Japanese Kimono Yukata Robe',
    fullTitle:
      'Silky Satin Floral Robe Japanese Traditional Kimono Bath Robe With Obi Princess Japan Kimono Yukata Dress',
    image:
      'https://sc04.alicdn.com/kf/H5fc55f62a92941c5931e82075b1af8efp/Silky-Satin-Floral-Robe-Japanese-Traditional-Kimono.jpg',
    priceFrom: 9.2,
    priceTo: 9.8,
    url: '/inquiry',
    blurb: 'Satin floral kimono with obi belt — traditional Japanese yukata style.',
  },
  {
    id: 'sequin-princess-dress',
    cat: 'kids',
    ali: 'Princess&Prince Costume',
    name: "Kids' Sequin Princess Tulle Gown",
    fullTitle:
      'Kids Sequin Princess Tulle Dress Girls Sparkly Bubble Sleeve Gown for Halloween and Birthday Party',
    image:
      'https://sc04.alicdn.com/kf/H9c5d88933b1a4ec18883992314c0719c8/Kids-Sequin-Princess-Tulle-Dress-Girls-Sparkly.png',
    priceFrom: 9.69,
    priceTo: 11.25,
    url: '/inquiry',
    blurb: 'Sparkly bubble-sleeve gown for Halloween parties and birthdays.',
  },
  {
    id: 'ballet-tutu-dress',
    cat: 'kids',
    ali: 'Princess&Prince Costume',
    name: "Girls' Ballet Tutu 3D Floral Dress",
    fullTitle:
      'Girls Ballet Tutu Princess Dress 3D Floral Applique Sequin Swirl Embroidered Tulle Skirt Stage Performance Choir Outfit',
    image:
      'https://sc04.alicdn.com/kf/He59edf13102542aea861fdab311ecef3H/Girls-Ballet-Tutu-Princess-Dress-3D-Floral.png',
    priceFrom: 7.37,
    priceTo: 8.69,
    url: '/inquiry',
    blurb: '3D floral applique on a swirl-embroidered tutu — stage & choir ready.',
  },
  {
    id: 'cindy-princess-dress',
    cat: 'kids',
    ali: 'Princess&Prince Costume',
    name: 'Cindy Princess Puffy Gauze Dress',
    fullTitle:
      'Hot Selling Cindy Princess Dress Solid Color Puffy Gauze Princess Dress Halloween Cosplay Birthday Dress',
    image:
      'https://sc04.alicdn.com/kf/Hc5d341d142764046a4f9bdff08986d98P/Hot-Selling-Cindy-Princess-Dress-Solid-Color.jpg',
    priceFrom: 9.9,
    priceTo: 12.59,
    url: '/inquiry',
    blurb: 'Puffy gauze princess dress — a hot-selling birthday & cosplay pick.',
  },
  {
    id: 'flower-girl-tutu',
    cat: 'kids',
    ali: 'Girl Daily Dress',
    name: "Christmas Flower Girl Tutu Dress",
    fullTitle:
      "Christmas Girl's Princess Flower Girl's Wedding Sequin Mesh Cake Tutu Dress for Children with Echo Character",
    image:
      'https://sc04.alicdn.com/kf/H8adf56e18c5c4bf192a5bf7605ea89ccC/Christmas-Girl-s-Princess-Flower-Girl-s.png',
    priceFrom: 10.79,
    priceTo: 12.77,
    url: '/inquiry',
    blurb: 'Sequin mesh cake-tutu style — flower girl & Christmas party favorite.',
  },
  {
    id: 'pink-pig-kids-set',
    cat: 'kids',
    ali: 'Party Mask&Hat&Props',
    name: "Kids' Pink Pig Animal Costume Set",
    fullTitle:
      'Cute Kids Pink Pig Animal Cosplay Costume Complete Accessory Set With Pig Ear Headband Nose Bow Tail Paw Gloves Pink Tutu',
    image:
      'https://sc04.alicdn.com/kf/Hc285824d8cd5409c91e76eb8d660314f1/Cute-Kids-Pink-Pig-Animal-Cosplay-Costume.jpg',
    priceFrom: 1.59,
    priceTo: 2.02,
    url: '/inquiry',
    blurb: 'Complete pig set — headband, nose, bow, tail, gloves and tutu.',
  },
  {
    id: 'pirate-kids-set',
    cat: 'kids',
    ali: 'Customization Print',
    name: "Kids' Pirate Suit & Top Set",
    fullTitle:
      "New Arrival Halloween Anime-Style Costume Set Kids' Little Boys Pirate Suit and Top for Cosplay Performance",
    image:
      'https://sc04.alicdn.com/kf/Hb0f386b6cd9f4321b4ccb60f60b46248D/New-Arrival-Halloween-Anime-Style-Costume-Set.jpg',
    priceFrom: 4.99,
    priceTo: 6.29,
    url: '/inquiry',
    blurb: "Anime-style pirate suit & top for little boys' cosplay performance.",
  },
  {
    id: 'scientist-lab-coat',
    cat: 'funny',
    ali: 'Career Day Costume',
    name: "Kids' Scientist Lab Coat Set",
    fullTitle:
      'Unisex Children Scientist Lab Coat Costume Set Breathable White Doctor Coat With Protective Goggles Name ID Card',
    image:
      'https://sc04.alicdn.com/kf/H08f229b495144590bb1be9ce22104ba6v/Unisex-Children-Scientist-Lab-Coat-Costume-Set.png',
    priceFrom: 5.59,
    priceTo: 6.99,
    url: '/inquiry',
    blurb: 'Breathable lab coat with goggles and ID card — career day classic.',
  },
  {
    id: 'crossing-guard-girls',
    cat: 'funny',
    ali: 'Career Day Costume',
    name: "Girls' Crossing Guard Costume",
    fullTitle:
      'Halloween Costumes Helper Costume for Girls Crossing Guard Costume for Kids Girls Traffic Director Costume Service Outfit',
    image:
      'https://sc04.alicdn.com/kf/He64fab74131f4a8cadecf99caf5806e1l.png',
    priceFrom: null,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Traffic-director helper outfit — community helper dress-up favorite.',
  },
  {
    id: 'beer-mug-kids',
    cat: 'funny',
    ali: 'Funny Costume',
    name: "Kids' Beer Mug Oktoberfest Suit",
    fullTitle:
      'Funny Beer Mug Costume for Kids Oktoberfest Party Performance Outfit Yellow Ale Cup With Foam Handle Tunics',
    image:
      'https://sc04.alicdn.com/kf/H0fac5017e4ee493eb80557b39587e46ao/Funny-Beer-Mug-Costume-for-Kids-Oktoberfest.png',
    priceFrom: 6.59,
    priceTo: 7.59,
    url: '/inquiry',
    blurb: 'Yellow ale-cup tunic with foam handle — Oktoberfest party gag hit.',
  },
  {
    id: 'lederhosen-set',
    cat: 'funny',
    ali: 'Easter &St PatrickCostume',
    name: "Men's Bavarian Oktoberfest Lederhosen Set",
    fullTitle:
      'Mens Bavarian Oktoberfest Costume Set Lederhosen Orange Shorts Green Vest White Shirt Alpine Hat Complete Beer Outfit',
    image:
      'https://sc04.alicdn.com/kf/H536c5b3b182d419dafaee4e637c1779fE/Mens-Bavarian-Oktoberfest-Costume-Set-Lederhosen-Orange.png',
    priceFrom: 11.59,
    priceTo: 13.99,
    url: '/inquiry',
    blurb: 'Lederhosen, vest, shirt and alpine hat — the complete Bavarian outfit.',
  },
  {
    id: 'womens-red-velvet-christmas-cape-set',
    cat: 'christmas',
    ali: 'Christmas&Thanksgiving',
    name: "Women's Red Velvet Christmas Cape Set",
    fullTitle:
      'Christmas Costume Womens Red Velvet Cape Set with Santa Hat and Striped Thigh High Stockings Ruffle Tulle Trim Party Cosplay Outfit',
    image: '/products/womens-red-velvet-christmas-cape-set.jpg',
    images: [
      '/products/womens-red-velvet-christmas-cape-set.jpg',
      '/products/womens-red-velvet-christmas-cape-set-scene.jpg',
      '/products/womens-red-velvet-christmas-cape-set-flatlay.jpg',
      '/products/womens-red-velvet-christmas-cape-set-scene2.jpg',
    ],
    priceFrom: 7.87,
    priceTo: 9.13,
    url: '/inquiry',
    blurb: 'Three-piece Christmas set — red velvet cape with tulle ruffles and pom-pom trim, Santa hat and striped thigh-high stockings.',
  },
  {
    id: 'santa-family-set',
    cat: 'christmas',
    ali: 'Christmas&Thanksgiving',
    name: 'Santa Claus Family Outfit Set',
    fullTitle:
      'New Arrival Christmas Costume Family Santa Claus Set Clause Outfit Xmas Suit Santa Outfit for Christmas Party Cosplay',
    image:
      'https://sc04.alicdn.com/kf/H5edf6297ca38439089280d8e48ebc9335/New-Arrival-Christmas-Costume-Family-Santa-Claus.jpg',
    priceFrom: 10.56,
    priceTo: 13.66,
    url: '/inquiry',
    blurb: 'Family Santa suits from XS to 2XL — matching Christmas cosplay sets.',
  },
  {
    id: 'christmas-tree-kids',
    cat: 'christmas',
    ali: 'Christmas&Thanksgiving',
    name: "Kids' Christmas Tree Costume Suit",
    fullTitle:
      'Hot Sale Customizable Green Christmas Party Unisex Santa Children Clothing Tree Suit Cosplay Outfits for Kids Includes Dresses',
    image:
      'https://sc04.alicdn.com/kf/H8405edd1e60d42e3849f5f59c9dc187fn/Hot-Sale-Customizable-Green-Christmas-Party-Unisex.jpg',
    priceFrom: 6.5,
    priceTo: 7,
    url: '/inquiry',
    blurb: 'Green Christmas tree suit for kids — customizable unisex holiday look.',
  },
  {
    id: 'gingerbread-onesie',
    cat: 'christmas',
    ali: 'Onesie Pajama',
    name: 'Gingerbread Man Bodysuit Onesie',
    fullTitle:
      'Customizable Halloween Christmas Boys Cosplay Gingerbread Man Costume Brown Polyester Fabric Bodysuit',
    image:
      'https://sc04.alicdn.com/kf/H324dcfc952bb49be991b4e957124aa86d/Customizable-Halloween-Christmas-Boys-Cosplay-Gingerbread-Man.jpg',
    priceFrom: 7.14,
    priceTo: 8.16,
    url: '/inquiry',
    blurb: 'Brown gingerbread bodysuit — a sweet hit for Christmas & Halloween.',
  },
  {
    id: 'bloody-bride',
    cat: 'halloween',
    ali: 'Halloween Costume',
    name: "Adult Bloody Bride Gown with Veil",
    fullTitle:
      'Adult Bloody Bride Costume Red Sleeveless Tulle Tiered Gown Lace Veil Black Belt Halloween Horror Party Stage Wear',
    image: 'https://sc04.alicdn.com/kf/H954ba1514f2c4aad97419e5e793564eco/Adult-Bloody-Bride-Costume-Red-Sleeveless-Tulle.jpg',
    priceFrom: 11.06,
    priceTo: 14.03,
    url: '/inquiry',
    blurb: 'Sleeveless tulle gown with lace veil — horror bride for stage & party.',
  },
  {
    id: 'mummy-kids',
    cat: 'halloween',
    ali: 'Halloween Costume',
    name: "Kids' Horror Mummy Hooded Jumpsuit",
    fullTitle:
      'Kids Horror Mummy Costume Gauze Wrapped Hooded Jumpsuit Beige Tattered Bandage Halloween Party Stage Performance Wear',
    image: 'https://sc04.alicdn.com/kf/Ha51ed5d9259844c9ba85f7240029c82bN/Kids-Horror-Mummy-Costume-Gauze-Wrapped-Hooded.jpg',
    priceFrom: 7.19,
    priceTo: 8.36,
    url: '/inquiry',
    blurb: 'Gauze-wrapped hooded jumpsuit with a tattered bandage look.',
  },
  {
    id: 'skull-king',
    cat: 'halloween',
    ali: 'Halloween Costume',
    name: "Men's Skull King Cosplay Set",
    fullTitle:
      'Mens Skull King Cosplay Costume Blue Muscle Bodysuit Bone Mask Black Cape Purple Tassets Halloween Stage Wear',
    image: 'https://sc04.alicdn.com/kf/He0ac442e61bd4a81823b3bd1476ec99f1/Mens-Skull-King-Cosplay-Costume-Blue-Muscle.png',
    priceFrom: 8.99,
    priceTo: 10.43,
    url: '/inquiry',
    blurb: 'Blue muscle bodysuit, bone mask, cape & tassets — skull king look.',
  },
  {
    id: 'retro-clown',
    cat: 'halloween',
    ali: 'Halloween Costume',
    name: 'Adult Retro Clown Jumpsuit Set',
    fullTitle:
      'Adult Retro Clown Costume Jumpsuit Ruffled Collar Pointed Hat Pompom Two Tone Vintage Halloween Masquerade Party Wear',
    image: 'https://sc04.alicdn.com/kf/H7d9fc6f3da48406e9ec4e5b932ae8b374/Adult-Retro-Clown-Costume-Jumpsuit-Ruffled-Collar.png',
    priceFrom: 17.63,
    priceTo: 20.51,
    url: '/inquiry',
    blurb: 'Two-tone jumpsuit, ruffled collar & pointed hat — vintage circus clown.',
  },
  {
    id: 'prince-charming-boys',
    cat: 'kids',
    ali: 'Princess&Prince Costume',
    name: "Boys' Prince Charming Royal Outfit",
    fullTitle:
      'Kids Halloween Prince Charming Costume Royal King Outfit Long Sleeve Role Play Clothing for Boys',
    image: 'https://sc04.alicdn.com/kf/He5ef59442b51433eb2a7a0618268a5266/Kids-Halloween-Prince-Charming-Costume-Royal-King.png',
    priceFrom: 8.69,
    priceTo: 10.19,
    url: '/inquiry',
    blurb: 'Royal king outfit for little princes — role-play Halloween classic.',
  },
  {
    id: 'dressup-gift-princess',
    cat: 'kids',
    ali: 'Princess&Prince Costume',
    name: "Girls' Princess Dress-up Gift Set",
    fullTitle:
      '3-8 Birthday Gift Little Girl Princess Dress up Clothes Princess Dresses Princess Cape With Crown Toy Gift for Christmas',
    image: 'https://sc04.alicdn.com/kf/H80a2dbf5070048e6a2f2bcc71373e45eS/3-8-Birthday-Gift-Little-Girl-Princess.jpg',
    priceFrom: 5.04,
    priceTo: 5.46,
    url: '/inquiry',
    blurb: 'Dress-up set with cape & crown — a princess gift box for ages 3–8.',
  },
  {
    id: 'sofia-princess-dress',
    cat: 'kids',
    ali: 'Princess&Prince Costume',
    name: 'Sofia Princess Puff-Sleeve Dress',
    fullTitle:
      'Sofia Princess Dress Birthday Costume Puff Sleeve Kids Halloween Christmas Evening Party Rapunzel Tv Movie Princess Dress',
    image: 'https://sc04.alicdn.com/kf/H458ee597df0f4efaadca842f73825e0aC/Sofia-Princess-Dress-Birthday-Costume-Puff-Sleeve.jpg',
    priceFrom: 8.19,
    priceTo: 9.49,
    url: '/inquiry',
    blurb: 'Puff-sleeve princess dress — a storybook party favorite.',
  },
  {
    id: 'pink-nurse-girls',
    cat: 'funny',
    ali: 'Career Day Costume',
    name: "Girls' Pink Nurse Career Set",
    fullTitle:
      'Little Girls Pink Nurse Costume Short Sleeve Pattern Dress With Apron Hat School Career Day Performance Suit',
    image: 'https://sc04.alicdn.com/kf/Hc740d5b177484dea8a216d4437899451J/Little-Girls-Pink-Nurse-Costume-Short-Sleeve.png',
    priceFrom: 8.49,
    priceTo: 9.89,
    url: '/inquiry',
    blurb: 'Pattern dress with apron & hat — career-day nurse for little girls.',
  },
  {
    id: 'firefighter-kids',
    cat: 'funny',
    ali: 'Career Day Costume',
    name: "Kids' Firefighter Stage Set",
    fullTitle:
      "Children's Halloween Firefighter Performance Stage Costumes TV Movie Character Inspired Set With Top Component",
    image: 'https://sc04.alicdn.com/kf/Hc0ae6a3c0ff746eb821f7b0b0622ab02I/Children-s-Halloween-Firefighter-Performance-Stage-Costumes.jpg',
    priceFrom: 5.5,
    priceTo: 6.9,
    url: '/inquiry',
    blurb: 'Character-inspired firefighter stage set — hero for a day.',
  },
  {
    id: 'cop-boys',
    cat: 'funny',
    ali: 'Career Day Costume',
    name: "Boys' Police Costume Set",
    fullTitle:
      'Halloween Cop Costume Black Suit Boys Kids Stage & Dancerwear Cosplay Uniform Set',
    image: 'https://sc04.alicdn.com/kf/Hdfa922e156f641169f26beb84a75416em/Halloween-Cop-Costume-Black-Suit-Boys-Kids.jpg',
    priceFrom: 10.48,
    priceTo: 12.38,
    url: '/inquiry',
    blurb: 'Black cop suit set for boys — uniform cosplay for career day.',
  },
  {
    id: 'surgeon-dr-set',
    cat: 'funny',
    ali: 'Career Day Costume',
    name: '6-Piece Doctor & Surgeon Set',
    fullTitle:
      '6pcs Halloween Clothes Surgeon Dr Set Career Day Cosplay Costume Hospital Nurse Doctor Costume With Stethoscope',
    image: 'https://sc04.alicdn.com/kf/Hefbef72112cd4bc28c0d72b8010a5db2E/6pcs-Halloween-Clothes-Surgeon-Dr-Set-Career.jpg',
    priceFrom: 7.3,
    priceTo: 7.8,
    url: '/inquiry',
    blurb: '6-piece hospital set with stethoscope — role-play kit for kids.',
  },
  {
    id: 'banana-suit',
    cat: 'funny',
    ali: 'Funny Costume',
    name: 'Unisex Funny Banana Suit',
    fullTitle:
      'Adult Unisex Funny Banana Suit Yellow Costume Light Halloween Fruit Fancy Party Festival Dance Costume Funny Banana Costume',
    image: 'https://sc04.alicdn.com/kf/H2704c2647cc84b0db215db3672752e8fo/Adult-Unisex-Funny-Banana-Suit-Yellow-Costume.jpg',
    priceFrom: 5.59,
    priceTo: 6.19,
    url: '/inquiry',
    blurb: 'Light yellow banana suit — an instant gag for any party.',
  },
  {
    id: 'dino-inflatable',
    cat: 'funny',
    ali: 'Funny Costume',
    name: 'Inflatable T-Rex Dinosaur Suit',
    fullTitle:
      'Funny Halloween Dinosaur Inflatable Costume Tyrannosaurus Rex Polyester Cosplay Performance Play Carnival Festivities',
    image: 'https://sc04.alicdn.com/kf/Hb0263d552b464b15ba043d983663d969E/Funny-Halloween-Dinosaur-Inflatable-Costume-Tyrannosaurus-Rex.jpg',
    priceFrom: 17,
    priceTo: 17.9,
    url: '/inquiry',
    blurb: 'Inflatable T-Rex suit — big laughs at carnivals and parades.',
  },
  {
    id: 'shark-mascot',
    cat: 'funny',
    ali: 'Funny Costume',
    name: 'Inflatable Shark Mascot Jumpsuit',
    fullTitle:
      'Cosplay Party Animal Mascot Costume Fancy Dress Funny Carcharias Suit Air Blow up Jaws Jumpsuit Inflatable Shark Costume',
    image: 'https://sc04.alicdn.com/kf/H6f779f33a5094f929263187053271ac7Y/Cosplay-Party-Animal-Mascot-Costume-Fancy-Dress.jpg',
    priceFrom: 12.14,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Air-blow-up shark jumpsuit — mascot-style fancy dress.',
  },
  {
    id: 'king-crown-kids',
    cat: 'props',
    ali: 'Party Mask&Hat&Props',
    name: "Kids' King Crown & Prince Tiara",
    fullTitle:
      'King Crown for Kids Polyester Prince Tiara for Halloween Costume Cosplay Prom Dress up Party Supplies Birthday Headband Unisex',
    image: 'https://sc04.alicdn.com/kf/H6ab53dcd366e4e1c9934230a72f564a2d/King-Crown-for-Kids-Polyester-Prince-Tiara.jpg',
    priceFrom: 0.7,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Polyester king crown & tiara — an easy add-on to any royal look.',
  },
  {
    id: 'phantom-mask',
    cat: 'props',
    ali: 'Party Mask&Hat&Props',
    name: 'Phantom Half-Face Carnival Mask',
    fullTitle:
      'Halloween Carnival Half-Face Phantom Mask One-Eyed Phantom of the Opera Mask Dance Party Nightclub Mask',
    image: 'https://sc04.alicdn.com/kf/Hc5db7cb48cb846d8b2089005a6a5fcf2t/Halloween-Carnival-Half-Face-Phantom-Mask-One.jpg',
    priceFrom: 1.67,
    priceTo: 3.54,
    url: '/inquiry',
    blurb: 'Half-face Phantom of the Opera mask — masquerade nightclub hit.',
  },
  {
    id: 'xmas-tutu-girls',
    cat: 'christmas',
    ali: 'Christmas&Thanksgiving',
    name: "Girls' Christmas Tutu Party Skirt",
    fullTitle:
      'Christmas Tutu Skirt for Girls Puffy Tulle Party Dress with Gold Foil Christmas Tree Reindeer Print Cosplay Dress',
    image: 'https://sc04.alicdn.com/kf/H89e6d033bc3843388fa9b019a6cbcebcN/Christmas-Tutu-Skirt-for-Girls-Puffy-Tulle.jpg',
    priceFrom: 2.78,
    priceTo: 2.8,
    url: '/inquiry',
    blurb: 'Puffy tulle tutu with tree & reindeer foil print — festive favorite.',
  },
  {
    id: 'golden-santa',
    cat: 'christmas',
    ali: 'Christmas&Thanksgiving',
    name: "Men's Golden Santa Claus Full Set",
    fullTitle:
      'Golden Santa Claus Cosplay Costume Adult Men Christmas Suit Plush Top Pants Hat Beard Full Set Adult Performance Party Set Suit',
    image: 'https://sc04.alicdn.com/kf/H3589b23b6bbf4cce8ffc75599b3dbe42L/Golden-Santa-Claus-Cosplay-Costume-Adult-Men.jpg',
    priceFrom: 15.48,
    priceTo: 21.85,
    url: '/inquiry',
    blurb: 'Plush golden Santa suit with hat & beard — deluxe performance set.',
  },
  {
    id: 'miles-morales-spiderman',
    cat: 'movie',
    ali: '1688 - Superhero (Spider-Man / Miles Morales)',
    name: 'Miles Morales Spider-Man Style Bodysuit',
    fullTitle:
      'Spider-Verse hero bodysuit — Miles Morales style muscle-print one-piece, kids & adult sizes',
    image: '/products/miles-morales-spiderman.jpg',
    priceFrom: 4.96,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Into the Spider-Verse hero look — kids & adult sizes.',
  },
  {
    id: 'spider-gwen',
    cat: 'movie',
    ali: '1688 - Superhero (Spider-Gwen)',
    name: 'Spider-Gwen Style Bodysuit',
    fullTitle:
      'Spider-Gwen style zipped muscle bodysuit — Spider-Verse cosplay for kids & adults',
    image: '/products/spider-gwen.jpg',
    priceFrom: 6.76,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Spider-Gwen style with printed muscle & web details.',
  },
  {
    id: 'iron-spider',
    cat: 'movie',
    ali: '1688 - Superhero (Iron Spider)',
    name: 'Iron Spider Style Bodysuit',
    fullTitle:
      'Iron Spider style one-piece muscle bodysuit — armored hero cosplay for kids & adults',
    image: '/products/iron-spider.jpg',
    priceFrom: 6.76,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Armored Iron Spider look with metallic print accents.',
  },
  {
    id: 'venom-symbiote',
    seoTitle: "Wholesale Symbiote Bodysuit - Black Hero Suit Manufacturer",
    cat: 'movie',
    ali: '1688 - Superhero (Venom)',
    name: 'Venom Symbiote Style Bodysuit',
    fullTitle:
      'Venom symbiote style muscle bodysuit — black hero one-piece for kids & men, cross-border favorite',
    image: '/products/venom-symbiote.jpg',
    priceFrom: 7.44,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Black symbiote muscle suit — a cross-border bestseller.',
  },
  {
    id: 'red-tactical-bodysuit-cowl-suit',
    cat: 'movie',
    ali: "1688 - Costume (Red Tactical Suit)",
    name: "Red Tactical Bodysuit with Cowl",
    fullTitle:
      "Men's Red Tactical Bodysuit Full-Body Armour Suit with Cowl, Gloves and Thigh Holster - Stage and Cosplay Costume",
    image: '/products/red-tactical-bodysuit-cowl-suit.jpg',
    priceFrom: 28.93,
    priceTo: 33.56,
    url: '/inquiry',
    blurb: 'Multi-panel red armour suit with moulded chest plates, black reinforced knees, utility belt, thigh holster and detachable cowl.',
  },
  {
    id: 'spiderman-peter-parker',
    cat: 'movie',
    ali: '1688 - Superhero (Peter Parker)',
    name: 'Spider-Man Movie Style Bodysuit (Peter Parker)',
    fullTitle:
      'Marvel Spider-Man 4 Peter Parker style muscle one-piece — movie same-style Halloween cosplay',
    image: '/products/spiderman-peter-parker.jpg',
    priceFrom: 7.89,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Movie-grade print with 3D muscle shading.',
  },
  {
    id: 'venom-carnage-red',
    cat: 'movie',
    ali: '1688 - Superhero (Carnage)',
    name: 'Carnage Red Venom Style Bodysuit',
    fullTitle:
      'Venom 2 red Carnage style hero one-piece — movie same-style Halloween performance bodysuit',
    image: '/products/venom-carnage-red.jpg',
    priceFrom: 6.76,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Red Carnage hero print — bold and screen-accurate.',
  },
  {
    id: 'lightning-venom',
    cat: 'movie',
    ali: '1688 - Superhero (Iridescent Venom)',
    name: 'Flash Venom Style Bodysuit',
    fullTitle:
      'Flashy Venom style iridescent one-piece — glowing web print for stage & Halloween',
    image: '/products/lightning-venom.jpg',
    priceFrom: 9.01,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Iridescent flash print that pops under stage lights.',
  },
  {
    id: 'venom-blackpanther-kids',
    cat: 'movie',
    ali: '1688 - Superhero (Kids multi-character)',
    name: 'Venom & Black Panther Style Kids Bodysuit',
    fullTitle:
      'Venom series & Black Panther style kids muscle bodysuit with hood — hero cosplay one-piece for children',
    image: '/products/venom-blackpanther-kids.jpg',
    priceFrom: 7.44,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Hooded hero muscle suit — little heroes’ favorite.',
  },
  {
    id: 'captain-america-muscle',
    cat: 'movie',
    ali: '1688 - Superhero (Captain America)',
    name: 'Captain America Style Muscle Bodysuit',
    fullTitle:
      'Avengers Captain America style kids muscle one-piece — star-print hero bodysuit for Halloween',
    image: '/products/captain-america-muscle.jpg',
    priceFrom: 7.44,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Shield-star print with padded muscle silhouette.',
  },
  {
    id: 'deadpool-cosplay',
    cat: 'movie',
    ali: '1688 - Superhero (Deadpool)',
    name: 'Deadpool Style Cosplay Bodysuit',
    fullTitle:
      'Deadpool style stage performance bodysuit — red & black hero one-piece for kids & men',
    image: '/products/deadpool-cosplay.jpg',
    priceFrom: 7.89,
    priceTo: null,
    url: '/inquiry',
    blurb: 'The wisecracking merc — red & black muscle suit.',
  },
  {
    id: 'wolverine-deadpool3',
    cat: 'movie',
    ali: '1688 - Superhero (Wolverine)',
    name: 'Wolverine Style Cosplay Bodysuit',
    fullTitle:
      'Wolverine & Deadpool 3 style cosplay one-piece — claw-print hero bodysuit for stage',
    image: '/products/wolverine-deadpool3.jpg',
    priceFrom: 7.89,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Claw-print hero suit from the big-screen duo.',
  },
  {
    id: 'black-spider-hero-bodysuit',
    cat: 'movie',
    ali: 'Superhero Costume',
    name: 'Black Spider Hero Bodysuit',
    fullTitle:
      'Black Spider Hero Cosplay Bodysuit Superhero Jumpsuit Adult Halloween Zentai Costume',
    image: '/products/black-spider-hero-bodysuit.jpg',
    images: [
      '/products/black-spider-hero-bodysuit.jpg',
      '/products/black-spider-hero-bodysuit-2.jpg',
      '/products/black-spider-hero-bodysuit-3.jpg',
    ],
    priceFrom: 4,
    priceTo: 5.9,
    url: '/inquiry',
    blurb: 'Web-print black hero one-piece with mask — a full-body suit for Halloween and cons.',
  },
  {
    id: 'hero-capes-set',
    cat: 'props',
    ali: '1688 - Superhero capes & accessories',
    name: 'Marvel Superhero Capes Set',
    fullTitle:
      'Reversible hero capes — Spider-Man, Superman, Captain America, Batman & Iron Man styles for stage & parade',
    image: '/products/hero-capes-set.jpg',
    priceFrom: 2.03,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Five-in-one hero cape set — instant costume upgrade.',
  },
  {
    id: 'glow-ghost-cape-kids',
    cat: 'halloween',
    ali: '1688 - Halloween (glow ghost cape set)',
    name: "Kids' Glow-in-the-Dark Ghost Cape Set",
    fullTitle:
      'Kids glow in the dark ghost hooded cape with light-up face mask Halloween party costume for boys and girls',
    image: '/products/glow-ghost-cape-kids.jpg',
    priceFrom: 3.85,
    priceTo: null,
    blurb: 'Glowing ghost hood and cape with a light-up face — the piece parents are buying in volume this season.',
  },
  {
    id: 'idol-stage-costume-set',
    cat: 'kids',
    ali: '1688 - Kids stage (idol performance set)',
    name: "Girls' Idol Stage Costume Set",
    fullTitle:
      'Girls idol stage costume set pop singer performance outfit for kids dance show party fancy dress',
    image: '/products/idol-stage-costume-set.jpg',
    priceFrom: 7.42,
    priceTo: null,
    blurb: 'Stage-ready sparkle set for girls — the performance look behind this season\'s biggest kids costume trend.',
  },
  {
    id: 'christmas-baby-bodysuit-set',
    cat: 'christmas',
    ali: '1688 - Christmas (infant bodysuit set)',
    name: "Baby's Christmas 4-Piece Bodysuit & Tutu Set",
    fullTitle:
      'Baby first Christmas outfit 4 piece set santa bodysuit tutu skirt headband for infant girls holiday party',
    image: '/products/christmas-baby-bodysuit-set.jpg',
    priceFrom: 6.65,
    priceTo: null,
    blurb: 'Four-piece infant Christmas set with bodysuit, tutu and headband — built for first-holiday photos.',
  },
  {
    id: 'tactical-ghost-mask',
    cat: 'props',
    ali: '1688 - Props (tactical ghost half-mask)',
    name: 'Tactical Ghost Half-Mask with Mesh Eyes',
    fullTitle:
      'Tactical ghost mask skull half face cover with mesh eyes for Halloween party cosplay costume accessory',
    image: '/products/tactical-ghost-mask.jpg',
    priceFrom: 1.43,
    priceTo: null,
    blurb: 'Mesh-eyed tactical half-mask — a low-cost add-on that lifts every order value.',
  },
  {
    id: 'kids-stealth-ninja-set',
    cat: 'kids',
    ali: 'Kids Costume (stealth ninja)',
    name: "Kids' Stealth Ninja Costume Set",
    fullTitle:
      'Kids Stealth Ninja Costume Set Black Hooded Jumpsuit with Mask Belt and Accessories for Boys Halloween Cosplay Party',
    image: '/products/kids-stealth-ninja-set.jpg',
    priceFrom: 7.2,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Hooded black ninja jumpsuit with belt and accessories — a top-selling generic kids look.',
  },
  {
    id: 'kids-witch-dress-hat',
    cat: 'kids',
    ali: 'Kids Costume (purple witch)',
    name: "Girls' Purple Witch Dress & Bat Wings",
    fullTitle:
      'Girls Purple Witch Costume Tiered Tulle Dress with Bat Wings and Headband Halloween Party Fancy Dress for Kids',
    image: '/products/kids-witch-dress-hat.jpg',
    priceFrom: 6.19,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Tiered purple-and-black witch dress with mesh wings — the classic witch look, no licence needed.',
  },
  {
    id: 'kids-astronaut-suit',
    cat: 'kids',
    ali: 'Career Day Costume (astronaut)',
    name: "Kids' Astronaut Space Suit with Helmet",
    fullTitle:
      'Kids Astronaut Costume White Space Jumpsuit with Hooded Helmet Spaceman Suit for Halloween Career Day Cosplay',
    image: '/products/kids-astronaut-suit.jpg',
    priceFrom: 6.9,
    priceTo: null,
    url: '/inquiry',
    blurb: 'White space jumpsuit with hooded helmet — the generic version of the best-selling space-ranger look.',
  },
  {
    id: 'hooded-ghost-robe',
    cat: 'halloween',
    ali: 'Halloween Costume (hooded ghost cloak)',
    name: 'Tattered Hooded Ghost Cloak',
    fullTitle:
      'Adult Tattered Hooded Ghost Cloak Black Hooded Robe Cape Halloween Horror Fancy Dress Unisex',
    image: '/products/hooded-ghost-robe.jpg',
    priceFrom: 2.72,
    priceTo: null,
    url: '/inquiry',
    blurb: 'Tattered hooded cloak — the generic hooded-ghost silhouette, at an entry price that sells in volume.',
  },
  {
    id: 'kids-stealth-ninja-costume',
    seoTitle: "Boys' Stealth Ninja Costume - Wholesale Kids Ninja Suit",
    cat: 'kids',
    ali: 'Kids Ninja Costume',
    name: 'Kids Stealth Ninja Costume',
    fullTitle:
      'Kids Boys Stealth Ninja Costume Black Hooded Jumpsuit with Face Mask Halloween Party Fancy Dress OEM',
    image: '/products/kids-stealth-ninja-costume.jpg',
    priceFrom: 5.13,
    priceTo: 5.95,
    url: '/inquiry',
    blurb: 'Hooded black ninja suit with face mask and sash — the quiet costume boys agree to wear.',
  },
  {
    id: 'toddler-dino-jumpsuit',
    cat: 'kids',
    ali: 'Toddler Dinosaur Costume',
    name: 'Toddler Hooded Dino Jumpsuit',
    fullTitle:
      'Toddler Hooded Dinosaur Jumpsuit Green Fleece Romper with Tail and Shoe Covers Kids Animal Costume',
    image: '/products/toddler-dino-jumpsuit.jpg',
    priceFrom: 6.02,
    priceTo: 6.98,
    url: '/inquiry',
    blurb: 'Fleece dino romper with hood, tail and booties — warm enough for a stroller, easy to get on.',
  },
  {
    id: 'kids-red-fox-jumpsuit',
    cat: 'kids',
    ali: 'Kids Animal Costume',
    name: 'Kids Red Fox Jumpsuit',
    fullTitle:
      'Kids Red Fox Animal Onesie Jumpsuit Hooded with Tail Children Stage Performance Costume Carnival OEM',
    image: '/products/kids-red-fox-jumpsuit.jpg',
    priceFrom: 6.41,
    priceTo: 7.44,
    url: '/inquiry',
    blurb: 'One-piece red fox suit with hood and tail — reads instantly on stage and in photos.',
  },
  {
    id: 'toddler-witch-dress-hat',
    cat: 'kids',
    ali: 'Toddler Witch Costume',
    name: 'Toddler Witch Dress with Hat',
    fullTitle:
      'Toddler Girls Witch Dress with Pointed Hat Purple Black Tulle Halloween Party Costume Kids Fancy Dress',
    image: '/products/toddler-witch-dress-hat.jpg',
    priceFrom: 5.49,
    priceTo: 6.37,
    url: '/inquiry',
    blurb: 'Purple-and-black tulle dress with a matching pointed hat — the toddler witch, without the makeup.',
  },
  {
    id: 'womens-gothic-witch-gown',
    seoTitle: "Wholesale Gothic Witch Gown - Women's Witch Costume",
    cat: 'halloween',
    ali: 'Halloween Costume (gothic witch gown)',
    name: "Women's Gothic Witch Gown",
    fullTitle:
      "Women's Gothic Witch Long Gown Flame Skull Print Mesh Dress Halloween Dark Fantasy Costume OEM",
    image: '/products/womens-gothic-witch-gown.jpg',
    priceFrom: 12.08,
    priceTo: 14.01,
    url: '/inquiry',
    blurb: 'Flame-and-skull printed mesh over a full skirt — a witch gown that photographs as a hero piece.',
  },
  {
    id: 'mens-ringmaster-tailcoat',
    seoTitle: "Ringmaster Tailcoat - Wholesale Circus Ringmaster Costume",
    cat: 'funny',
    ali: 'Ringmaster Tailcoat',
    name: "Men's Ringmaster Tailcoat",
    fullTitle:
      "Men's Black Ringmaster Tailcoat Stage Performance Jacket Vintage Circus Fancy Dress Costume OEM",
    image: '/products/mens-ringmaster-tailcoat.jpg',
    priceFrom: 10.99,
    priceTo: 12.75,
    url: '/inquiry',
    blurb: 'Tailored black tailcoat that carries ringmaster, vampire and gothic looks with one jacket.',
  },
  {
    id: 'womens-camo-jumpsuit',
    seoTitle: "Wholesale Camo Jumpsuit Costume - Women's Tactical Suit",
    cat: 'funny',
    ali: 'Camo Jumpsuit Costume',
    name: "Women's Camo Utility Jumpsuit",
    fullTitle:
      "Women's Camo Print Utility Jumpsuit Sleeveless Zip Front Multi Pocket Halloween Army Costume OEM",
    image: '/products/womens-camo-jumpsuit.jpg',
    priceFrom: 12.33,
    priceTo: 14.3,
    url: '/inquiry',
    blurb: 'Zip-front camo jumpsuit with cargo pockets — works as army, hunter or workwear costume.',
  },
  {
    id: 'witch-broom-prop',
    cat: 'props',
    ali: 'Witch Broom Prop',
    name: 'Gothic Witch Broom Prop',
    fullTitle:
      'Gothic Witch Broom Prop Braided Handle Halloween Decoration Witch Cosplay Accessory Party Prop',
    image: '/products/witch-broom-prop.jpg',
    priceFrom: 4.63,
    priceTo: 5.37,
    url: '/inquiry',
    blurb: 'Braided, twisted-handle broom that finishes a witch look — the cheapest add-on in the cart.',
  },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const productsIn = (catId) => PRODUCTS.filter((p) => p.cat === catId);
export const formatPrice = (p) =>
  p.priceFrom == null
    ? 'Wholesale price on request'
    : `From $${p.priceFrom.toFixed(2)} / pc`;
export const priceRange = (p) =>
  p.priceFrom == null
    ? 'Wholesale price on request'
    : p.priceTo && p.priceTo > p.priceFrom
      ? `$${p.priceFrom.toFixed(2)}–${p.priceTo.toFixed(2)} / piece`
      : `From $${p.priceFrom.toFixed(2)} / piece`;

export const PRODUCT_TYPE_OPTIONS = [
  'Halloween Costumes',
  'Superhero, Movie & TV',
  'Anime & Cosplay',
  'Kids, Princess & Party',
  'Funny, Career & Novelty',
  'Christmas & Thanksgiving',
  'Party Masks, Hats & Props',
  'Custom OEM / ODM (my own design)',
];
