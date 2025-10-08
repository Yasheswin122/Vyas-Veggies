# 🚀 Quick Start Guide - Vyas Veggies

Get your application running in 5 minutes!

---

## Prerequisites Checklist

- [ ] Node.js installed (v16+)
- [ ] MongoDB installed or MongoDB Atlas account
- [ ] Terminal/Command Prompt open

---

## Step-by-Step Setup

### 1️⃣ Install Dependencies (2 minutes)

```bash
cd a:/vv
npm install
```

Wait for all packages to install...

---

### 2️⃣ Configure Environment (1 minute)

**Option A: Use Default Settings (Easiest)**

Create a `.env` file in the root directory:

```bash
# Copy this into .env file
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/vyas-veggies
JWT_SECRET=vyas_veggies_super_secret_key_2024
JWT_EXPIRE=7d
JWT_COOKIE_EXPIRE=7
FRONTEND_URL=http://localhost:5173
```

**Option B: Use MongoDB Atlas (Cloud)**

If you don't have MongoDB installed locally:
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster
4. Get connection string
5. Replace `MONGODB_URI` in `.env`

---

### 3️⃣ Start MongoDB (Skip if using Atlas)

**Windows:**
```bash
net start MongoDB
```

**Mac:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongodb
```

---

### 4️⃣ Seed Database (30 seconds)

```bash
npm run seed
```

This creates:
- ✅ Admin user: `admin@vyasveggies.com` / `admin123`
- ✅ Test user: `john@example.com` / `password123`
- ✅ 12 products
- ✅ 3 recipes

---

### 5️⃣ Start the Application

**Open TWO terminal windows:**

**Terminal 1 - Backend:**
```bash
npm run server
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server is running on http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

You should see:
```
VITE ready in XXX ms
➜ Local: http://localhost:5173/
```

---

## 6️⃣ Open in Browser

Navigate to: **http://localhost:5173**

---

## 🎯 Test the Application

### Test User Login
1. Click **Login** in navbar
2. Use credentials:
   - Email: `john@example.com`
   - Password: `password123`
3. You're logged in as a regular user!

### Test Admin Login
1. Logout (if logged in)
2. Login with:
   - Email: `admin@vyasveggies.com`
   - Password: `admin123`
3. You're logged in as admin!

### Test Shopping
1. Go to **Order Now**
2. Click **Add** on any product
3. View **Cart** (icon in navbar)
4. Proceed to **Checkout**
5. Fill form and place order

### Test Recipes
1. Go to **Recipes**
2. Use search and filters
3. Click on any recipe
4. View details

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Fix:** Make sure MongoDB is running
```bash
# Check if MongoDB is running
# Windows: services.msc (look for MongoDB)
# Mac: brew services list
# Linux: sudo systemctl status mongodb
```

### Port Already in Use
```
Error: Port 3001 is already in use
```
**Fix:** Kill the process or change port in `.env`
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3001 | xargs kill -9
```

### Dependencies Error
```
Error: Cannot find module 'xyz'
```
**Fix:** Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Seeder Error
```
Error: E11000 duplicate key error
```
**Fix:** Clear database first
```bash
npm run seed:destroy
npm run seed
```

---

## 📱 Features to Try

### As User:
- ✅ Browse products and recipes
- ✅ Add items to cart
- ✅ Place orders
- ✅ View order history
- ✅ Save recipes
- ✅ Add reviews
- ✅ Update profile

### As Admin:
- ✅ All user features
- ✅ Create/edit/delete products
- ✅ Create/edit/delete recipes
- ✅ View all orders
- ✅ Update order status
- ✅ View statistics

---

## 🎨 UI Features to Explore

- **Dark Mode**: Click moon/sun icon in navbar
- **Mobile View**: Resize browser or use mobile device
- **Search**: Try searching products and recipes
- **Filters**: Filter by category, difficulty, etc.
- **Cart Badge**: Shows item count
- **Responsive**: Works on all screen sizes

---

## 📊 API Testing (Optional)

### Using Browser
Visit: `http://localhost:3001/api/health`

### Using Postman/Thunder Client

**Get Products:**
```
GET http://localhost:3001/api/products
```

**Login:**
```
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "email": "admin@vyasveggies.com",
  "password": "admin123"
}
```

Copy the `token` from response and use in headers:
```
Authorization: Bearer <your_token>
```

---

## 🔧 Useful Commands

```bash
# Start frontend
npm run dev

# Start backend
npm run server

# Seed database
npm run seed

# Clear database
npm run seed:destroy

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📚 Documentation

- **API Documentation**: `API_DOCUMENTATION.md`
- **Backend Setup**: `BACKEND_SETUP.md`
- **Development Guide**: `DEVELOPMENT.md`
- **Complete Summary**: `COMPLETE_PROJECT_SUMMARY.md`

---

## ✅ Success Checklist

- [ ] Dependencies installed
- [ ] MongoDB running
- [ ] Database seeded
- [ ] Backend server running (port 3001)
- [ ] Frontend running (port 5173)
- [ ] Can access http://localhost:5173
- [ ] Can login with test credentials
- [ ] Can browse products
- [ ] Can add to cart
- [ ] Dark mode works

---

## 🎉 You're All Set!

Your full-stack application is now running with:
- ✅ React frontend
- ✅ Express backend
- ✅ MongoDB database
- ✅ JWT authentication
- ✅ Payment integration ready
- ✅ Order tracking system

**Enjoy exploring Vyas Veggies! 🥬🍎🌿**

---

## 💡 Pro Tips

1. **Keep both terminals open** while developing
2. **Frontend auto-reloads** on file changes
3. **Backend requires restart** after changes
4. **Check browser console** for errors
5. **Check terminal logs** for backend errors
6. **Use React DevTools** for debugging
7. **MongoDB Compass** for viewing database

---

## 🆘 Need Help?

1. Check the troubleshooting section above
2. Review documentation files
3. Check server logs in terminal
4. Verify `.env` configuration
5. Ensure MongoDB is running
6. Try clearing cache and restarting

---

**Happy Coding! 🚀**
