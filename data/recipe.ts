export interface Recipe {
  id: string;
  name: string;
  image: any;
  cookTime: string;
  difficulty: string;
  description: string;
  ingredients: string[];
  procedure: string;
  category: string;
}

const recipes: Recipe[] = [
  {
    id: '1',
    name: 'Chicken Adobo',
    image: require('../assets/images/adobo.jpg'),
    cookTime: '45 mins',
    difficulty: 'Easy',
    category: 'Chicken',
    description: 'Classic Filipino soy sauce and vinegar dish.',
    ingredients: [
      'Chicken',
      'Soy Sauce',
      'Vinegar',
      'Garlic',
      'Pepper',
    ],
    procedure:
      'Marinate chicken in soy sauce and vinegar. Cook until tender.',
  },

  {
    id: '2',
    name: 'Sinigang',
    image: require('../assets/images/sinigang.jpg'),
    cookTime: '1 hr',
    difficulty: 'Easy',
    category: 'Soup',
    description: 'Famous Filipino soup.',
    ingredients: [
      'Pork',
      'Tamarind',
      'Tomatoes',
      'Kangkong',
    ],
    procedure:
      'Boil pork with vegetables and tamarind broth.',
  },

  {
    id: '3',
    name: 'Kare-Kare',
    image: require('../assets/images/kare-kare.jpg'),
    cookTime: '55 mins',
    difficulty: 'Difficult',
    category: 'Meat',
    description: 'Peanut-based Filipino stew.',
    ingredients: [
      'Oxtail',
      'Peanut Sauce',
      'Vegetables',
    ],
    procedure:
      'Cook meat until tender and mix with peanut sauce.',
  },

  {
    id: '4',
    name: 'Sisig',
    image: require('../assets/images/sisig.jpg'),
    cookTime: '45 mins',
    difficulty: 'Difficult',
    category: 'Meat',
    description: 'Sizzling pork sisig.',
    ingredients: [
      'Pork',
      'Onion',
      'Chili',
      'Calamansi',
    ],
    procedure:
      'Chop pork and cook on sizzling plate.',
  },

  {
    id: '5',
    name: 'Pancit',
    image: require('../assets/images/pancit.jpg'),
    cookTime: '45 mins',
    difficulty: 'Easy',
    category: 'Noodles',
    description: 'Pancit Guisado.',
    ingredients: [
      'Noodles',
      'Onion',
      'Garlic',
      'Meat',
      'Vegetables',
      'Soy Sauce',
    ],
    procedure:
      'Sauté aromatics, meat, and vegetables, then simmer in seasoned broth before tossing in soaked rice noodles until the liquid is absorbed.',
  },

  {
    id: '6',
    name: 'Halo-halo',
    image: require('../assets/images/halo-halo.jpg'),
    cookTime: '10 mins',
    difficulty: 'Easy',
    category: 'Dessert',
    description: 'Mix of banana, beans, nata de coco and more.',
    ingredients: [
      'Sweetened, caramelized Saba bananas',
      'Sugar',
      'Evaporated Milk',
      'Ice',
      'Nata de coco',
      'Macapuno',
      'Sweetened Beans',
      'Gulaman & Sago',
      'Leche flan',
      'Ice Cream',
      'Ube Halaya',
    ],
    procedure:
      'Layer the sweetened fruits, jellies, and beans in a tall glass, pack it with finely shaved ice, drizzle with evaporated milk, top with leche flan and ube ice cream, then mix vigorously before eating.',
  },
];

export default recipes;