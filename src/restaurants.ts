// The four restaurant models. Restaurants, menus, prices, reviews and contact details are made up for the prototype.
// Photos are free-to-use images from Unsplash (https://unsplash.com/license), credited in each site's footer.

export type Extra = 'order' | 'reserve' | 'cake' | 'qr';
export type Photo = { id: string; by: string };
export type Item = { name: string; desc: string; price: number; veg: boolean; egg?: boolean; photo?: Photo; tag?: string };

export type Theme = {
  bg: string; text: string; muted: string; accent: string; accentText: string;
  card: string; line: string; soft: string; display: string; dark?: boolean;
};

export type Restaurant = {
  slug: string;
  kind: string;
  usedBy: string;
  special: string;
  extra: Extra;
  name: string;
  tagline: string;
  cuisine: string;
  pureVeg?: boolean;
  hero: { title: string; text: string; photo: Photo; cta: string };
  theme: Theme;
  about: { title: string; text: string; photo: Photo; stats: { v: string; l: string }[] };
  hours: { label: string; days: number[]; open: string; close: string }[]; // days: 0 = Sunday
  menu: { cat: string; items: Item[] }[];
  gallery: Photo[];
  reviews: { text: string; name: string; stars: number }[];
  contact: { area: string; city: string; phone: string };
};

export const photoUrl = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const creditUrl = (by: string) => `https://unsplash.com/@${by}?utm_source=trinity_restaurant_prototype&utm_medium=referral`;

const P = (id: string, by: string): Photo => ({ id, by });
const ALL = [0, 1, 2, 3, 4, 5, 6];

const PH = {
  biryaniHero: P('1589302168068-964664d93dc0', 'shreyaksingh'),
  chickenBiryani: P('1782541370275-6761522e39d1', 'superdelux29'),
  muttonBiryani: P('1631515243349-e0cb75fb8d3a', 'chefmariii'),
  vegBiryani: P('1563379091339-03b21ab4a4f8', 'jadhav24omkar'),
  kebab: P('1705359573325-f2006d5e459f', 'wkndbassist'),
  tikka: P('1772730064951-89b427965dbc', 'dischef'),
  samosa: P('1601050690597-df0568f70950', 'kabircheema'),
  curry: P('1585937421612-70a008356fbe', 'eastcoastkitchen'),
  fineInterior: P('1774989423979-6a7bf5add3f0', 'leoziaja'),
  plated: P('1414235077428-338989a2e8c0', 'jaywennington'),
  steak: P('1663530761401-15eefb544889', 'gyllstrom_photo'),
  salmon: P('1467003909585-2f8a72700288', 'simplethemes'),
  fish: P('1676471926534-d5c9771909fa', 'nimanaseri'),
  chefPlating: P('1775513153018-0c7ac7899751', 'tigredemar'),
  chefGarnish: P('1775497950071-965cf9e20b2f', 'tigredemar'),
  tables: P('1766832255363-c9f060ade8b0', 'ttepavac'),
  longTable: P('1786209677036-1580ca1b280d', 'petepxl'),
  cafeHero: P('1467189386127-c4e5e31ee213', 'heftiba'),
  cappuccino: P('1564327367919-cb377ea6a88f', 'breakslow'),
  croissant: P('1623334044303-241021148842', 'commonboxturtle'),
  pastries: P('1534432182912-63863115e106', 'k_drew'),
  chocoCake: P('1606890737304-57a1ca8a5b62', 'jacob225'),
  birthdayCake: P('1606983340126-99ab4feaa64a', 'stephen2002'),
  pinkCake: P('1621303837174-89787a7d4729', 'xokatierosario'),
  cupcake: P('1563729784474-d77dbb933a9e', 'biglaughkitchen'),
  tieredCake: P('1764380746142-b35392fe7428', 'fotografosamuelcruz'),
  mousse: P('1602351447937-745cb720612f', '__kaouther_'),
  cafeTable: P('1683771419613-0a608d8f5cf6', 'jojoyuen'),
  dosaLeaf: P('1694849789325-914b71ab4075', 'zoshuacolah'),
  idli: P('1741376509166-cbd74b608f5a', 'mayurroxanphotography'),
  filterCoffee: P('1758387941825-a6ecaec9c14d', 'ayyappaa'),
  masalaDosa: P('1668236543090-82eba5ee5976', 'paul19977'),
  meals: P('1625398407796-82650a8c135f', 'saktheeswaran_g'),
  thali: P('1680359871322-aabe6b33eff5', 'prateekjaiswal'),
  idliPlate: P('1632104667384-06f58cb7ad44', 'vathikulam'),
  poori: P('1736239093658-00ce3ad0772f', 'anil_sharma_india'),
};

export const RESTAURANTS: Restaurant[] = [
  /* ------------------------------------------------------------ CLOUD KITCHEN */
  {
    slug: 'biryani',
    kind: 'Cloud kitchen & delivery',
    usedBy: 'Cloud kitchens, biryani houses, takeaways, fast food outlets',
    special: 'Online ordering: cart, delivery or pickup, coupon and order summary',
    extra: 'order',
    name: 'Biryani Bazaar',
    tagline: 'Dum biryani, sealed and slow-cooked. Delivered hot.',
    cuisine: 'Hyderabadi · Mughlai',
    hero: { title: 'Real dum biryani, at your door in 35 minutes.', text: 'Order directly from our website: no app, no extra commission, and 10% off your first order with code BAZAAR10.', photo: PH.biryaniHero, cta: 'Order now' },
    theme: { bg: '#FFFBF5', text: '#2A1608', muted: '#6B5440', accent: '#B91C1C', accentText: '#FFFFFF', card: '#FFFFFF', line: '#F0E2CF', soft: '#FDF0DC', display: '"Playfair Display", Georgia, serif' },
    about: {
      title: 'Cooked the old way, in sealed handis.',
      text: 'Every biryani is layered with long-grain basmati, marinated overnight and slow-cooked on dum. We are a delivery-only kitchen, so everything we spend goes into the food, not the furniture.',
      photo: PH.chickenBiryani,
      stats: [{ v: '35 min', l: 'average delivery' }, { v: '4.6★', l: 'from 2,800 ratings' }, { v: '6 km', l: 'delivery radius' }],
    },
    hours: [{ label: 'Every day', days: ALL, open: '11:30', close: '23:30' }],
    menu: [
      { cat: 'Biryani', items: [
        { name: 'Chicken dum biryani', desc: 'Our bestseller. Served with mirchi ka salan and raita.', price: 289, veg: false, photo: PH.chickenBiryani, tag: 'Bestseller' },
        { name: 'Mutton dum biryani', desc: 'Tender goat meat, slow-cooked with saffron rice.', price: 389, veg: false, photo: PH.muttonBiryani },
        { name: 'Paneer tikka biryani', desc: 'Smoky paneer cubes layered with fragrant rice.', price: 259, veg: true, photo: PH.vegBiryani },
        { name: 'Family pack (serves 4)', desc: 'Chicken biryani, 2 salan, 2 raita and 4 double ka meetha.', price: 999, veg: false, tag: 'Value' },
      ] },
      { cat: 'Starters', items: [
        { name: 'Chicken seekh kebab', desc: 'Four skewers off the charcoal grill, with mint chutney.', price: 249, veg: false, photo: PH.kebab },
        { name: 'Chicken 65', desc: 'Crispy, spicy and tossed with curry leaves.', price: 229, veg: false, tag: 'Spicy' },
        { name: 'Punjabi samosa (2 pcs)', desc: 'Flaky pastry with spiced potato filling.', price: 79, veg: true, photo: PH.samosa },
        { name: 'Paneer 65', desc: 'Crunchy paneer bites with green chilli.', price: 219, veg: true },
      ] },
      { cat: 'Curries & breads', items: [
        { name: 'Butter chicken', desc: 'Creamy tomato gravy, mildly spiced.', price: 279, veg: false, photo: PH.tikka },
        { name: 'Dal makhani', desc: 'Black lentils simmered overnight with butter.', price: 199, veg: true, photo: PH.curry },
        { name: 'Butter naan', desc: 'Soft tandoor bread with butter.', price: 49, veg: true },
        { name: 'Rumali roti', desc: 'Thin handkerchief bread.', price: 39, veg: true },
      ] },
      { cat: 'Desserts & drinks', items: [
        { name: 'Double ka meetha', desc: 'Hyderabadi bread pudding with dry fruits.', price: 99, veg: true },
        { name: 'Qubani ka meetha', desc: 'Stewed apricots with fresh cream.', price: 129, veg: true },
        { name: 'Sweet lassi', desc: 'Thick, chilled and creamy.', price: 79, veg: true },
      ] },
    ],
    gallery: [PH.biryaniHero, PH.muttonBiryani, PH.kebab, PH.tikka, PH.samosa, PH.curry],
    reviews: [
      { text: 'Best biryani in the area and it actually arrives hot. Ordering on the website is cheaper than the apps.', name: 'Imran K.', stars: 5 },
      { text: 'Family pack is fantastic value for weekend dinners.', name: 'Sowmya R.', stars: 5 },
      { text: 'Mutton was very tender. Salan could be spicier for me!', name: 'Harsha V.', stars: 4 },
    ],
    contact: { area: 'Tolichowki', city: 'Hyderabad', phone: '+91 90000 00011' },
  },

  /* ------------------------------------------------------------ FINE DINING */
  {
    slug: 'fine-dining',
    kind: 'Fine dining restaurant',
    usedBy: 'Fine dining, multi-cuisine restaurants, hotels, rooftop lounges',
    special: 'Table reservations with live time slots, plus a tasting menu',
    extra: 'reserve',
    name: 'Ember & Oak',
    tagline: 'Wood-fire cooking, seasonal plates, one long evening.',
    cuisine: 'Modern Indian · Grill',
    hero: { title: 'An evening worth dressing up for.', text: 'Seasonal plates cooked over wood fire, a seven-course tasting menu and a room made for slow conversations.', photo: PH.fineInterior, cta: 'Reserve a table' },
    theme: { bg: '#12100E', text: '#F3EDE4', muted: '#A89F92', accent: '#C8A46B', accentText: '#1A140C', card: '#1B1815', line: '#2E2924', soft: '#211D19', display: '"Cormorant Garamond", Georgia, serif', dark: true },
    about: {
      title: 'Fire, seasons and patience.',
      text: 'Our kitchen has no gas burners, only a wood-fired hearth and a charcoal grill. Chef Aditya Varma changes the menu with the seasons and sources from farms within 200 km wherever possible.',
      photo: PH.chefPlating,
      stats: [{ v: '7', l: 'course tasting menu' }, { v: '48', l: 'seats only' }, { v: '200 km', l: 'most produce sourced within' }],
    },
    hours: [
      { label: 'Tue – Sun, lunch', days: [0, 2, 3, 4, 5, 6], open: '12:30', close: '15:00' },
      { label: 'Tue – Sun, dinner', days: [0, 2, 3, 4, 5, 6], open: '19:00', close: '23:30' },
      { label: 'Monday', days: [], open: '', close: '' },
    ],
    menu: [
      { cat: 'Small plates', items: [
        { name: 'Ember-roasted beetroot', desc: 'Goat cheese, hazelnut, curry-leaf oil.', price: 645, veg: true, photo: PH.plated },
        { name: 'Charred corn chaat', desc: 'Tamarind glaze, sev, pomegranate.', price: 545, veg: true },
        { name: 'Tandoori prawns', desc: 'Kokum butter, burnt garlic.', price: 895, veg: false },
      ] },
      { cat: 'From the hearth', items: [
        { name: 'Wood-fired lamb chops', desc: 'Kashmiri chilli rub, mint jus.', price: 1450, veg: false, photo: PH.steak, tag: "Chef's special" },
        { name: 'Grilled seabass', desc: 'Raw mango salsa, coconut moilee.', price: 1295, veg: false, photo: PH.fish },
        { name: 'Salmon, beurre blanc', desc: 'Pan-seared, with smoked tomato and greens.', price: 1395, veg: false, photo: PH.salmon },
        { name: 'Smoked paneer steak', desc: 'Makhani sauce, charred onions.', price: 895, veg: true },
      ] },
      { cat: 'Desserts', items: [
        { name: 'Jaggery crème brûlée', desc: 'With cardamom shortbread.', price: 495, veg: true },
        { name: 'Dark chocolate & chilli', desc: 'Mousse, sea salt, cocoa nib crumble.', price: 545, veg: true },
      ] },
    ],
    gallery: [PH.fineInterior, PH.chefGarnish, PH.plated, PH.tables, PH.salmon, PH.longTable],
    reviews: [
      { text: 'The tasting menu was the best meal we have had this year. Service was warm, never stiff.', name: 'Ananya & Rohit', stars: 5 },
      { text: 'Booked online in a minute and they remembered it was our anniversary.', name: 'Kiran M.', stars: 5 },
      { text: 'Lamb chops were perfect. Book early for Saturday dinner.', name: 'Deepak S.', stars: 5 },
    ],
    contact: { area: 'Jubilee Hills', city: 'Hyderabad', phone: '+91 90000 00012' },
  },

  /* ------------------------------------------------------------ CAFÉ & BAKERY */
  {
    slug: 'bakery',
    kind: 'Café & bakery',
    usedBy: 'Cafés, bakeries, cake shops, dessert parlours',
    special: 'Custom cake builder with a live preview and price',
    extra: 'cake',
    name: 'The Daily Crumb',
    tagline: 'Fresh bakes every morning. Custom cakes for every celebration.',
    cuisine: 'Café · Bakery · Cakes',
    hero: { title: 'Baked fresh at 6 am, every single day.', text: 'Croissants, coffee and celebration cakes. Design your own cake online and pick it up or get it delivered.', photo: PH.cafeHero, cta: 'Design a cake' },
    theme: { bg: '#FFF7F5', text: '#3A2422', muted: '#7A5C58', accent: '#C2416A', accentText: '#FFFFFF', card: '#FFFFFF', line: '#F3DCD8', soft: '#FCE9E6', display: '"Fraunces", Georgia, serif' },
    about: {
      title: 'A tiny bakery with a big oven.',
      text: 'We started with one oven and a recipe book from our grandmother. Today we bake around 400 croissants a day and over 1,500 custom cakes a year, all with real butter and no premixes.',
      photo: PH.pastries,
      stats: [{ v: '6 am', l: 'fresh bakes daily' }, { v: '1,500+', l: 'custom cakes a year' }, { v: '100%', l: 'real butter' }],
    },
    hours: [{ label: 'Every day', days: ALL, open: '07:30', close: '22:00' }],
    menu: [
      { cat: 'Coffee', items: [
        { name: 'Cappuccino', desc: 'Double shot, silky milk.', price: 180, veg: true, photo: PH.cappuccino },
        { name: 'Cold brew', desc: 'Steeped for 18 hours.', price: 210, veg: true },
        { name: 'Hazelnut latte', desc: 'With house-made hazelnut syrup.', price: 230, veg: true },
      ] },
      { cat: 'Bakes', items: [
        { name: 'Butter croissant', desc: 'Flaky, golden, 72 hours in the making.', price: 140, veg: false, egg: true, photo: PH.croissant, tag: 'Bestseller' },
        { name: 'Almond croissant', desc: 'Filled with almond cream.', price: 190, veg: false, egg: true },
        { name: 'Chocolate muffin', desc: 'Molten centre. Eggless.', price: 120, veg: true },
        { name: 'Cupcake box (4)', desc: 'Vanilla, chocolate, red velvet, lemon.', price: 360, veg: true, photo: PH.cupcake },
      ] },
      { cat: 'Cakes by the slice', items: [
        { name: 'Belgian chocolate', desc: 'Three layers of chocolate sponge and ganache.', price: 220, veg: true, photo: PH.chocoCake },
        { name: 'Red velvet', desc: 'Cream cheese frosting.', price: 210, veg: true },
        { name: 'Chocolate mousse', desc: 'Light, rich and glossy.', price: 240, veg: true, photo: PH.mousse },
      ] },
    ],
    gallery: [PH.cafeHero, PH.birthdayCake, PH.croissant, PH.tieredCake, PH.pinkCake, PH.cafeTable],
    reviews: [
      { text: 'Designed my daughter\'s birthday cake online and it looked exactly like the preview!', name: 'Neha P.', stars: 5 },
      { text: 'The croissants are as good as the ones I had in Paris. Not joking.', name: 'Arjun T.', stars: 5 },
      { text: 'Cosy place to work with great coffee. Gets busy on weekends.', name: 'Fathima Z.', stars: 4 },
    ],
    contact: { area: 'Indiranagar', city: 'Bengaluru', phone: '+91 90000 00013' },
  },

  /* ------------------------------------------------------------ TIFFIN CENTRE */
  {
    slug: 'tiffins',
    kind: 'South Indian tiffin centre',
    usedBy: 'Tiffin centres, family restaurants, mess and canteens, street food',
    special: 'QR code menu for tables, open-now status and today\'s special',
    extra: 'qr',
    name: 'Annapurna Tiffins',
    tagline: 'Pure veg. Since 1989. Soft idlis, crisp dosas, strong coffee.',
    cuisine: 'South Indian · Pure veg',
    pureVeg: true,
    hero: { title: 'Breakfast like home, since 1989.', text: 'Soft idlis, crisp ghee dosas and filter coffee, made fresh from 6:30 am. Scan the QR code on your table to see the menu.', photo: PH.dosaLeaf, cta: 'See the menu' },
    theme: { bg: '#FFFDF4', text: '#1F2A16', muted: '#5E6650', accent: '#2F6B2F', accentText: '#FFFFFF', card: '#FFFFFF', line: '#E6E7D2', soft: '#F2F5E3', display: '"DM Serif Display", Georgia, serif' },
    about: {
      title: 'Three generations, one recipe book.',
      text: 'Started by Lakshmamma with a single stove, Annapurna is now run by her grandson. The batter is still ground on a stone grinder every morning, and the coffee decoction is made fresh every hour.',
      photo: PH.filterCoffee,
      stats: [{ v: '1989', l: 'serving since' }, { v: '2,000+', l: 'plates every morning' }, { v: '100%', l: 'pure vegetarian' }],
    },
    hours: [
      { label: 'Breakfast & tiffins', days: ALL, open: '06:30', close: '11:30' },
      { label: 'Meals', days: ALL, open: '12:00', close: '15:30' },
      { label: 'Evening tiffins', days: ALL, open: '17:00', close: '22:00' },
    ],
    menu: [
      { cat: 'Idli & vada', items: [
        { name: 'Idli (2 pcs)', desc: 'With sambar and two chutneys.', price: 40, veg: true, photo: PH.idli, tag: 'Bestseller' },
        { name: 'Ghee podi idli', desc: 'Tossed in gunpowder and ghee.', price: 60, veg: true, photo: PH.idliPlate },
        { name: 'Medu vada (2 pcs)', desc: 'Crisp outside, fluffy inside.', price: 50, veg: true },
        { name: 'Idli vada combo', desc: '2 idli + 1 vada.', price: 65, veg: true },
      ] },
      { cat: 'Dosa', items: [
        { name: 'Plain dosa', desc: 'Thin and crisp.', price: 50, veg: true },
        { name: 'Masala dosa', desc: 'With potato masala.', price: 70, veg: true, photo: PH.masalaDosa },
        { name: 'Ghee karam dosa', desc: 'Spicy red chutney and ghee.', price: 85, veg: true, photo: PH.dosaLeaf, tag: 'Spicy' },
        { name: 'Onion rava dosa', desc: 'Lacy semolina dosa with onions.', price: 80, veg: true },
        { name: 'Pesarattu upma', desc: 'Green gram dosa stuffed with upma.', price: 85, veg: true },
      ] },
      { cat: 'Meals & more', items: [
        { name: 'South Indian meals', desc: 'Rice, sambar, rasam, 2 curries, curd, papad, sweet. 12 pm – 3:30 pm.', price: 140, veg: true, photo: PH.meals },
        { name: 'Poori (3 pcs)', desc: 'With potato kurma.', price: 60, veg: true, photo: PH.poori },
        { name: 'Upma', desc: 'Soft semolina with vegetables.', price: 45, veg: true },
        { name: 'Mini tiffin', desc: 'Mini idli, mini dosa, vada, upma and sweet.', price: 120, veg: true, photo: PH.thali },
      ] },
      { cat: 'Coffee & sweets', items: [
        { name: 'Filter coffee', desc: 'Strong decoction, fresh milk.', price: 25, veg: true, photo: PH.filterCoffee, tag: 'Must try' },
        { name: 'Masala tea', desc: 'Ginger and cardamom.', price: 20, veg: true },
        { name: 'Kesari bath', desc: 'Saffron semolina sweet with ghee.', price: 40, veg: true },
      ] },
    ],
    gallery: [PH.dosaLeaf, PH.idli, PH.meals, PH.masalaDosa, PH.thali, PH.filterCoffee],
    reviews: [
      { text: 'The ghee karam dosa and filter coffee are worth waking up early for.', name: 'Venkat R.', stars: 5 },
      { text: 'Clean, quick and very reasonable. Love the QR menu on the table.', name: 'Pallavi S.', stars: 5 },
      { text: 'Same taste I remember from college days.', name: 'Srinivas K.', stars: 5 },
    ],
    contact: { area: 'Benz Circle', city: 'Vijayawada', phone: '+91 90000 00014' },
  },
];

export const getRestaurant = (slug: string) => RESTAURANTS.find(r => r.slug === slug);

/** "Today's special" rotates by weekday for the tiffin centre. */
export const DAILY_SPECIAL = ['Pongal & vada', 'Pesarattu upma', 'Rava idli', 'Set dosa & kurma', 'Mysore masala dosa', 'Ghee roast dosa', 'Mini tiffin'];

const mins = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
/** Open or closed right now, from the visitor's clock, plus when it changes next. */
export function openStatus(r: Restaurant, now = new Date()) {
  const day = now.getDay();
  const t = now.getHours() * 60 + now.getMinutes();
  const today = r.hours.filter(h => h.days.includes(day)).sort((a, b) => mins(a.open) - mins(b.open));
  const cur = today.find(h => t >= mins(h.open) && t < mins(h.close));
  if (cur) return { open: true, text: `Open now · closes ${fmt(cur.close)}` };
  const later = today.find(h => mins(h.open) > t);
  if (later) return { open: false, text: `Closed now · opens ${fmt(later.open)}` };
  return { open: false, text: 'Closed now · opens tomorrow' };
}
export const fmt = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`;
};
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
