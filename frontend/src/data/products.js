// All product data. Images are pre-generated and live in /menu/{slug}.png.
// Fallback image (in case AI gen fails for any item) is provided per item.

export const CATEGORIES = [
  { slug: "biryani", name: "Biryani", description: "Smoky dum-cooked legends, layered with saffron and slow-braised meat.", emoji: "fire" },
  { slug: "veg", name: "Veg Specials", description: "Pure-veg classics from butter-soaked paneer to royal thalis.", emoji: "leaf" },
  { slug: "non-veg", name: "Non-Veg", description: "Tandoor-charred, masala-rich and absolutely unforgettable.", emoji: "flame" },
  { slug: "chinese", name: "Indo-Chinese", description: "Street-style wok favorites with that desi-Chinese kick.", emoji: "wok" },
  { slug: "desserts", name: "Desserts", description: "Mithai and chilled sweets to round off a royal meal.", emoji: "sweet" },
  { slug: "beverages", name: "Beverages", description: "Cooling lassis, masala chai and rose-soaked refreshers.", emoji: "cup" },
];

const fb = (q) => `https://images.unsplash.com/photo-${q}?auto=format&fit=crop&w=1200&q=80`;

export const PRODUCTS = [
  // Biryani
  { slug: "hyderabadi-chicken-biryani", category: "biryani", name: "Hyderabadi Chicken Biryani", price: 349, rating: 4.8, time: "35 min", spicy: 3, veg: false, tagline: "Dum-cooked in copper handi", description: "Long-grain basmati layered with marinated chicken, saffron-milk and fried onions, sealed and slow-cooked over coals.", highlights: ["Aged basmati", "Saffron strands", "Birista crunch"], fallback: "https://images.pexels.com/photos/9738983/pexels-photo-9738983.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { slug: "mutton-dum-biryani", category: "biryani", name: "Mutton Dum Biryani", price: 449, rating: 4.9, time: "45 min", spicy: 3, veg: false, tagline: "Slow-cooked for 6 hours", description: "Tender mutton chunks marinated overnight in yogurt and spices, dum-cooked with aromatic basmati rice.", highlights: ["Premium mutton", "Hand-pounded masala", "Coal-smoked"], fallback: fb("1630851840633-c2afcf2c7ec4") },
  { slug: "veg-paneer-biryani", category: "biryani", name: "Veg Paneer Biryani", price: 299, rating: 4.6, time: "30 min", spicy: 2, veg: true, tagline: "Cottage cheese royalty", description: "Soft paneer cubes layered with veggies, mint, and saffron rice. Royal and absolutely vegetarian.", highlights: ["Fresh paneer", "Garden veggies", "Mint-coriander"], fallback: fb("1589302168068-964664d93dc0") },
  { slug: "lucknowi-biryani", category: "biryani", name: "Lucknowi Awadhi Biryani", price: 399, rating: 4.7, time: "40 min", spicy: 2, veg: false, tagline: "Nawabi heritage on a plate", description: "Subtle, fragrant Awadhi-style biryani with delicate spices and tender chicken in classic pukki style.", highlights: ["Royal recipe", "Rose & kewra", "Silver leaf"], fallback: fb("1604908176997-125f25cc6f3d") },
  { slug: "prawn-biryani", category: "biryani", name: "Coastal Prawn Biryani", price: 479, rating: 4.7, time: "40 min", spicy: 3, veg: false, tagline: "From the Konkan coast", description: "Jumbo prawns tossed in coastal spices, layered with curry-leaf-tempered rice and coconut.", highlights: ["Jumbo prawns", "Curry leaves", "Coconut twist"], fallback: fb("1633945274405-b6c8069047b0") },
  { slug: "kacchi-gosht-biryani", category: "biryani", name: "Kacchi Gosht Biryani", price: 499, rating: 4.9, time: "50 min", spicy: 3, veg: false, tagline: "Sealed dum heritage", description: "Raw marinated mutton sealed with basmati and slow-cooked in earthenware. The ultimate biryani flex.", highlights: ["Sealed handi", "Earthen pot", "6-hour cook"], fallback: fb("1601050690597-df0568f70950") },

  // Veg
  { slug: "paneer-butter-masala", category: "veg", name: "Paneer Butter Masala", price: 269, rating: 4.7, time: "20 min", spicy: 2, veg: true, tagline: "Creamy, buttery, iconic", description: "Soft paneer cubes in a velvety tomato-cashew gravy finished with cream and kasuri methi.", highlights: ["Cashew gravy", "Fresh cream", "Tandoor paneer"], fallback: fb("1631452180519-c014fe946bc7") },
  { slug: "dal-makhani", category: "veg", name: "Dal Makhani", price: 229, rating: 4.8, time: "25 min", spicy: 1, veg: true, tagline: "24-hour slow-simmered", description: "Black urad lentils slow-cooked overnight with cream, butter and tomato. Indulgent comfort.", highlights: ["Overnight slow-cook", "White butter", "Smoky finish"], fallback: fb("1546833999-b9f581a1996d") },
  { slug: "veg-thali", category: "veg", name: "Royal Veg Thali", price: 349, rating: 4.6, time: "30 min", spicy: 2, veg: true, tagline: "A feast on one platter", description: "A grand brass thali with dal, sabzi, raita, pickle, papad, rice, naan and dessert.", highlights: ["8 components", "Brass thali", "Unlimited rotis"], fallback: fb("1626500155435-9b8a83f97e16") },
  { slug: "palak-paneer", category: "veg", name: "Palak Paneer", price: 249, rating: 4.5, time: "20 min", spicy: 2, veg: true, tagline: "Spinach, paneer, perfection", description: "Vibrant spinach gravy with fresh paneer, finished with ginger, garlic, and a touch of cream.", highlights: ["Fresh spinach", "Iron-rich", "Garlic finish"], fallback: fb("1599487488170-d11ec9c172f0") },

  // Non-veg
  { slug: "butter-chicken", category: "non-veg", name: "Butter Chicken", price: 369, rating: 4.9, time: "25 min", spicy: 2, veg: false, tagline: "Delhi's most-loved curry", description: "Tandoor-grilled chicken in a silky tomato-cashew gravy, finished with cream and butter.", highlights: ["Tandoor chicken", "Cashew-tomato", "Salted butter"], fallback: fb("1603894584373-5ac82b2ae398") },
  { slug: "chicken-tikka", category: "non-veg", name: "Chicken Tikka", price: 329, rating: 4.7, time: "25 min", spicy: 3, veg: false, tagline: "Smoke-kissed skewers", description: "Yogurt-marinated chicken cubes char-grilled in the tandoor with bell peppers and onions.", highlights: ["Charcoal smoke", "Hung curd marinade", "Mint chutney"], fallback: fb("1610057099443-fde8c4d50f91") },
  { slug: "mutton-rogan-josh", category: "non-veg", name: "Mutton Rogan Josh", price: 429, rating: 4.7, time: "40 min", spicy: 3, veg: false, tagline: "Kashmiri valley classic", description: "Slow-cooked mutton in a deep red Kashmiri chili gravy with whole spices.", highlights: ["Kashmiri chili", "Aromatic spices", "Slow cooked"], fallback: fb("1545247181-516773cae754") },
  { slug: "tandoori-chicken", category: "non-veg", name: "Tandoori Chicken", price: 389, rating: 4.8, time: "30 min", spicy: 3, veg: false, tagline: "Half bird, full flavor", description: "Whole-marinated half chicken char-roasted in clay tandoor. Smoky, juicy, iconic.", highlights: ["Clay tandoor", "24hr marinade", "Lemon-mint"], fallback: fb("1599487488170-d11ec9c172f0") },

  // Chinese
  { slug: "hakka-noodles", category: "chinese", name: "Veg Hakka Noodles", price: 199, rating: 4.5, time: "15 min", spicy: 2, veg: true, tagline: "Wok-tossed street vibes", description: "Stir-fried noodles with crunchy julienned veggies, soy-sesame glaze and spring onions.", highlights: ["High-flame wok", "Crunchy veggies", "Sesame oil"], fallback: fb("1612929633738-8fe44f7ec841") },
  { slug: "gobi-manchurian", category: "chinese", name: "Gobi Manchurian", price: 219, rating: 4.6, time: "20 min", spicy: 3, veg: true, tagline: "India-China's gift", description: "Crispy cauliflower florets tossed in a glossy spicy-sweet manchurian sauce.", highlights: ["Crispy florets", "Tangy sauce", "Spring onion"], fallback: fb("1601050690597-df0568f70950") },
  { slug: "schezwan-fried-rice", category: "chinese", name: "Schezwan Fried Rice", price: 209, rating: 4.5, time: "15 min", spicy: 3, veg: true, tagline: "Fiery red, smoky high", description: "Wok-tossed rice with schezwan chili paste, veggies and that signature street-side smoke.", highlights: ["House schezwan", "Wok hei", "Fiery red"], fallback: fb("1603133872878-684f208fb84b") },
  { slug: "chilli-paneer", category: "chinese", name: "Chilli Paneer", price: 259, rating: 4.6, time: "20 min", spicy: 3, veg: true, tagline: "Dry & deadly", description: "Paneer cubes tossed with capsicum, onion and a spicy soy-chili glaze.", highlights: ["Crispy paneer", "Bell peppers", "Soy glaze"], fallback: fb("1626500155435-9b8a83f97e16") },

  // Desserts
  { slug: "gulab-jamun", category: "desserts", name: "Gulab Jamun (2 pcs)", price: 99, rating: 4.8, time: "10 min", spicy: 0, veg: true, tagline: "Soft, syrupy, classic", description: "Khoya dumplings deep-fried golden and soaked in saffron-rose sugar syrup.", highlights: ["Pure khoya", "Saffron syrup", "Warm served"], fallback: fb("1571877227200-a0d98ea607e9") },
  { slug: "kulfi-falooda", category: "desserts", name: "Kulfi Falooda", price: 149, rating: 4.7, time: "10 min", spicy: 0, veg: true, tagline: "Layered chilled dream", description: "Malai kulfi over rose syrup, vermicelli and basil seeds. Topped with pistachios.", highlights: ["Malai kulfi", "Rose syrup", "Pistachio"], fallback: fb("1488477181946-6428a0291777") },
  { slug: "rasmalai", category: "desserts", name: "Rasmalai", price: 129, rating: 4.8, time: "10 min", spicy: 0, veg: true, tagline: "Bengal's saffron jewel", description: "Soft chenna patties in saffron-cardamom thickened milk, garnished with chopped nuts.", highlights: ["Fresh chenna", "Saffron milk", "Pistachio crush"], fallback: fb("1571877227200-a0d98ea607e9") },

  // Beverages
  { slug: "mango-lassi", category: "beverages", name: "Mango Lassi", price: 119, rating: 4.7, time: "5 min", spicy: 0, veg: true, tagline: "Sunshine in a glass", description: "Alphonso mango blended with thick yogurt and a hint of cardamom.", highlights: ["Alphonso mango", "Hung curd", "Cardamom"], fallback: fb("1525385133512-2f3bdd039054") },
  { slug: "masala-chai", category: "beverages", name: "Kulhad Masala Chai", price: 49, rating: 4.9, time: "8 min", spicy: 1, veg: true, tagline: "Sip the subcontinent", description: "Ginger-cardamom-clove infused chai served piping hot in earthen kulhad.", highlights: ["Earthen kulhad", "Whole spices", "Tea garden assam"], fallback: fb("1597318236-6c2117b8a3a3") },
  { slug: "rose-falooda", category: "beverages", name: "Rose Falooda", price: 159, rating: 4.6, time: "10 min", spicy: 0, veg: true, tagline: "Pink, layered, festive", description: "Rose syrup, vermicelli, basil seeds and milk topped with a scoop of vanilla.", highlights: ["Rose syrup", "Vermicelli", "Vanilla scoop"], fallback: fb("1488477181946-6428a0291777") },
];

export const productBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);
export const productsByCategory = (cat) => PRODUCTS.filter((p) => p.category === cat);
