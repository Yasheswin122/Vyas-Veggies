import dotenv from 'dotenv';
import connectDatabase from './config/database.js';
import User from './models/User.js';
import Product from './models/Product.js';
import Recipe from './models/Recipe.js';
import Order from './models/Order.js';

dotenv.config();

// Sample data
const users = [
  {
    name: 'Admin User',
    email: 'admin@vyasveggies.com',
    password: 'admin123',
    role: 'admin',
    phone: '+1 (555) 000-0001'
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'user',
    phone: '+1 (555) 123-4567',
    address: {
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    }
  }
];

const products = [
  {
    name: 'Fresh Tomatoes',
    description: 'Ripe, juicy tomatoes perfect for salads and cooking',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=300&fit=crop',
    category: 'Vegetables',
    price: 3.99,
    unit: 'per lb',
    stock: 100,
    organic: true
  },
  {
    name: 'Organic Spinach',
    description: 'Fresh organic spinach leaves, nutrient-rich',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop',
    category: 'Vegetables',
    price: 4.49,
    unit: 'per bunch',
    stock: 75,
    organic: true
  },
  {
    name: 'Red Apples',
    description: 'Crisp and sweet red apples',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop',
    category: 'Fruits',
    price: 5.99,
    unit: 'per lb',
    stock: 150,
    organic: false
  },
  {
    name: 'Fresh Basil',
    description: 'Aromatic fresh basil leaves for cooking',
    image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=400&h=300&fit=crop',
    category: 'Herbs',
    price: 2.99,
    unit: 'per bunch',
    stock: 50,
    organic: true
  },
  {
    name: 'Carrots',
    description: 'Fresh organic carrots, sweet and crunchy',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=300&fit=crop',
    category: 'Vegetables',
    price: 2.49,
    unit: 'per lb',
    stock: 120,
    organic: true
  },
  {
    name: 'Bananas',
    description: 'Ripe yellow bananas, perfect for snacking',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop',
    category: 'Fruits',
    price: 1.99,
    unit: 'per lb',
    stock: 200,
    organic: false
  },
  {
    name: 'Bell Peppers',
    description: 'Colorful bell peppers mix - red, yellow, green',
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=300&fit=crop',
    category: 'Vegetables',
    price: 4.99,
    unit: 'per lb',
    stock: 80,
    organic: false
  },
  {
    name: 'Fresh Cilantro',
    description: 'Fresh cilantro for cooking and garnish',
    image: 'https://images.unsplash.com/photo-1583663848850-46af132dc08e?w=400&h=300&fit=crop',
    category: 'Herbs',
    price: 1.99,
    unit: 'per bunch',
    stock: 60,
    organic: true
  },
  {
    name: 'Strawberries',
    description: 'Sweet organic strawberries',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=300&fit=crop',
    category: 'Fruits',
    price: 6.99,
    unit: 'per pint',
    stock: 90,
    organic: true
  },
  {
    name: 'Broccoli',
    description: 'Fresh broccoli crowns, rich in vitamins',
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop',
    category: 'Vegetables',
    price: 3.49,
    unit: 'per head',
    stock: 70,
    organic: true
  },
  {
    name: 'Mixed Salad',
    description: 'Pre-washed mixed salad greens',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    category: 'Salads',
    price: 5.49,
    unit: 'per pack',
    stock: 85,
    organic: true
  },
  {
    name: 'Avocados',
    description: 'Ripe Hass avocados, creamy and delicious',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=300&fit=crop',
    category: 'Fruits',
    price: 7.99,
    unit: 'per 4 pack',
    stock: 110,
    organic: true
  }
];

const recipes = [
  {
    title: 'Mediterranean Quinoa Bowl',
    description: 'A healthy and delicious quinoa bowl with fresh vegetables and feta cheese',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
    category: 'Lunch',
    difficulty: 'Easy',
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      { name: 'Quinoa', quantity: '1', unit: 'cup' },
      { name: 'Cherry Tomatoes', quantity: '1', unit: 'cup' },
      { name: 'Cucumber', quantity: '1', unit: 'medium' },
      { name: 'Feta Cheese', quantity: '100', unit: 'g' },
      { name: 'Olives', quantity: '1/2', unit: 'cup' }
    ],
    instructions: [
      { step: 1, description: 'Cook quinoa according to package instructions' },
      { step: 2, description: 'Chop vegetables into bite-sized pieces' },
      { step: 3, description: 'Mix all ingredients in a large bowl' },
      { step: 4, description: 'Drizzle with olive oil and lemon juice' }
    ],
    tags: ['healthy', 'vegetarian', 'mediterranean'],
    rating: 4.8,
    numReviews: 24
  },
  {
    title: 'Green Detox Smoothie',
    description: 'Refreshing smoothie packed with nutrients and vitamins',
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop',
    category: 'Beverages',
    difficulty: 'Easy',
    prepTime: 5,
    cookTime: 5,
    servings: 2,
    ingredients: [
      { name: 'Spinach', quantity: '2', unit: 'cups' },
      { name: 'Banana', quantity: '1', unit: 'medium' },
      { name: 'Apple', quantity: '1', unit: 'medium' },
      { name: 'Ginger', quantity: '1', unit: 'inch' },
      { name: 'Lemon Juice', quantity: '2', unit: 'tbsp' }
    ],
    instructions: [
      { step: 1, description: 'Add all ingredients to blender' },
      { step: 2, description: 'Blend until smooth' },
      { step: 3, description: 'Add water or ice as needed' },
      { step: 4, description: 'Serve immediately' }
    ],
    tags: ['healthy', 'vegan', 'detox'],
    rating: 4.9,
    numReviews: 18
  },
  {
    title: 'Roasted Vegetable Medley',
    description: 'Perfectly roasted seasonal vegetables with herbs and olive oil',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    category: 'Dinner',
    difficulty: 'Medium',
    prepTime: 15,
    cookTime: 40,
    servings: 6,
    ingredients: [
      { name: 'Bell Peppers', quantity: '3', unit: 'medium' },
      { name: 'Zucchini', quantity: '2', unit: 'medium' },
      { name: 'Carrots', quantity: '4', unit: 'medium' },
      { name: 'Red Onion', quantity: '1', unit: 'large' },
      { name: 'Olive Oil', quantity: '3', unit: 'tbsp' }
    ],
    instructions: [
      { step: 1, description: 'Preheat oven to 425°F (220°C)' },
      { step: 2, description: 'Chop all vegetables into similar sizes' },
      { step: 3, description: 'Toss with olive oil, salt, and herbs' },
      { step: 4, description: 'Roast for 35-40 minutes until tender' }
    ],
    tags: ['healthy', 'vegan', 'side-dish'],
    rating: 4.7,
    numReviews: 32
  }
];

// Import data
const importData = async () => {
  try {
    await connectDatabase();

    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Recipe.deleteMany();
    await Order.deleteMany();

    console.log('🗑️  Data Destroyed...');

    // Create users
    const createdUsers = await User.create(users);
    const adminUser = createdUsers[0];

    console.log('👤 Users Created...');

    // Create products
    await Product.create(products);
    console.log('📦 Products Created...');

    // Create recipes with admin as creator
    const recipesWithCreator = recipes.map(recipe => ({
      ...recipe,
      createdBy: adminUser._id
    }));
    await Recipe.create(recipesWithCreator);
    console.log('📖 Recipes Created...');

    console.log('✅ Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

// Delete data
const destroyData = async () => {
  try {
    await connectDatabase();

    await User.deleteMany();
    await Product.deleteMany();
    await Recipe.deleteMany();
    await Order.deleteMany();

    console.log('✅ Data Destroyed Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

// Run based on command line argument
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
