export type Badge = "new" | "popular" | "vegan" | "spicy";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  badges?: Badge[];
  allergens?: string[];
  calories?: number;
  image?: string; // emoji for demo
}

export interface MenuCategory {
  id: string;
  name: string;
  emoji: string;
  description?: string;
}

export const RESTAURANT = {
  name: "Tasca da Mouraria",
  tagline: "Traditional Portuguese cuisine since 1987",
  address: "Rua da Mouraria 42, Lisboa",
  phone: "+351 21 888 0000",
  hours: "Tue–Sun: 12:00–23:00",
  wifi: "tasca-mouraria",
  wifiPassword: "bacalhau2024",
  currency: "€",
  logo: "🍽️",
};

export const CATEGORIES: MenuCategory[] = [
  { id: "entradas", name: "Entradas", emoji: "🥗", description: "Starters to share" },
  { id: "principais", name: "Pratos Principais", emoji: "🍲", description: "Main dishes" },
  { id: "peixe", name: "Peixe & Marisco", emoji: "🐟", description: "Fish & Seafood" },
  { id: "petiscos", name: "Petiscos", emoji: "🫙", description: "Small bites" },
  { id: "sobremesas", name: "Sobremesas", emoji: "🍮", description: "Desserts" },
  { id: "bebidas", name: "Bebidas", emoji: "🍷", description: "Drinks" },
];

export const MENU_ITEMS: MenuItem[] = [
  // Entradas
  { id: "e1", name: "Chouriço Assado", description: "Grilled chorizo served with corn bread", price: 6.50, category: "entradas", badges: ["popular"], image: "🌭", allergens: [] },
  { id: "e2", name: "Alheira de Vinhais", description: "Traditional smoked sausage with chestnuts and greens", price: 7.50, category: "entradas", image: "🥩" },
  { id: "e3", name: "Pátê de Atum", description: "House-made tuna pâté with toast and pickles", price: 5.80, category: "entradas", image: "🍞", allergens: ["fish", "gluten"] },
  { id: "e4", name: "Queijo da Serra", description: "Serra da Estrela cheese with honey and walnuts", price: 9.50, category: "entradas", badges: ["new"], image: "🧀", allergens: ["dairy"] },

  // Principais
  { id: "p1", name: "Bacalhau à Brás", description: "Shredded salt cod with scrambled eggs, onion, and potato sticks", price: 16.50, category: "principais", badges: ["popular"], image: "🐟", allergens: ["fish", "eggs"] },
  { id: "p2", name: "Cozido à Portuguesa", description: "Traditional slow-cooked stew with pork, chicken, vegetables and sausage", price: 18.00, category: "principais", image: "🍲" },
  { id: "p3", name: "Frango no Churrasco", description: "Half piri-piri chicken with fries and salad", price: 14.50, category: "principais", badges: ["spicy"], image: "🍗", allergens: [] },
  { id: "p4", name: "Bifanas no Pão", description: "Pork cutlets in a roll with mustard and spices", price: 8.50, category: "principais", image: "🥪", allergens: ["gluten"] },
  { id: "p5", name: "Polvo à Lagareiro", description: "Octopus roasted with olive oil, garlic and potatoes", price: 22.00, category: "principais", badges: ["popular"], image: "🐙", allergens: ["shellfish"] },

  // Peixe
  { id: "f1", name: "Sardinhas Assadas", description: "Fresh grilled sardines with potatoes and peppers. Seasonal.", price: 13.50, category: "peixe", image: "🐟", badges: ["new"] },
  { id: "f2", name: "Açorda de Mariscos", description: "Bread-based seafood stew with prawns, clams and coriander", price: 19.50, category: "peixe", image: "🦐", allergens: ["shellfish", "gluten"] },
  { id: "f3", name: "Gambas al Ajillo", description: "Sautéed prawns in garlic and olive oil", price: 12.50, category: "peixe", image: "🍤", allergens: ["shellfish"] },

  // Petiscos
  { id: "pt1", name: "Pataniscas de Bacalhau", description: "Salt cod fritters with bean salad", price: 7.50, category: "petiscos", image: "🫓", allergens: ["fish", "gluten"] },
  { id: "pt2", name: "Bolinhos de Bacalhau", description: "Classic salt cod croquettes (6 pieces)", price: 8.00, category: "petiscos", badges: ["popular"], image: "🟤", allergens: ["fish"] },
  { id: "pt3", name: "Favas Guisadas", description: "Braised broad beans with chouriço and herbs", price: 7.00, category: "petiscos", badges: ["vegan"], image: "🫘" },

  // Sobremesas
  { id: "s1", name: "Pastel de Nata", description: "Warm custard tart with cinnamon and powdered sugar", price: 2.50, category: "sobremesas", badges: ["popular"], image: "🥐", allergens: ["gluten", "dairy", "eggs"] },
  { id: "s2", name: "Arroz Doce", description: "Traditional sweet rice pudding with cinnamon", price: 4.50, category: "sobremesas", image: "🍚", allergens: ["dairy"] },
  { id: "s3", name: "Pudim Flan", description: "Portuguese crème caramel", price: 4.50, category: "sobremesas", image: "🍮", allergens: ["dairy", "eggs"] },
  { id: "s4", name: "Mousse de Chocolate", description: "Dark chocolate mousse, house-made", price: 5.00, category: "sobremesas", image: "🍫", allergens: ["dairy", "eggs"] },

  // Bebidas
  { id: "b1", name: "Vinho Tinto da Casa", description: "House red wine — Alentejo, glass", price: 3.50, category: "bebidas", image: "🍷" },
  { id: "b2", name: "Vinho Verde", description: "Chilled Vinho Verde, glass", price: 4.00, category: "bebidas", image: "🥂", badges: ["popular"] },
  { id: "b3", name: "Super Bock", description: "Portuguese lager, 330ml", price: 2.80, category: "bebidas", image: "🍺" },
  { id: "b4", name: "Água Mineral", description: "Still or sparkling, 500ml", price: 1.80, category: "bebidas", image: "💧", badges: ["vegan"] },
  { id: "b5", name: "Sumol de Laranja", description: "Portuguese orange soda, 330ml", price: 2.50, category: "bebidas", image: "🍊" },
  { id: "b6", name: "Café Expresso", description: "Short espresso", price: 0.90, category: "bebidas", image: "☕", badges: ["vegan"] },
];
