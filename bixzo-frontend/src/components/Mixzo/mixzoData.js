export const MIXZO_SLOTS_COUNT = 6;
export const MIXZO_MIN_QUANTITY = 10;
export const MIXZO_BASE_PRICE = 499; // Base price for a custom 6-item curated box

export const mixzoCategories = [
  "All",
  "Cookies & Bakery",
  "Savory & Chaat",
  "Crunch & Popcorn",
  "Healthy & Roasted",
  "Desserts & Truffles",
];

export const mixzoDietTypes = ["All", "Veg", "Non-Veg", "Egg"];

export const mixzoProducts = [
  {
    id: "mix-1",
    name: "Artisan Choco Chip Cookie Trio",
    category: "Cookies & Bakery",
    type: "Veg",
    price: 89,
    calories: "210 kcal",
    description:
      "Handmade golden cookies studded with Belgian dark chocolate chips and Himalayan pink salt.",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop&q=80",
    badge: "Chef's Choice",
  },
  {
    id: "mix-2",
    name: "Classic Butter Popcorn Tub",
    category: "Crunch & Popcorn",
    type: "Veg",
    price: 69,
    calories: "140 kcal",
    description:
      "Gently popped organic corn tossed in warm creamery butter and sea salt crystals.",
    image:
      "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=600&auto=format&fit=crop&q=80",
    badge: "Crowd Favorite",
  },
  {
    id: "mix-3",
    name: "Roasted Almond & Cranberry Trail Mix",
    category: "Healthy & Roasted",
    type: "Veg",
    price: 119,
    calories: "180 kcal",
    description:
      "Slow-roasted California almonds, plump dried cranberries, pumpkin seeds, and gold raisins.",
    image:
      "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&auto=format&fit=crop&q=80",
    badge: "Dietitian Pick",
  },
  {
    id: "mix-4",
    name: "Spiced Masala Cashews",
    category: "Healthy & Roasted",
    type: "Veg",
    price: 129,
    calories: "195 kcal",
    description:
      "Jumbo Mangalore cashews dry-roasted with chaat masala, black pepper, and cold-pressed ghee.",
    image:
      "https://images.unsplash.com/photo-1536591375315-1b836814d69b?w=600&auto=format&fit=crop&q=80",
    badge: "Premium Nut",
  },
  {
    id: "mix-5",
    name: "Mini Paneer Tikka Rolls",
    category: "Savory & Chaat",
    type: "Veg",
    price: 99,
    calories: "230 kcal",
    description:
      "Charcoal-grilled marinated cottage cheese cubes tucked into soft whole-wheat layered parathas.",
    image:
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&auto=format&fit=crop&q=80",
    badge: "Hot Savory",
  },
  {
    id: "mix-6",
    name: "Belgian Dark Chocolate Truffles",
    category: "Desserts & Truffles",
    type: "Veg",
    price: 139,
    calories: "190 kcal",
    description:
      "70% pure cocoa ganache truffles hand-dusted in aromatic Dutch cocoa powder.",
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&auto=format&fit=crop&q=80",
    badge: "Luxury Sweet",
  },
  {
    id: "mix-7",
    name: "Ancient Grain Osmania Biscuits",
    category: "Cookies & Bakery",
    type: "Veg",
    price: 79,
    calories: "160 kcal",
    description:
      "Hyderabad-style melt-in-the-mouth sweet and salty tea biscuits baked with whole millet flour.",
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80",
    badge: "Heritage Classic",
  },
  {
    id: "mix-8",
    name: "Caramelized Cheddar Cheese Coins",
    category: "Crunch & Popcorn",
    type: "Veg",
    price: 85,
    calories: "170 kcal",
    description:
      "Crisp, savory cheese wafer coins infused with aged English cheddar and roasted thyme.",
    image:
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&auto=format&fit=crop&q=80",
    badge: "Savory Crunch",
  },
  {
    id: "mix-9",
    name: "Roasted Peri Peri Foxnuts (Makhana)",
    category: "Healthy & Roasted",
    type: "Veg",
    price: 89,
    calories: "110 kcal",
    description:
      "Puffed lotus seeds air-popped and coated with zesty African bird's eye chili seasoning.",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80",
    badge: "Low Calorie",
  },
  {
    id: "mix-10",
    name: "Crispy Veg Cocktail Samosas",
    category: "Savory & Chaat",
    type: "Veg",
    price: 79,
    calories: "205 kcal",
    description:
      "Bite-sized flaky pastry triangles filled with spiced potatoes, green peas, and fresh coriander.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80",
    badge: "Best with Chai",
  },
  {
    id: "mix-11",
    name: "Pistachio Baklava Diamonds",
    category: "Desserts & Truffles",
    type: "Veg",
    price: 149,
    calories: "240 kcal",
    description:
      "Layered paper-thin filo pastry drenched in orange-blossom honey syrup and Antep pistachios.",
    image:
      "https://images.unsplash.com/photo-1519869325930-281384150729?w=600&auto=format&fit=crop&q=80",
    badge: "Artisan Baklava",
  },
  {
    id: "mix-12",
    name: "Smoked Chicken Tikka Canapés",
    category: "Savory & Chaat",
    type: "Non-Veg",
    price: 129,
    calories: "220 kcal",
    description:
      "Tender chicken breast bites marinated in tandoori spices and charred over open hickory wood.",
    image:
      "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&auto=format&fit=crop&q=80",
    badge: "High Protein",
  },
  {
    id: "mix-13",
    name: "French Butter Croissant Bites",
    category: "Cookies & Bakery",
    type: "Egg",
    price: 99,
    calories: "215 kcal",
    description:
      "Mini golden croissants laminated with Normandy butter for an airy, honeycomb interior.",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80",
    badge: "Fresh Baked",
  },
  {
    id: "mix-14",
    name: "Organic Dried Fig & Walnut Bites",
    category: "Healthy & Roasted",
    type: "Veg",
    price: 119,
    calories: "165 kcal",
    description:
      "Sun-ripened Turkish figs ground with Kashmiri walnut halves, rolled in chia seeds.",
    image:
      "https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=600&auto=format&fit=crop&q=80",
    badge: "0g Added Sugar",
  },
  {
    id: "mix-15",
    name: "Truffle Oil Kettle Chips",
    category: "Crunch & Popcorn",
    type: "Veg",
    price: 79,
    calories: "175 kcal",
    description:
      "Batch-cooked russet potato crisps drizzled with aromatic black summer truffle extract.",
    image:
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=80",
    badge: "Gourmet Crunch",
  },
  {
    id: "mix-16",
    name: "Red Velvet Cream Brownie Cube",
    category: "Desserts & Truffles",
    type: "Egg",
    price: 109,
    calories: "235 kcal",
    description:
      "Fudgy cocoa brownie layered with silky Madagascar vanilla cream cheese frosting.",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80",
    badge: "Decadent",
  },
  {
    id: "mix-17",
    name: "Herbed Corn & Cheese Quesadillas",
    category: "Savory & Chaat",
    type: "Veg",
    price: 95,
    calories: "210 kcal",
    description:
      "Toasted mini tortillas packed with sweet golden corn kernels, mozzarella, and Mexican oregano.",
    image:
      "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=600&auto=format&fit=crop&q=80",
    badge: "Cheesy Warmth",
  },
  {
    id: "mix-18",
    name: "Matcha Green Tea Macarons",
    category: "Desserts & Truffles",
    type: "Egg",
    price: 139,
    calories: "150 kcal",
    description:
      "Delicate almond meringue shells filled with ceremonial Uji matcha white chocolate ganache.",
    image:
      "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&auto=format&fit=crop&q=80",
    badge: "Parisian Style",
  },
];

export const mixzoFeatures = [
  {
    step: "01",
    title: "Pick Any 6 Items",
    description:
      "Select your 6 favourite sweet, savory, crunchy, and healthy snacks from our daily artisan menu.",
  },
  {
    step: "02",
    title: "Minimum 10 Boxes",
    description:
      "Each custom MIXZO combination is hand-packed with a minimum order quantity of 10 identical boxes.",
  },
  {
    step: "03",
    title: "10-Hour Advance Notice",
    description:
      "To ensure culinary freshness and tailored presentation, orders must be placed at least 10 hours ahead.",
  },
  {
    step: "04",
    title: "Hyderabad & Bengaluru",
    description:
      "Delivered in our temperature-controlled fleet across Hyderabad and Bengaluru in your chosen time slot.",
  },
];

export const mixzoFaqs = [
  {
    id: "mixzo-what",
    question: "What is MIXZO?",
    answer:
      "MIXZO lets you create your own snack box by choosing your favourite items from our available menu.",
  },
  {
    id: "mixzo-how-many",
    question: "How many items can I choose?",
    answer: "Each MIXZO box contains exactly 6 selected items.",
  },
  {
    id: "mixzo-menu",
    question: "Can I choose any 6 items from the MIXZO menu?",
    answer:
      "You can choose from the available MIXZO menu while building your box. Product availability may vary depending on your selected city (Hyderabad and Bengaluru).",
  },
  {
    id: "mixzo-moq",
    question: "What is the minimum order for MIXZO?",
    answer:
      "The minimum order is 10 MIXZO boxes per selected snack combination.",
  },
  {
    id: "mixzo-combos",
    question: "Can I create multiple MIXZO combinations in one order?",
    answer:
      "Yes. You can create different MIXZO combinations and add them to your cart as separate items, with a minimum quantity of 10 boxes for each combination.",
  },
  {
    id: "mixzo-edit",
    question: "Can I change the items after adding them to my cart?",
    answer:
      "Yes, you can edit or remove items from your cart before checkout.",
  },
];
