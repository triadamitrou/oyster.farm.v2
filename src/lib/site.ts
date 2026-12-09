/**
 * Jurassic Seafarms, version two: the luxury house.
 *
 * Every fact and every line of copy lives here.
 *
 * Sources:
 *   jurassicseafarms.co.uk, read 7 November 2026: Portland Harbour,
 *     Integrated Multi Trophic Aquaculture, Pacific Oysters and Sugar Kelp
 *     side by side, no chemicals, fertilisers or fresh water, Lydia and
 *     Andy taking over in 2022, the kelp's uses, hello@ email, registered
 *     address.
 *   The farm, 8 November 2026: the oysters are premium, high yield and
 *     larger than usual.
 *   The brief ("oyster farms.pptx", 10 November 2026): mussels as a third
 *     line, the page list, ambassadors, events with film, farm tours,
 *     recipes and how to shuck, values, shop for consumers and
 *     wholesale.
 *
 * STOCK PHOTOGRAPHS (Pexels, free licence), standing in until the farm
 * has its own styled photography; every file is named stock-*:
 *   stock-oyster-plate  Rachel Claire, photo 5491014
 *   stock-natural       photo 8112245
 *   stock-mignonette    Elle Hughes, photo 2647936
 *   stock-gathered      photo 9397240
 *   stock-plate-lemon   cottonbro studio, photo 6953375
 *   stock-mussels       Julia Filirovska, photo 8250719
 *   stock-farm-1 to -4  Philippe Serrand, photos 18720409, 18720410,
 *                       18716645, 18720411. These are oyster farms at
 *                       Cancale, Brittany, not Portland Harbour.
 *
 * PASTED PHOTOGRAPHS, supplied in chat with no source recorded; the
 * rights to each are to be confirmed before launch:
 *   oysters-stack, oysters-platter-lemon, ref-farm-tour, ref-tasting
 *
 * DRAFT, for the farm to approve: the process steps for mussels, the
 * tasting notes, pack sizes and the event formats are written for this
 * mock-up from the brief, not published by the farm. No prices, names,
 * dates or ambassadors are invented; where those belong the page keeps a
 * silent frame.
 */

export const site = {
  name: "Jurassic Seafarms",
  tagline: "Finest quality Oysters, Jurassic Coast, Dorset",
  farm: "Portland Harbour, Dorset",
  // What the Contact page map searches for. The farm's exact address and
  // collection point are not yet known: replace with the address or a pin.
  mapQuery: "Portland Harbour, Dorset",
  email: "hello@jurassicseafarms.co.uk",
  // Company details as shown on the Companies House register, read
  // 2 December 2026. UK company websites must show the registered name,
  // number, place of registration and registered office (the 2015
  // Names and Trading Disclosures Regulations, regs 24 and 25). The
  // farm's own site still shows an older Petersfield address: to confirm.
  company: { name: "Jurassic Sea Farms Ltd", number: "11433409", registeredIn: "England and Wales" },
  registered: ["Unit 10-11 Innovation Place", "Douglas Drive", "Godalming", "GU7 1JX"],
  since: 2022,
  // The farm's own accounts. Neither is linked from jurassicseafarms.co.uk
  // and neither could be confirmed, so the addresses are left empty: paste
  // the full address into href and the tile becomes a link.
  social: [
    { name: "Instagram", href: "", handle: "" },
    { name: "Facebook", href: "", handle: "" },
  ],
};

/** The reasons people write, each opening an email with its subject filled in. */
export const enquiries = [
  { title: "Orders and collection", body: "Questions about an order or a collection time.", subject: "Order enquiry" },
  { title: "Trade and wholesale", body: "Regular supply for restaurants, fishmongers and shops.", subject: "Wholesale enquiry" },
  { title: "Volunteering", body: "Lend a hand on the farm.", subject: "Volunteering" },
];

export function mailto(subject?: string) {
  return `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
}

export const nav = [
  { label: "Oysters", href: "/oysters/" },
  { label: "About us", href: "/about/" },
  { label: "Coming soon", href: "/coming-soon/" },
  { label: "Work & Contact Us", href: "/contact/" },
];

/* --------------------------------------------------------- coming soon */

/** What is on its way, with the season it is due. Dates and points from the farm, December 2026. */
export const comingSoon: { key: string; when: string; title: string; body: string; points?: string[]; cards?: { n: string; label: string; title: string; points: string[]; image: string; alt: string }[] }[] = [
  {
    key: "mussels",
    when: "Spring 2027",
    title: "Mussels",
    body: "Naturally grown beneath the surface, our mussels will complement our Oyster farm, making greater use of the water column and contributing to a diverse marine environment.",
  },
  {
    key: "bristol-bath",
    when: "Spring 2027",
    title: "Expanding into Bristol and Bath",
    body: "We are looking to spread beyond Dorset, with plans to bring our Oysters to Bristol and Bath through new locations, events and experiences.",
    points: [
      "Potential Oyster tasting events and pop-ups.",
      "Potential collaborations with local hospitality and drinks businesses.",
      "Future click-and-collect locations.",
    ],
  },
  {
    key: "experiences",
    when: "Summer 2027",
    title: "Tours and Oyster experiences",
    body: "Discover our farm on the waters of Portland Harbour or bring a taste of the coast to your private event with freshly shucked Oysters served on ice.",
    // Three things on offer, each a photograph with its points beneath,
    // in a row that scrolls sideways on smaller screens. The farm tours
    // points are the farm's; the tastings and events points are drawn
    // from wording already on the page, for the farm to approve. The
    // tastings and events photographs are stock, not the farm's own.
    cards: [
      {
        n: "I",
        label: "Farm tours",
        title: "Behind the scenes.",
        image: "/img/ref-farm-tour.jpg",
        alt: "An Oyster farmer lifting a net of Oysters aboard a boat",
        points: [
          "Behind-the-scenes insights into Oyster cultivation and harvesting.",
          "Opportunities to learn about sustainable marine farming.",
          "Opportunities to experience Oysters directly from the farm.",
        ],
      },
      {
        n: "II",
        label: "Oyster tastings",
        title: "At the table.",
        image: "/img/ref-tasting.jpg",
        alt: "Oysters on ice with two glasses of sparkling wine, a hand squeezing lemon over them",
        points: ["Private Oyster tasting experiences.", "Freshly shucked Oysters, served on ice."],
      },
      {
        n: "III",
        label: "Private events",
        title: "A taste of the coast.",
        image: "/img/stock-mignonette.jpg",
        alt: "A round platter of Oysters with a bowl of mignonette at its centre",
        points: ["Weddings, parties and private gatherings.", "A taste of the coast, brought to the event."],
      },
    ],
  },
  // No date yet: further ahead than the rest, so it closes the timeline.
  {
    key: "scallops",
    when: "In the future",
    title: "Scallop cultivation",
    body: "Looking further ahead, we are exploring the cultivation of scallops alongside our Oysters and mussels. Plans are at an early stage, and we will share more as they develop.",
  },
];

/* ------------------------------------------------------------ products */

export type Step = { n: string; title: string; sub?: string; body: string; note?: string; image?: string };

export type Line = {
  slug: "oysters" | "mussels" | "kelp";
  name: string;
  latin: string;
  kicker: string;
  /** One line, set large on the home page. */
  line: string;
  intro: string;
  image: string | null;
  alt: string;
  notes?: { label: string; value: string }[];
  steps: Step[];
  /** A few lines above the process rail. */
  processIntro?: string;
  /** A closing card for the process rail: a photograph and a link. */
  processEnd?: { image: string; alt: string; label: string; href: string };
  /** Extra blocks, used by the kelp page for benefits and uses. */
  uses?: { title: string; body: string }[];
  /** The species in brief, with spaces the farm will fill in its own words. */
  species?: { title: string; body: string; special: string; sizes: { name: string; body: string; use: string }[] };
  /** How the farm grows them: a space waiting on the farm's own account. */
  grown?: { title: string; body?: string; layers: { depth: string; title: string; body: string }[] };
  /** Nutrition, placed near the foot of the page. */
  nutrition?: { title: string; lede: string; items: { name: string; body: string }[]; close: string };
  /** A full-screen opening in place of the usual one: a line, its last words in italic. */
  showcase?: { image: string; alt: string; lead: string; em: string };
};

export const lines: Line[] = [
  {
    slug: "oysters",
    name: "Pacific Oysters",
    latin: "Crassostrea gigas",
    kicker: "The signature",
    line: "Grown large, in gin-clear water, beneath the cliffs of Portland.",
    intro:
      "Premium, high-yield Oysters, grown larger than usual in the sheltered water of Portland Harbour, using a system the farm developed for this one stretch of sea. No feed, no chemicals, no fresh water: they take everything they need from the tide, and leave the harbour cleaner for it.",
    image: "/img/oysters-pile.jpg",
    alt: "A heap of freshly lifted Pacific Oysters",
    showcase: {
      image: "/img/stock-oyster-plate.jpg",
      alt: "Three opened Oysters on a white plate with lemon, seen from above on a dark table",
      lead: "An Oyster worth",
      em: "the journey",
    },
    // The species paragraph is general knowledge about Crassostrea gigas.
    // Every "xxxxx" is a space for the farm's own words.
    species: {
      title: "The Pacific Oyster",
      body: "The Pacific Oyster, Crassostrea gigas, is a cupped Oyster: a deep, rounded lower shell with a frilled edge, holding a full, plump meat. It comes from the Pacific coast of Asia, is now the most widely farmed Oyster in the world, and can be enjoyed all year round. It is the one Oyster the farm grows.",
      special: "Grown in the waters of Portland Harbour, our Oysters benefit from a naturally rich marine environment and our carefully developed farming methods. Together, these create the clean, fresh taste that our customers know and love.",
      // The farm grows the Pacific oyster only, in a large and a small
      // size. What sets each apart, and what each is best used for, is
      // for the farm to write.
      sizes: [
        { name: "Large", body: "A generous Oyster with room in the shell for a spoonful of garlic butter and scattering of breadcrumbs.", use: "Grilling or baking in the shell. We’ve tried air frying them too which turn out lovely!" },
        { name: "Small", body: "Delicate, bite-sized Oysters offering a fresh taste of the sea in a smaller shell.", use: "Enjoying raw, served chilled on ice, or as part of a seafood platter." },
      ],
    },
    grown: {
      // This section is about why Oyster farming is good for the sea. How
      // the Oysters are produced belongs to the process rail above it.
      title: "Giving back to the ocean.",
      // The water column, top to bottom, in the farm's own sentences from
      // jurassicseafarms.co.uk, each placed at the depth it describes.
      layers: [
        {
          depth: "The surface",
          title: "Gin-clear water",
          body: "Our aquaculture system requires few resources and uses no chemicals, fertilisers or fresh water.",
        },
        {
          depth: "The Oyster bags",
          title: "Natural filtration",
          body: "As natural filter feeders, Oysters draw water through their gills, capturing microscopic food and removing excess algae and particles, improving water quality. It is a remarkable process that connects every Oyster to the waters in which it grows.",
        },
        {
          depth: "All around it",
          title: "Sheltering",
          body: "Cleaner water enhances the growth of seagrass and larger seaweeds, in turn sheltering and feeding wide ecological communities.",
        },
      ],
    },
    // Nutrient wording follows the authorised health claims for each
    // nutrient; to be checked by the farm before launch.
    // Wording kept to the nutrition and health claims allowed in Great
    // Britain (retained Regulation 1924/2006 Annex and Regulation 432/2012),
    // checked 3 December 2026 against published figures for raw oysters
    // (McCance and Widdowson 2021, generic "oysters, raw"; USDA for Pacific).
    // Those are database figures, not an analysis of this farm's Oysters:
    // the farm should confirm against its own lab results before launch.
    // "Low in calories" was removed: the rule is 40 kcal per 100 g or less,
    // and raw oysters are about 65 to 81 kcal.
    nutrition: {
      title: "Health benefits",
      lede: "Oysters are naturally high in protein and low in fat, and a source of several vitamins and minerals.",
      items: [
        { name: "Zinc", body: "Naturally high in zinc, which contributes to the normal function of the immune system." },
        { name: "Vitamin B12", body: "Naturally high in vitamin B12, which contributes to the reduction of tiredness and fatigue." },
        { name: "Protein", body: "Naturally high in protein and low in fat." },
        { name: "Omega-3", body: "A natural source of omega-3 fatty acids." },
        { name: "Iron", body: "A source of iron, which contributes to the normal formation of red blood cells and haemoglobin." },
        { name: "Iodine", body: "A source of iodine, which contributes to normal thyroid function." },
      ],
      close: "And above all, a pleasure to enjoy.",
    },
    notes: [
      { label: "Grown", value: "Portland Harbour, Dorset" },
      { label: "Character", value: "Large, full, high yield" },
      { label: "Season", value: "Ask the farm" },
    ],
    // The process wording is the studio's draft of 3 December 2026 for the
    // farm to approve. A "note" is a question for the farm, shown in red
    // on the page until it is answered, then deleted.
    processIntro:
      "Every Oyster begins small. Shaped by the waters of Portland Harbour, nurtured by nature and cared for by hand, each follows a journey from the sea to your table.",
    steps: [
      {
        n: "I",
        title: "Seed",
        sub: "Small beginnings.",
        body: "Our journey begins with young Oysters, sourced from specialist nurseries and introduced to the sheltered waters of Portland Harbour.",
        image: "/img/oyster-bags.jpg",
      },
      {
        n: "II",
        title: "Grow",
        sub: "Shaped by the sea.",
        body: "Suspended beneath the surface, our Oysters grow in permanently submerged waters, feeding naturally on the nutrients carried by the tides. No artificial feed, just the richness of the marine environment.",
        note: "(Explain what makes their farming method different from conventional Oyster farms.)",
      },
      {
        n: "III",
        title: "Tend",
        sub: "Care in every detail.",
        body: "Throughout their growth, our Oysters are carefully monitored and tended by hand. Time, patience and attention to detail are at the heart of everything we do.",
      },
      {
        n: "IV",
        title: "Sort",
        sub: "Selected by hand.",
        body: "As our Oysters mature, they are individually sorted and graded by size, ensuring that each Oyster meets the standards we hold ourselves to.",
        image: "/img/oysters-crate.jpg",
      },
      {
        n: "V",
        title: "Harvest",
        sub: "From our waters to your table.",
        body: "When ready, our Oysters are harvested from Portland Harbour and carefully prepared for their onward journey, bringing a fresh taste of the Dorset coast to your table.",
      },
      {
        n: "VI",
        title: "Depuration",
        sub: "Purified in clean seawater.",
        body: "Before they leave the farm, our Oysters rest in clean seawater, where they naturally filter and purify themselves, so that every Oyster arrives fresh and ready to enjoy.",
        note: "(To confirm with the farm: how depuration is carried out, where and for how long.)",
      },
    ],
    // The last card of the process rail: the finished Oysters and a way to buy them.
    processEnd: { image: "/img/stock-gathered.jpg", alt: "Rows of opened Oysters on crushed ice", label: "Shop our Oysters", href: "/shop/" },
  },
  {
    slug: "mussels",
    name: "Mussels",
    latin: "Mytilus edulis",
    kicker: "The harbour's own",
    line: "Rope-grown in the same clean water as the Oysters.",
    intro:
      "The farm's third line. Mussels, like Oysters, feed only on what the tide brings them, and give the harbour back clearer water in return.",
    image: null,
    alt: "",
    steps: [
      { n: "I", title: "Settle", body: "Young mussels settle on ropes hung in the harbour." },
      { n: "II", title: "Grow", body: "They grow on the ropes, feeding on the plankton the tide carries past." },
      { n: "III", title: "Lift", body: "The ropes are lifted, and the mussels cleaned and graded." },
      { n: "IV", title: "Harvest", body: "Brought ashore at Portland, ready for the pot." },
    ],
  },
  {
    slug: "kelp",
    name: "Sugar Kelp",
    latin: "Saccharina latissima",
    kicker: "Grown alongside",
    line: "Grown on ropes beneath the Oysters, feeding on what they let fall.",
    intro:
      "Grown on ropes beneath the Oyster bags, the Sugar Kelp benefits from the nutrients dropped by the shellfish, and gives small marine and juvenile species a place to live. A yellowish-brown blade, dimpled at the centre, wavy at the edge, with a subtly salty umami flavour.",
    image: "/img/kelp-close.jpg",
    alt: "Sugar Kelp on its growing rope, close up",
    notes: [
      { label: "Grown", value: "Beneath the Oyster lines" },
      { label: "Flavour", value: "Subtly salty, umami" },
      { label: "Rich in", value: "Iodine, trace minerals" },
    ],
    steps: [
      { n: "I", title: "Seed", body: "Kelp is seeded onto ropes and set beneath the Oyster bags.", image: "/img/kelp-rope.jpg" },
      { n: "II", title: "Grow", body: "It feeds on the nutrients the Oysters let fall, sequestering carbon as it grows." },
      { n: "III", title: "Harvest", body: "Lifted from the water by hand, rope by rope.", image: "/img/kelp-harvest.jpg" },
      { n: "IV", title: "Land", body: "Brought ashore at Portland for the kitchen, the field and the lab." },
    ],
    uses: [
      {
        title: "The kitchen",
        body: "Popular in Eastern cuisine and ideal for soups and salads. A little goes a long way. Long used as a gelling agent in food and cosmetics, and even found in ice cream.",
      },
      {
        title: "Agriculture",
        body: "Seaweed enhances plant growth, boosts crop yields and improves stress tolerance, helping plants defend against frost, pest and disease.",
      },
      {
        title: "Industry and medicine",
        body: "Bioplastics, wound dressings, drug delivery and tissue engineering, through seaweed's natural biocompatibility and antimicrobial properties.",
      },
    ],
  },
];

export const lineBySlug = (s: string) => lines.find((l) => l.slug === s);

/* ---------------------------------------------------------------- shop */

export type Pack = { label: string; detail?: string; price: number | null };
export type ShopItem = {
  key: string;
  kicker: string;
  name: string;
  line: string;
  image: string | null;
  alt: string;
  grades?: string[];
  /** What a grade means, shown under the size buttons. */
  gradeNote?: string;
  /** A sentence or two for the product's own page. */
  about: string;
  /** Keeping and serving, in one line each. */
  care: string[];
  packs: Pack[];
};

/**
 * Pack sizes follow how UK sellers usually offer them for collection:
 * oysters by the half dozen and dozen with a size grade, mussels and
 * kelp by weight. They are examples to agree with the farm.
 */
export const shop: { consumer: ShopItem[]; note: string } = {
  note: "Collection from Portland Harbour. Collection times confirmed with the farm.",
  consumer: [
    {
      key: "oysters",
      kicker: "The signature",
      name: "Pacific Oysters",
      line: "Large, full and high yield, sorted by hand.",
      image: "/img/oysters-pile.jpg",
      alt: "Pacific Oysters, freshly lifted",
      grades: ["n°2", "n°3", "n°4"],
      gradeNote: "The lower the number, the larger the Oyster. n°3 is the classic size for the table.",
      about: "Premium, high-yield Pacific Oysters, grown larger than usual in Portland Harbour and sorted by hand. Sold live, in the shell.",
      care: ["Care and keeping instructions will be provided with the purchase confirmation."],
      packs: [
        { label: "Half dozen", detail: "6 Oysters", price: null },
        { label: "One dozen", detail: "12 Oysters", price: null },
        { label: "Two dozen", detail: "24 Oysters", price: null },
        { label: "Four dozen", detail: "48 Oysters", price: null },
      ],
    },
  ],
};

export const wholesale = {
  title: "For restaurants, fishmongers and shops",
  body: "Regular supply of Oysters from Portland Harbour, by arrangement with the farm.",
  points: [
    { title: "Standing orders", body: "Weekly or seasonal supply, agreed directly." },
    { title: "Grades to suit", body: "Sorted to the size the kitchen needs." },
  ],
};

/* -------------------------------------------------------------- serving */

export const serving = [
  { title: "Natural", body: "Nothing but the Oyster. Perhaps a drop of lemon.", image: "/img/stock-natural.jpg", alt: "Opened Oysters on a dark stone surface" },
  { title: "Mignonette", body: "Shallot, red wine vinegar, cracked pepper.", image: "/img/stock-mignonette.jpg", alt: "A round platter of Oysters with a bowl of mignonette at its centre" },
  { title: "Gathered", body: "A platter on ice, and the table becomes an occasion.", image: "/img/oysters-platter-lemon.jpg", alt: "A round platter of opened Oysters on ice with lemon wedges" },
];

/* -------------------------------------------------------------- recipes */

export type Recipe = { slug: string; needs: string; image?: string; alt?: string; title: string; line: string; time: string; serves: string; ingredients: string[]; method: string[] };

export const recipes: Recipe[] = [
  {
    slug: "mignonette",
    needs: "12 Oysters",
    image: "/img/stock-plate-lemon.jpg",
    alt: "Oysters on a plate of ice with lemon, from above",
    title: "Oysters, shallot mignonette",
    line: "The classic, and still the best.",
    time: "10 minutes",
    serves: "12 Oysters",
    ingredients: ["12 Pacific Oysters", "1 banana shallot, very finely diced", "4 tbsp red wine vinegar", "Cracked black pepper", "Crushed ice, to serve"],
    method: ["Stir the shallot into the vinegar with a good grind of pepper. Leave for ten minutes.", "Shuck the Oysters, keeping the liquor in the shell.", "Set them on crushed ice and spoon a little mignonette over each."],
  },
  {
    slug: "grilled",
    needs: "12 Oysters",
    title: "Grilled Oysters, kelp butter",
    line: "Hot from the grill, the sea on top.",
    time: "20 minutes",
    serves: "12 Oysters",
    ingredients: ["12 Pacific Oysters", "100 g soft butter", "1 tbsp dried Sugar Kelp, finely crumbled", "1 lemon, zested", "1 garlic clove, grated"],
    method: ["Beat the butter with the kelp, lemon zest and garlic.", "Shuck the Oysters and leave them in the deep shell.", "Top each with butter and grill hard for 3 to 4 minutes, until bubbling."],
  },
  {
    slug: "moules",
    needs: "1 kg mussels",
    image: "/img/stock-mussels.jpg",
    alt: "A wide pan of steamed mussels",
    title: "Mussels, cider and cream",
    line: "A West Country pot.",
    time: "25 minutes",
    serves: "2",
    ingredients: ["1 kg mussels, cleaned", "1 shallot, sliced", "1 garlic clove, sliced", "200 ml dry cider", "100 ml double cream", "Parsley, chopped"],
    method: ["Soften the shallot and garlic in butter in a wide pan.", "Add the mussels and cider, cover and cook hard for 4 minutes, until they open.", "Stir in the cream and parsley. Discard any that stay closed."],
  },
  {
    slug: "kelp-salad",
    needs: "20 g Sugar Kelp",
    title: "Sugar Kelp and cucumber salad",
    line: "Bright, cold and a little salty.",
    time: "15 minutes",
    serves: "4",
    ingredients: ["20 g dried Sugar Kelp", "1 cucumber", "2 tbsp rice vinegar", "1 tsp sesame oil", "1 tsp toasted sesame seeds"],
    method: ["Soak the kelp in cold water for 10 minutes, drain and slice thinly.", "Slice the cucumber into ribbons.", "Dress both with the vinegar and oil, and finish with sesame."],
  },
];

export const shuck = [
  { title: "Hold", body: "Fold a cloth over the Oyster, flat side up, hinge towards you. Hold it firm on the board." },
  { title: "Find the hinge", body: "Work the tip of the knife into the hinge at a shallow angle. Don't force it." },
  { title: "Twist", body: "Turn the knife like a key. The shell will give with a small pop." },
  { title: "Cut free", body: "Slide the blade along the top shell to cut the muscle, then under the Oyster to free it. Keep the liquor." },
];

/* --------------------------------------------------------------- events */

export const events = [
  {
    key: "tasting",
    kicker: "At the table",
    title: "Oyster tasting",
    body: "The farm's Oysters opened to order and served on ice, for weddings, parties and private events.",
  },
  {
    key: "tours",
    kicker: "On the water",
    title: "Farm tours",
    body: "Out across Portland Harbour to the lines themselves: see the Oysters lifted, the kelp on its ropes, and taste them where they grow.",
    stills: [
      { src: "/img/stock-farm-1.jpg", alt: "Oyster racks at low tide with boats moored beyond" },
      { src: "/img/stock-farm-2.jpg", alt: "Rows of Oyster racks stretching out across a bay" },
      { src: "/img/stock-farm-3.jpg", alt: "A tractor working among Oyster racks at low tide" },
      { src: "/img/stock-farm-4.jpg", alt: "A sheltered bay with Oyster beds along the shore" },
    ],
  },
];

/**
 * "In action": four short silent loops. Stock film (Pexels, cottonbro
 * studio, videos 6952919, 6952917, 6952922, 6952916), standing in until
 * the farm films its own oyster bar.
 */
export const inAction = {
  cap: "Oyster tasting",
  title: "In action",
  body: "A few moments from the table: Oysters on ice, opened and laid out to order.",
  clips: [
    { src: "/video/action-1.mp4", poster: "/img/action-1.jpg", label: "An Oyster being laid on crushed ice" },
    { src: "/video/action-2.mp4", poster: "/img/action-2.jpg", label: "Hands arranging Oysters on a plate of ice" },
    { src: "/video/action-3.mp4", poster: "/img/action-3.jpg", label: "A plate of opened Oysters with lemon, from above" },
    { src: "/video/action-4.mp4", poster: "/img/action-4.jpg", label: "A plate of crushed ice with Oysters behind" },
  ],
};

/* --------------------------------------------------------------- values */

export const values = [
  { title: "Regeneration", body: "Oysters filter the water. The farm leaves the harbour cleaner than it found it.", image: "/img/oyster-bags.jpg" },
  { title: "Nothing added", body: "No feed, no chemicals, no fertiliser, no fresh water. Only the tide.", image: "/img/kelp-underwater.jpg" },
  { title: "By hand", body: "Lifted, sorted and graded by hand, so only the best leaves the farm.", image: "/img/oysters-crate.jpg" },
  { title: "One place", body: "Everything grown in one sheltered harbour on the Jurassic Coast.", image: "/img/kelp-pontoon.jpg" },
  { title: "A drop in the ocean", body: "A small farm, working with the UN Sustainable Development Goals in mind. Many drops make an ocean.", image: "/img/kelp-close.jpg" },
];

/* ---------------------------------------------------------------- house */

export const house = {
  title: "Lydia and Andy",
  lede: "Two people committed to finding another way to produce food, whilst helping to mitigate climate change.",
  turn: "Their backgrounds are not in aquaculture, but they took the brave step of taking over Jurassic Seafarms in 2022, because they wanted to be part of the change, not the problem.",
  imta: "The farm is an Integrated Multi Trophic Aqua Farm: species from different levels of the food chain grown side by side, so the by-products of one become food for another. Think of it as a natural recycling system.",
  // The farm's own words, from the home page of jurassicseafarms.co.uk (read 3 December 2026).
  goals: {
    title: "We work with the United Nations Sustainable Development Goals in mind",
    body: [
      "In 2015, the United Nations member states adopted 17 goals to drive the world towards a sustainable future.",
      "These goals are an urgent call to action for all countries to create a global partnership and a blueprint for peace and prosperity, for both people and the planet.",
      "As a small business, we are but a drop in the ocean. But many drops make up an ocean and we all have a part to play in bringing the Sustainable Development Goals into reality.",
    ],
  },
};

/**
 * The two founders, side by side at the top of About us. The names and
 * introductions are placeholders ("xxxxx") to be replaced with their
 * own words; which founder is in which photograph is for them to say.
 */
export const founders = [
  {
    image: "/img/founder-beach.jpg",
    alt: "One of the founders on the beach, windswept and smiling",
    name: "xxxxx",
    intro: "xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx.",
  },
  {
    image: "/img/founder-boat.jpg",
    alt: "One of the founders at the farm, in oilskins and gloves",
    name: "xxxxx",
    intro: "xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx xxxxx.",
  },
];

export const work = [
  { title: "Restaurants and chefs", body: "Supply for the menu, and a say in what the farm grows next.", subject: "Restaurants" },
  { title: "Fishmongers and shops", body: "Regular supply of Oysters, mussels and kelp.", subject: "Retail" },
  { title: "Ambassadors", body: "Chefs and makers who share the farm's way of doing things.", subject: "Ambassadors" },
  { title: "Kelp partners", body: "Food, agriculture, cosmetics and biomaterials.", subject: "Kelp" },
];
