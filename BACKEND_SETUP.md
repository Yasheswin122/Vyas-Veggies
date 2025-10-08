# Backend Setup Guide - Vyas Veggies

## Prerequisites

1. **Node.js** (v16 or higher)
2. **MongoDB** (v5 or higher)
   - Local installation OR
   - MongoDB Atlas account (cloud)
3. **npm** or **yarn**

---

## Step 1: Install MongoDB

### Option A: Local MongoDB Installation

**Windows:**
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer
3. MongoDB will run as a Windows service automatically

**Mac (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

### Option B: MongoDB Atlas (Cloud)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname`)

---

## Step 2: Environment Configuration

1. **Copy the example environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` file with your configuration:**

   ```env
   # Server Configuration
   PORT=3001
   NODE_ENV=development

   # MongoDB Configuration
   # For local MongoDB:
   MONGODB_URI=mongodb://localhost:27017/vyas-veggies
   
   # For MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vyas-veggies

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   JWT_COOKIE_EXPIRE=7

   # Frontend URL
   FRONTEND_URL=http://localhost:5173

   # Payment Gateways (Optional - for testing)
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   ```

3. **Generate a secure JWT secret:**
   ```bash
   # On Linux/Mac:
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   
   # Or use any random string generator
   ```

---

## Step 3: Install Dependencies

```bash
npm install
```

This will install all required packages:
- express - Web framework
- mongoose - MongoDB ODM
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- dotenv - Environment variables
- cors - Cross-origin resource sharing
- cookie-parser - Cookie parsing
- stripe - Stripe payment integration
- razorpay - Razorpay payment integration
- And more...

---

## Step 4: Seed the Database

Populate the database with initial data (users, products, recipes):

```bash
npm run seed
```

This creates:
- **Admin user**: admin@vyasveggies.com / admin123
- **Test user**: john@example.com / password123
- **12 products** (vegetables, fruits, herbs)
- **3 recipes** (sample recipes)

To clear all data:
```bash
npm run seed:destroy
```

---

## Step 5: Start the Server

```bash
npm run server
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server is running on http://localhost:3001
📦 API endpoints available at http://localhost:3001/api
🌍 Environment: development
💾 Database: Connected
```

---

## Step 6: Test the API

### Using Browser
Visit: `http://localhost:3001/api/health`

Should return:
```json
{
  "status": "OK",
  "message": "Vyas Veggies API is running",
  "environment": "development",
  "timestamp": "2024-10-01T..."
}
```

### Using Postman or cURL

**Register a new user:**
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@vyasveggies.com",
    "password": "admin123"
  }'
```

**Get products:**
```bash
curl http://localhost:3001/api/products
```

---

## API Endpoints Overview

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `GET /api/auth/logout` - Logout user
- `PUT /api/auth/updatedetails` - Update user details
- `PUT /api/auth/updatepassword` - Update password

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `POST /api/products/:id/reviews` - Add review

### Recipes
- `GET /api/recipes` - Get all recipes
- `GET /api/recipes/:id` - Get single recipe
- `GET /api/recipes/featured` - Get featured recipes
- `POST /api/recipes` - Create recipe (Admin)
- `PUT /api/recipes/:id` - Update recipe (Admin)
- `DELETE /api/recipes/:id` - Delete recipe (Admin)
- `POST /api/recipes/:id/reviews` - Add review

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/myorders` - Get user's orders
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders` - Get all orders (Admin)
- `PUT /api/orders/:id/pay` - Update to paid
- `PUT /api/orders/:id/status` - Update status (Admin)
- `GET /api/orders/stats` - Get statistics (Admin)

### Payments
- `GET /api/payment/config` - Get payment config
- `POST /api/payment/stripe/create-intent` - Create Stripe intent
- `POST /api/payment/stripe/confirm` - Confirm Stripe payment
- `POST /api/payment/razorpay/create-order` - Create Razorpay order
- `POST /api/payment/razorpay/verify` - Verify Razorpay payment

---

## Payment Gateway Setup (Optional)

### Stripe Setup

1. Go to [stripe.com](https://stripe.com)
2. Create an account
3. Get your API keys from Dashboard > Developers > API keys
4. Add to `.env`:
   ```env
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```

### Razorpay Setup

1. Go to [razorpay.com](https://razorpay.com)
2. Create an account
3. Get your API keys from Settings > API Keys
4. Add to `.env`:
   ```env
   RAZORPAY_KEY_ID=rzp_test_...
   RAZORPAY_KEY_SECRET=...
   ```

---

## Database Models

### User Model
- name, email, password (hashed)
- role (user/admin)
- phone, address
- savedRecipes
- googleId (for OAuth)

### Product Model
- name, description, image
- category, price, unit
- stock, inStock, organic
- rating, reviews

### Recipe Model
- title, description, image
- category, difficulty
- prepTime, cookTime, servings
- ingredients, instructions
- rating, reviews, tags

### Order Model
- user, orderItems
- shippingAddress
- paymentMethod, paymentResult
- prices (items, tax, shipping, total)
- orderStatus, statusHistory
- timestamps

---

## Role-Based Access Control

### User Role
- Can view products and recipes
- Can place orders
- Can add reviews
- Can view own orders
- Can update own profile

### Admin Role
- All user permissions
- Can create/update/delete products
- Can create/update/delete recipes
- Can view all orders
- Can update order status
- Can view statistics

---

## Order Status Flow

```
Pending → Processing → Confirmed → Preparing → Out for Delivery → Delivered
                                                                 ↓
                                                            Cancelled
```

Each status change is recorded in `statusHistory` with timestamp and optional note.

---

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running
```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongodb
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3001
```
**Solution:** Change PORT in `.env` or kill the process using port 3001

### JWT Secret Not Set
```
Error: JWT_SECRET is not defined
```
**Solution:** Make sure `.env` file exists and has `JWT_SECRET` set

### Seeder Fails
```
Error: E11000 duplicate key error
```
**Solution:** Run `npm run seed:destroy` first, then `npm run seed`

---

## Development Tips

### View Database
Use MongoDB Compass (GUI) or mongo shell:
```bash
mongo
use vyas-veggies
db.users.find()
db.products.find()
db.orders.find()
```

### Test Authentication
1. Register/login to get JWT token
2. Copy the token
3. Use in Authorization header: `Bearer <token>`

### Reset Database
```bash
npm run seed:destroy
npm run seed
```

### Check Server Logs
The server logs all requests and errors to console.

---

## Production Deployment

### Environment Variables
Set these in production:
```env
NODE_ENV=production
MONGODB_URI=<production_mongodb_uri>
JWT_SECRET=<strong_random_secret>
FRONTEND_URL=<production_frontend_url>
```

### Security Checklist
- [ ] Use strong JWT_SECRET
- [ ] Enable HTTPS
- [ ] Set secure cookie options
- [ ] Use production MongoDB
- [ ] Enable rate limiting
- [ ] Set up monitoring
- [ ] Configure CORS properly
- [ ] Use environment variables for all secrets

---

## API Documentation

Full API documentation available in `API_DOCUMENTATION.md`

---

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation
3. Check server logs
4. Verify environment variables

---

**Backend is ready! 🚀**

Next step: Connect the frontend to use these APIs.
