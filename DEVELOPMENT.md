# Development Guide - Vyas Veggies

## 🚀 Getting Started

### Step 1: Install Dependencies
```bash
npm install
```

This will install all required packages including:
- React & React DOM
- React Router
- Tailwind CSS
- Vite
- Express
- Lucide React (icons)
- And more...

### Step 2: Start the Development Server

**Option A: Frontend Only**
```bash
npm run dev
```
- Opens at: `http://localhost:5173`
- Hot reload enabled
- Uses mock data from components

**Option B: Frontend + Backend**

Terminal 1 (Frontend):
```bash
npm run dev
```

Terminal 2 (Backend):
```bash
npm run server
```
- Backend API at: `http://localhost:3001`
- Frontend at: `http://localhost:5173`

### Step 3: Open in Browser
Navigate to `http://localhost:5173` and explore the application!

## 📂 Project Structure Explained

```
vyas-veggies/
│
├── src/                          # Frontend source code
│   ├── components/               # Reusable components
│   │   ├── ui/                   # ShadCN UI components
│   │   │   ├── button.jsx        # Button component
│   │   │   ├── card.jsx          # Card component
│   │   │   ├── input.jsx         # Input component
│   │   │   └── badge.jsx         # Badge component
│   │   ├── Navbar.jsx            # Navigation bar
│   │   └── Footer.jsx            # Footer
│   │
│   ├── contexts/                 # React Context providers
│   │   ├── ThemeContext.jsx     # Dark/Light mode
│   │   └── CartContext.jsx      # Shopping cart state
│   │
│   ├── pages/                    # Page components
│   │   ├── Home.jsx              # Homepage
│   │   ├── Recipes.jsx           # Recipe catalog
│   │   ├── Order.jsx             # Product ordering
│   │   ├── Cart.jsx              # Shopping cart
│   │   ├── Checkout.jsx          # Checkout
│   │   ├── Profile.jsx           # User profile
│   │   ├── About.jsx             # About page
│   │   └── Contact.jsx           # Contact page
│   │
│   ├── lib/                      # Utilities
│   │   └── utils.js              # Helper functions
│   │
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
│
├── server/                       # Backend API
│   └── index.js                  # Express server
│
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind configuration
└── postcss.config.js             # PostCSS configuration
```

## 🎨 Styling Guide

### Tailwind CSS Classes
The project uses Tailwind CSS utility classes:

```jsx
// Example component
<div className="container mx-auto px-4 py-8">
  <h1 className="text-4xl font-bold text-primary">Title</h1>
  <p className="text-muted-foreground">Description</p>
</div>
```

### Custom Colors
Defined in `src/index.css`:
- `primary` - Green (#22c55e)
- `secondary` - Gray
- `background` - White/Dark
- `foreground` - Text color
- `muted` - Subtle backgrounds
- `accent` - Highlights

### Dark Mode
Toggle between themes using the moon/sun icon in navbar.
Theme preference is saved in localStorage.

## 🔧 Component Usage

### Button Component
```jsx
import { Button } from '@/components/ui/button';

<Button variant="default">Click me</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button size="lg">Large</Button>
```

### Card Component
```jsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
</Card>
```

### Using Cart Context
```jsx
import { useCart } from '@/contexts/CartContext';

function MyComponent() {
  const { cart, addToCart, removeFromCart, getCartTotal } = useCart();
  
  return (
    <div>
      <p>Items: {cart.length}</p>
      <p>Total: ${getCartTotal()}</p>
    </div>
  );
}
```

### Using Theme Context
```jsx
import { useTheme } from '@/contexts/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}
```

## 🛣️ Routing

Routes are defined in `src/App.jsx`:

```jsx
/ → Home page
/recipes → Recipe catalog
/order → Product ordering
/cart → Shopping cart
/checkout → Checkout process
/profile → User profile
/about → About page
/contact → Contact page
```

### Adding a New Route
1. Create page component in `src/pages/`
2. Import in `src/App.jsx`
3. Add route in `<Routes>` component

## 🎯 Key Features Implementation

### 1. Adding a New Product
Edit `src/pages/Order.jsx` or `server/index.js`:

```javascript
{
  id: 13,
  name: 'Product Name',
  price: 4.99,
  unit: 'per lb',
  category: 'Vegetables',
  organic: true,
  inStock: true,
  description: 'Description',
  image: 'https://...'
}
```

### 2. Adding a New Recipe
Edit `src/pages/Recipes.jsx` or `server/index.js`:

```javascript
{
  id: 10,
  title: 'Recipe Name',
  rating: 4.8,
  time: '30 min',
  difficulty: 'Easy',
  category: 'Lunch',
  description: 'Description',
  ingredients: ['Item 1', 'Item 2'],
  servings: 4,
  image: 'https://...'
}
```

### 3. Customizing Theme Colors
Edit `src/index.css`:

```css
:root {
  --primary: 142 76% 36%;  /* HSL values */
  --secondary: 210 40% 96.1%;
  /* ... more colors */
}
```

## 🐛 Debugging Tips

### React DevTools
Install React DevTools browser extension to inspect:
- Component hierarchy
- Props and state
- Context values
- Performance

### Console Logging
```jsx
console.log('Cart items:', cart);
console.log('Current theme:', theme);
```

### Check localStorage
Open browser DevTools → Application → Local Storage:
- `cart` - Shopping cart data
- `theme` - Theme preference

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```

## 🧪 Testing the Application

### Manual Testing Checklist
- [ ] Navigate through all pages
- [ ] Toggle dark/light mode
- [ ] Add products to cart
- [ ] Update cart quantities
- [ ] Complete checkout process
- [ ] Search and filter recipes
- [ ] Search and filter products
- [ ] Test mobile responsiveness
- [ ] Test form validations

## 🔄 Common Development Tasks

### Clear Cart
```javascript
// In browser console
localStorage.removeItem('cart');
location.reload();
```

### Reset Theme
```javascript
// In browser console
localStorage.removeItem('theme');
location.reload();
```

### Hot Reload Issues
If changes aren't reflecting:
1. Stop dev server (Ctrl+C)
2. Clear cache: `npm run dev -- --force`
3. Hard refresh browser (Ctrl+Shift+R)

## 📝 Code Style Guidelines

### Component Structure
```jsx
import React from 'react';
import { Icon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MyComponent() {
  // State and hooks
  const [state, setState] = useState();
  
  // Event handlers
  const handleClick = () => {
    // ...
  };
  
  // Render
  return (
    <div>
      {/* Component JSX */}
    </div>
  );
}
```

### Naming Conventions
- Components: PascalCase (`MyComponent.jsx`)
- Functions: camelCase (`handleClick`)
- Constants: UPPER_CASE (`API_URL`)
- CSS classes: kebab-case (via Tailwind)

## 🚀 Performance Tips

1. **Images**: Use optimized images from CDN
2. **Lazy Loading**: Consider React.lazy() for routes
3. **Memoization**: Use React.memo() for expensive components
4. **Code Splitting**: Vite handles this automatically

## 📚 Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide)
- [Lucide Icons](https://lucide.dev)
- [React Router](https://reactrouter.com)

## 🤝 Contributing

1. Create a new branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

**Happy Coding! 🎉**
