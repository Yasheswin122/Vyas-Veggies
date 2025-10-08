# 🥬 Vyas Veggies - Food Ordering & Recipe Platform

A modern, full-stack web application for food ordering and recipe discovery with complete authentication, payment integration, and order tracking.

![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)
![MongoDB](https://img.shields.io/badge/mongodb-5.0+-green.svg)

---

## ✨ Features

### Frontend
- 🎨 Modern UI with React, Tailwind CSS, and ShadCN UI
- 🌓 Dark/Light mode toggle with persistence
- 🍽️ Recipe browsing with advanced search and filters
- 🛒 Shopping cart with real-time updates
- 💳 Integrated payment processing (Stripe & Razorpay)
- 👤 User authentication and profile management
- 📦 Order tracking with status updates
- 📱 Fully responsive mobile-first design
- ⭐ Product and recipe reviews
- 🔍 Real-time search and filtering

### Backend
- 🔐 JWT-based authentication
- 👥 Role-based access control (User/Admin)
- 📊 RESTful API with 35+ endpoints
- 💾 MongoDB database with Mongoose ODM
- 💰 Payment gateway integration (Stripe & Razorpay)
- 📧 Order management system
- 🔄 Real-time stock management
- 📈 Admin dashboard with statistics
- 🛡️ Secure password hashing with bcrypt
- 🌐 CORS enabled for cross-origin requests

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

```bash
# Clone or navigate to project
cd a:/vv

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your configuration

# Seed database with sample data
npm run seed

# Start backend server
npm run server

# In another terminal, start frontend
npm run dev
```

Visit: **http://localhost:5173**

📖 **Detailed setup guide**: See [QUICK_START.md](QUICK_START.md)

---

## 🧪 Test Credentials

### Admin Account
```
Email: admin@vyasveggies.com
Password: admin123
```

### User Account
```
Email: john@example.com
Password: password123
```

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - UI library
- **React Router 6** - Client-side routing
- **Tailwind CSS 3.3** - Utility-first CSS
- **ShadCN UI** - Component library
- **Lucide React** - Icons
- **Axios** - HTTP client
- **Vite 5** - Build tool

### Backend
- **Node.js** - Runtime
- **Express 4.18** - Web framework
- **MongoDB** - Database
- **Mongoose 8** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Stripe & Razorpay** - Payments
- **Passport** - OAuth (ready)

---

## 📁 Project Structure

```
vyas-veggies/
├── server/                      # Backend
│   ├── config/                  # Database config
│   ├── controllers/             # Route controllers
│   ├── middleware/              # Auth & error handling
│   ├── models/                  # MongoDB models
│   ├── routes/                  # API routes
│   ├── seeder.js               # Database seeder
│   └── index.js                # Server entry
│
├── src/                         # Frontend
│   ├── components/              # React components
│   │   ├── ui/                 # ShadCN components
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── contexts/               # React contexts
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   └── ThemeContext.jsx
│   ├── pages/                  # Page components
│   ├── lib/                    # Utilities & API
│   ├── App.jsx
│   └── main.jsx
│
├── .env.example                # Environment template
├── package.json                # Dependencies
├── vite.config.js             # Vite config
├── tailwind.config.js         # Tailwind config
└── README.md                  # This file
```

---

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Get started in 5 minutes
- **[BACKEND_SETUP.md](BACKEND_SETUP.md)** - Backend configuration guide
- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Complete API reference
- **[DEVELOPMENT.md](DEVELOPMENT.md)** - Development guide
- **[COMPLETE_PROJECT_SUMMARY.md](COMPLETE_PROJECT_SUMMARY.md)** - Full feature list

---

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/updatedetails` - Update profile
- `PUT /api/auth/updatepassword` - Change password

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Recipes
- `GET /api/recipes` - Get all recipes
- `GET /api/recipes/featured` - Get featured recipes
- `POST /api/recipes` - Create recipe (Admin)
- `PUT /api/recipes/:id` - Update recipe (Admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/myorders` - Get user orders
- `GET /api/orders` - Get all orders (Admin)
- `PUT /api/orders/:id/status` - Update status (Admin)

### Payments
- `POST /api/payment/stripe/create-intent` - Stripe payment
- `POST /api/payment/razorpay/create-order` - Razorpay payment

📖 **Full API docs**: See [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

---

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start frontend dev server
npm run server          # Start backend server

# Database
npm run seed            # Seed database with sample data
npm run seed:destroy    # Clear all data

# Production
npm run build           # Build for production
npm run preview         # Preview production build
```

---

## 🌟 Key Features Explained

### Authentication & Authorization
- JWT token-based authentication
- Role-based access (User/Admin)
- Secure password hashing
- Protected routes
- Token expiration handling

### Shopping Experience
- Add products to cart
- Update quantities
- Remove items
- Cart persistence
- Price calculations
- Free delivery threshold

### Order Management
- Create orders
- Track order status
- View order history
- Admin order management
- Status updates with history
- Stock management

### Payment Integration
- Stripe for international payments
- Razorpay for Indian payments
- Secure payment processing
- Payment confirmation
- Webhook support

---

## 🎨 Screenshots

### Homepage
Modern hero section with featured products and recipes

### Order Page
Browse products with search and filters

### Cart & Checkout
Seamless checkout experience with payment integration

### Profile
User dashboard with order history and saved recipes

---

## 🔐 Security Features

- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Protected API routes
- ✅ Role-based authorization
- ✅ CORS configuration
- ✅ Input validation
- ✅ SQL injection prevention (NoSQL)
- ✅ XSS protection

---

## 📊 Database Models

### User
- Authentication details
- Profile information
- Saved recipes
- Role (user/admin)

### Product
- Product details
- Pricing & stock
- Categories
- Reviews & ratings

### Recipe
- Ingredients & instructions
- Cooking times
- Difficulty level
- Reviews & ratings

### Order
- Order items
- Shipping address
- Payment details
- Status tracking
- Order history

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Railway)
```bash
# Set environment variables
# Deploy entire project
```

### Database (MongoDB Atlas)
- Create cluster
- Get connection string
- Update MONGODB_URI

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📝 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Created with ❤️ for learning and demonstration purposes.

---

## 🙏 Acknowledgments

- React team for the amazing library
- Tailwind CSS for the utility-first approach
- ShadCN UI for beautiful components
- MongoDB for the flexible database
- Stripe & Razorpay for payment solutions

---

## 📞 Support

For issues or questions:
1. Check [QUICK_START.md](QUICK_START.md)
2. Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
3. Check server logs
4. Verify environment variables

---

## 🎉 Status

**✅ Production Ready**

All features implemented and tested. Ready for deployment!

---

**Built with React, Node.js, MongoDB, and ❤️**
