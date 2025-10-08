# Vyas Veggies - Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

3. **Start Backend Server (Optional)**
   ```bash
   npm run server
   ```
   The API will be available at `http://localhost:3001`

## 📁 Project Structure

```
vyas-veggies/
├── src/
│   ├── components/
│   │   ├── ui/              # ShadCN UI components
│   │   │   ├── button.jsx
│   │   │   ├── card.jsx
│   │   │   ├── input.jsx
│   │   │   └── badge.jsx
│   │   ├── Navbar.jsx       # Navigation bar
│   │   └── Footer.jsx       # Footer component
│   ├── contexts/
│   │   ├── ThemeContext.jsx # Dark/Light mode
│   │   └── CartContext.jsx  # Shopping cart state
│   ├── pages/
│   │   ├── Home.jsx         # Homepage
│   │   ├── Recipes.jsx      # Recipe catalog
│   │   ├── Order.jsx        # Product ordering
│   │   ├── Cart.jsx         # Shopping cart
│   │   ├── Checkout.jsx     # Checkout process
│   │   ├── Profile.jsx      # User profile
│   │   ├── About.jsx        # About page
│   │   └── Contact.jsx      # Contact page
│   ├── lib/
│   │   └── utils.js         # Utility functions
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── server/
│   └── index.js             # Express backend
├── public/                  # Static assets
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## ✨ Features

### Frontend Features
- ✅ Modern React 18 with Hooks
- ✅ React Router for navigation
- ✅ Tailwind CSS for styling
- ✅ ShadCN UI components
- ✅ Dark/Light mode toggle
- ✅ Responsive design (mobile-first)
- ✅ Shopping cart with localStorage
- ✅ Search and filter functionality
- ✅ Dynamic recipe cards
- ✅ User profile management

### Pages Implemented
1. **Home** - Hero banner, categories, featured recipes, features section
2. **Recipes** - Recipe catalog with search, category, and difficulty filters
3. **Order** - Product catalog with add-to-cart functionality
4. **Cart** - Shopping cart with quantity management
5. **Checkout** - Order form with payment details
6. **Profile** - User details, order history, saved recipes
7. **About** - Company information and team
8. **Contact** - Contact form and information

### Backend Features
- ✅ Express.js REST API
- ✅ CORS enabled
- ✅ Product endpoints
- ✅ Recipe endpoints
- ✅ Order processing

## 🎨 Customization

### Theme Colors
Edit `src/index.css` to customize the color scheme:
- Primary color: Green (#22c55e)
- Supports dark and light modes

### Adding New Products
Edit the products array in `server/index.js` or create a database connection.

### Adding New Recipes
Edit the recipes array in `server/index.js` or connect to a recipe API.

## 🔧 Available Scripts

- `npm run dev` - Start development server (Vite)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start backend API server

## 📦 Dependencies

### Core
- react, react-dom - UI library
- react-router-dom - Routing
- vite - Build tool

### UI & Styling
- tailwindcss - Utility-first CSS
- lucide-react - Icon library
- class-variance-authority - Component variants
- clsx, tailwind-merge - Class name utilities

### Backend
- express - Web framework
- cors - CORS middleware

## 🌐 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the 'dist' folder
```

### Backend (Heroku/Railway)
```bash
# Deploy the entire project
# Set start command: node server/index.js
```

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 or 3001 is in use:
- Frontend: Vite will automatically use the next available port
- Backend: Set PORT environment variable

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
Ensure you're using Node.js v16 or higher:
```bash
node --version
```

## 📝 Notes

- Cart data persists in localStorage
- Theme preference persists in localStorage
- Mock data is used for demonstration
- Images are loaded from Unsplash CDN

## 🤝 Support

For issues or questions, visit the Contact page or open an issue on GitHub.

---

**Built with ❤️ using React, Tailwind CSS, and ShadCN UI**
