export interface FoodItem {
  id: string;
  name: string;
  image: string;
  healthScore: number;
  macros: {
    calories: number;
    protein: number;
    carbs: number;
    sugars: number;
    fats: number;
    saturatedFat: number;
    fiber: number;
    sodium: number;
  };
  tags: string[];
  brand: string;
  category: string;
}

export const foodDatabase: FoodItem[] = [
  {
    id: "1",
    name: "Organic Almond Milk",
    brand: "Silk",
    category: "Dairy Alternative",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400",
    healthScore: 87,
    macros: {
      calories: 30,
      protein: 1,
      carbs: 1,
      sugars: 0,
      fats: 2.5,
      saturatedFat: 0,
      fiber: 1,
      sodium: 170
    },
    tags: ["vegan", "gluten-free", "dairy-free", "low-sugar", "low-calorie"]
  },
  {
    id: "2",
    name: "Greek Yogurt Plain",
    brand: "Fage",
    category: "Dairy",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400",
    healthScore: 82,
    macros: {
      calories: 100,
      protein: 18,
      carbs: 6,
      sugars: 4,
      fats: 0,
      saturatedFat: 0,
      fiber: 0,
      sodium: 65
    },
    tags: ["high-protein", "low-fat", "gluten-free", "probiotic"]
  },
  {
    id: "3",
    name: "Whole Grain Bread",
    brand: "Dave's Killer Bread",
    category: "Bakery",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
    healthScore: 75,
    macros: {
      calories: 120,
      protein: 5,
      carbs: 22,
      sugars: 5,
      fats: 1.5,
      saturatedFat: 0,
      fiber: 5,
      sodium: 170
    },
    tags: ["whole-grain", "high-fiber", "organic", "vegan"]
  },
  {
    id: "4",
    name: "Wild Caught Salmon",
    brand: "Vital Choice",
    category: "Seafood",
    image: "https://images.unsplash.com/photo-1580959375944-50f5a8e33087?w=400",
    healthScore: 92,
    macros: {
      calories: 180,
      protein: 25,
      carbs: 0,
      sugars: 0,
      fats: 8,
      saturatedFat: 1.5,
      fiber: 0,
      sodium: 55
    },
    tags: ["high-protein", "omega-3", "low-carb", "keto-friendly", "paleo"]
  },
  {
    id: "5",
    name: "Organic Quinoa",
    brand: "Ancient Harvest",
    category: "Grains",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400",
    healthScore: 88,
    macros: {
      calories: 222,
      protein: 8,
      carbs: 39,
      sugars: 2,
      fats: 4,
      saturatedFat: 0,
      fiber: 5,
      sodium: 13
    },
    tags: ["gluten-free", "high-protein", "whole-grain", "vegan", "organic"]
  },
  {
    id: "6",
    name: "Avocado",
    brand: "Fresh",
    category: "Produce",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400",
    healthScore: 94,
    macros: {
      calories: 240,
      protein: 3,
      carbs: 12,
      sugars: 1,
      fats: 22,
      saturatedFat: 3,
      fiber: 10,
      sodium: 10
    },
    tags: ["vegan", "high-fiber", "healthy-fats", "keto-friendly", "paleo", "low-sodium"]
  },
  {
    id: "7",
    name: "Protein Bar",
    brand: "RXBAR",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1527157760009-ccc2c44205b3?w=400",
    healthScore: 78,
    macros: {
      calories: 210,
      protein: 12,
      carbs: 23,
      sugars: 15,
      fats: 9,
      saturatedFat: 2.5,
      fiber: 5,
      sodium: 190
    },
    tags: ["gluten-free", "high-protein", "paleo"]
  },
  {
    id: "8",
    name: "Coconut Water",
    brand: "Vita Coco",
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1556910110-a142e5e936b6?w=400",
    healthScore: 71,
    macros: {
      calories: 45,
      protein: 0,
      carbs: 11,
      sugars: 11,
      fats: 0,
      saturatedFat: 0,
      fiber: 0,
      sodium: 60
    },
    tags: ["vegan", "low-calorie", "gluten-free", "natural"]
  },
  {
    id: "9",
    name: "Dark Chocolate",
    brand: "Lindt 85%",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400",
    healthScore: 68,
    macros: {
      calories: 230,
      protein: 4,
      carbs: 15,
      sugars: 6,
      fats: 20,
      saturatedFat: 12,
      fiber: 5,
      sodium: 5
    },
    tags: ["low-sugar", "high-fiber", "antioxidants", "low-sodium"]
  },
  {
    id: "10",
    name: "Kale Chips",
    brand: "Rhythm Superfoods",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1622238083657-f5e5a20878a9?w=400",
    healthScore: 85,
    macros: {
      calories: 150,
      protein: 3,
      carbs: 14,
      sugars: 3,
      fats: 10,
      saturatedFat: 1,
      fiber: 2,
      sodium: 190
    },
    tags: ["vegan", "gluten-free", "organic", "low-sugar", "superfood"]
  },
  {
    id: "11",
    name: "Organic Eggs",
    brand: "Vital Farms",
    category: "Dairy",
    image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=400",
    healthScore: 89,
    macros: {
      calories: 70,
      protein: 6,
      carbs: 0,
      sugars: 0,
      fats: 5,
      saturatedFat: 1.5,
      fiber: 0,
      sodium: 70
    },
    tags: ["high-protein", "organic", "low-carb", "keto-friendly", "paleo"]
  },
  {
    id: "12",
    name: "Kombucha",
    brand: "GT's Living Foods",
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400",
    healthScore: 76,
    macros: {
      calories: 30,
      protein: 0,
      carbs: 7,
      sugars: 4,
      fats: 0,
      saturatedFat: 0,
      fiber: 0,
      sodium: 10
    },
    tags: ["probiotic", "low-calorie", "organic", "vegan", "low-sodium"]
  }
];
