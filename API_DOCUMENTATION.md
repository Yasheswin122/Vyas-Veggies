# Vyas Veggies - API Documentation

## Base URL
```
http://localhost:3001/api
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1 (555) 123-4567"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Login
**POST** `/auth/login`

Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Get Current User
**GET** `/auth/me`

Get logged in user's profile.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "savedRecipes": []
  }
}
```

### Update User Details
**PUT** `/auth/updatedetails`

Update user profile information.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "John Smith",
  "phone": "+1 (555) 999-8888",
  "address": {
    "street": "456 Oak Ave",
    "city": "Boston",
    "zipCode": "02101"
  }
}
```

### Update Password
**PUT** `/auth/updatepassword`

Change user password.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

### Logout
**GET** `/auth/logout`

Logout user and clear cookie.

**Headers:** `Authorization: Bearer <token>`

---

## Recipe Endpoints

### Get All Recipes
**GET** `/recipes`

Get list of recipes with optional filters.

**Query Parameters:**
- `category` - Filter by category (Breakfast, Lunch, Dinner, etc.)
- `difficulty` - Filter by difficulty (Easy, Medium, Hard)
- `search` - Search by title/description
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)

**Example:**
```
GET /recipes?category=Lunch&difficulty=Easy&page=1
```

**Response:**
```json
{
  "success": true,
  "count": 10,
  "totalPages": 1,
  "currentPage": 1,
  "data": [
    {
      "_id": "recipe_id",
      "title": "Mediterranean Quinoa Bowl",
      "description": "Healthy quinoa bowl",
      "category": "Lunch",
      "difficulty": "Easy",
      "prepTime": 15,
      "cookTime": 20,
      "servings": 4,
      "rating": 4.8,
      "image": "image_url"
    }
  ]
}
```

### Get Single Recipe
**GET** `/recipes/:id`

Get detailed recipe information.

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "recipe_id",
    "title": "Mediterranean Quinoa Bowl",
    "ingredients": [
      {
        "name": "Quinoa",
        "quantity": "1",
        "unit": "cup"
      }
    ],
    "instructions": [
      {
        "step": 1,
        "description": "Cook quinoa..."
      }
    ],
    "reviews": []
  }
}
```

### Create Recipe (Admin Only)
**POST** `/recipes`

Create a new recipe.

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "title": "New Recipe",
  "description": "Recipe description",
  "category": "Lunch",
  "difficulty": "Easy",
  "prepTime": 15,
  "cookTime": 30,
  "servings": 4,
  "image": "image_url",
  "ingredients": [
    {
      "name": "Ingredient",
      "quantity": "1",
      "unit": "cup"
    }
  ],
  "instructions": [
    {
      "step": 1,
      "description": "Step description"
    }
  ]
}
```

### Update Recipe (Admin Only)
**PUT** `/recipes/:id`

Update existing recipe.

**Headers:** `Authorization: Bearer <admin_token>`

### Delete Recipe (Admin Only)
**DELETE** `/recipes/:id`

Delete a recipe.

**Headers:** `Authorization: Bearer <admin_token>`

### Add Recipe Review
**POST** `/recipes/:id/reviews`

Add a review to a recipe.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "rating": 5,
  "comment": "Great recipe!"
}
```

### Get Featured Recipes
**GET** `/recipes/featured`

Get top-rated featured recipes.

---

## Product Endpoints

### Get All Products
**GET** `/products`

Get list of products with optional filters.

**Query Parameters:**
- `category` - Filter by category
- `organic` - Filter organic products (true/false)
- `search` - Search by name/description
- `page` - Page number
- `limit` - Items per page

**Response:**
```json
{
  "success": true,
  "count": 12,
  "data": [
    {
      "_id": "product_id",
      "name": "Fresh Tomatoes",
      "price": 3.99,
      "unit": "per lb",
      "category": "Vegetables",
      "organic": true,
      "stock": 100,
      "inStock": true,
      "image": "image_url"
    }
  ]
}
```

### Get Single Product
**GET** `/products/:id`

Get detailed product information.

### Create Product (Admin Only)
**POST** `/products`

Create a new product.

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "name": "Product Name",
  "description": "Product description",
  "price": 4.99,
  "unit": "per lb",
  "category": "Vegetables",
  "stock": 100,
  "organic": true,
  "image": "image_url"
}
```

### Update Product (Admin Only)
**PUT** `/products/:id`

Update existing product.

### Delete Product (Admin Only)
**DELETE** `/products/:id`

Delete a product.

### Add Product Review
**POST** `/products/:id/reviews`

Add a review to a product.

**Headers:** `Authorization: Bearer <token>`

---

## Order Endpoints

### Create Order
**POST** `/orders`

Create a new order.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "orderItems": [
    {
      "product": "product_id",
      "name": "Fresh Tomatoes",
      "quantity": 2,
      "price": 3.99,
      "image": "image_url"
    }
  ],
  "shippingAddress": {
    "fullName": "John Doe",
    "phone": "+1 (555) 123-4567",
    "street": "123 Main St",
    "city": "New York",
    "zipCode": "10001"
  },
  "paymentMethod": "stripe",
  "itemsPrice": 7.98,
  "taxPrice": 0.64,
  "shippingPrice": 5.99,
  "totalPrice": 14.61
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "order_id",
    "orderStatus": "Pending",
    "totalPrice": 14.61
  }
}
```

### Get Order by ID
**GET** `/orders/:id`

Get order details.

**Headers:** `Authorization: Bearer <token>`

### Get My Orders
**GET** `/orders/myorders`

Get logged in user's orders.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "order_id",
      "orderStatus": "Delivered",
      "totalPrice": 45.99,
      "createdAt": "2024-10-01T10:00:00.000Z"
    }
  ]
}
```

### Get All Orders (Admin Only)
**GET** `/orders`

Get all orders with filters.

**Headers:** `Authorization: Bearer <admin_token>`

**Query Parameters:**
- `status` - Filter by order status
- `page` - Page number
- `limit` - Items per page

### Update Order to Paid
**PUT** `/orders/:id/pay`

Mark order as paid.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "id": "payment_id",
  "status": "succeeded",
  "update_time": "2024-10-01T10:00:00.000Z",
  "email_address": "john@example.com"
}
```

### Update Order Status (Admin Only)
**PUT** `/orders/:id/status`

Update order status.

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "status": "Out for Delivery",
  "note": "Order dispatched"
}
```

**Order Statuses:**
- Pending
- Processing
- Confirmed
- Preparing
- Out for Delivery
- Delivered
- Cancelled

### Get Order Statistics (Admin Only)
**GET** `/orders/stats`

Get order statistics.

**Headers:** `Authorization: Bearer <admin_token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalOrders": 150,
    "pendingOrders": 10,
    "processingOrders": 25,
    "deliveredOrders": 100,
    "totalRevenue": 15000.50
  }
}
```

---

## Payment Endpoints

### Get Payment Config
**GET** `/payment/config`

Get payment gateway public keys.

**Response:**
```json
{
  "success": true,
  "data": {
    "stripePublishableKey": "pk_test_...",
    "razorpayKeyId": "rzp_test_..."
  }
}
```

### Create Stripe Payment Intent
**POST** `/payment/stripe/create-intent`

Create a Stripe payment intent.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "amount": 50.00,
  "currency": "usd"
}
```

**Response:**
```json
{
  "success": true,
  "clientSecret": "pi_xxx_secret_xxx",
  "paymentIntentId": "pi_xxx"
}
```

### Confirm Stripe Payment
**POST** `/payment/stripe/confirm`

Confirm Stripe payment.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "paymentIntentId": "pi_xxx"
}
```

### Create Razorpay Order
**POST** `/payment/razorpay/create-order`

Create a Razorpay order.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "amount": 1000,
  "currency": "INR"
}
```

### Verify Razorpay Payment
**POST** `/payment/razorpay/verify`

Verify Razorpay payment signature.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "razorpay_order_id": "order_xxx",
  "razorpay_payment_id": "pay_xxx",
  "razorpay_signature": "signature_xxx"
}
```

---

## Error Responses

All endpoints may return error responses in this format:

```json
{
  "success": false,
  "error": "Error message here"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## Rate Limiting

API requests are rate-limited to prevent abuse. Current limits:
- 100 requests per 15 minutes per IP

---

## Pagination

List endpoints support pagination with these query parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12, max: 100)

Paginated responses include:
```json
{
  "count": 50,
  "totalPages": 5,
  "currentPage": 1,
  "data": []
}
```

---

## Testing

### Default Admin Credentials
```
Email: admin@vyasveggies.com
Password: admin123
```

### Default User Credentials
```
Email: john@example.com
Password: password123
```

---

## Webhooks

### Stripe Webhook
**POST** `/payment/stripe/webhook`

Endpoint for Stripe webhook events.

Configure in Stripe Dashboard:
```
https://your-domain.com/api/payment/stripe/webhook
```

Events handled:
- `payment_intent.succeeded`
- `payment_intent.payment_failed`

---

## Notes

1. All timestamps are in ISO 8601 format
2. Prices are in decimal format (e.g., 10.99)
3. JWT tokens expire after 7 days
4. File uploads are not yet implemented
5. Google OAuth routes are commented out (requires configuration)
