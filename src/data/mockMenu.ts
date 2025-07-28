export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isPopular?: boolean;
  isVegetarian?: boolean;
}

export const mockMenuData: MenuItem[] = [
  // Burgers
  {
    id: 'burger-1',
    name: 'Classic Cheeseburger',
    description: 'Juicy beef patty with melted cheese, lettuce, tomato, and our special sauce',
    price: 12.99,
    image: 'src/assets/burger-classic.jpg',
    category: 'Burgers',
    isPopular: true,
  },
  {
    id: 'burger-2',
    name: 'BBQ Bacon Burger',
    description: 'Smoky BBQ sauce, crispy bacon, onion rings, and cheddar cheese',
    price: 15.99,
    image: 'src/assets/burger-classic.jpg',
    category: 'Burgers',
  },
  {
    id: 'burger-3',
    name: 'Veggie Deluxe',
    description: 'Plant-based patty with avocado, sprouts, and herb mayo',
    price: 13.99,
    image: 'src/assets/burger-classic.jpg',
    category: 'Burgers',
    isVegetarian: true,
  },

  // Pizza
  {
    id: 'pizza-1',
    name: 'Margherita Supreme',
    description: 'Fresh mozzarella, basil, and San Marzano tomatoes on wood-fired crust',
    price: 18.99,
    image: 'src/assets/pizza-margherita.jpg',
    category: 'Pizza',
    isPopular: true,
    isVegetarian: true,
  },
  {
    id: 'pizza-2',
    name: 'Pepperoni Classic',
    description: 'Generous pepperoni, mozzarella, and our signature tomato sauce',
    price: 19.99,
    image: 'src/assets/pizza-margherita.jpg',
    category: 'Pizza',
  },
  {
    id: 'pizza-3',
    name: 'Meat Lovers',
    description: 'Pepperoni, sausage, bacon, and ham with extra cheese',
    price: 22.99,
    image: 'src/assets/pizza-margherita.jpg',
    category: 'Pizza',
  },

  // Salads
  {
    id: 'salad-1',
    name: 'Caesar Salad',
    description: 'Crisp romaine, parmesan, croutons, and creamy caesar dressing',
    price: 9.99,
    image: 'src/assets/salad-caesar.jpg',
    category: 'Salads',
    isVegetarian: true,
  },
  {
    id: 'salad-2',
    name: 'Grilled Chicken Salad',
    description: 'Mixed greens, grilled chicken, cherry tomatoes, and balsamic vinaigrette',
    price: 12.99,
    image: 'src/assets/salad-caesar.jpg',
    category: 'Salads',
  },
  {
    id: 'salad-3',
    name: 'Quinoa Power Bowl',
    description: 'Quinoa, roasted vegetables, chickpeas, and tahini dressing',
    price: 11.99,
    image: 'src/assets/salad-caesar.jpg',
    category: 'Salads',
    isVegetarian: true,
  },

  // Drinks
  {
    id: 'drink-1',
    name: 'Fresh Lemonade',
    description: 'House-made lemonade with fresh lemons and mint',
    price: 3.99,
    image: 'src/assets/drink-lemonade.jpg',
    category: 'Drinks',
    isVegetarian: true,
  },
  {
    id: 'drink-2',
    name: 'Craft Soda',
    description: 'Artisanal cola with natural ingredients',
    price: 4.99,
    image: 'src/assets/drink-lemonade.jpg',
    category: 'Drinks',
    isVegetarian: true,
  },
  {
    id: 'drink-3',
    name: 'Iced Coffee',
    description: 'Cold brew coffee with vanilla syrup and cream',
    price: 4.49,
    image: 'src/assets/drink-lemonade.jpg',
    category: 'Drinks',
    isVegetarian: true,
  },
];

export const menuCategories = ['All', 'Burgers', 'Pizza', 'Salads', 'Drinks'];