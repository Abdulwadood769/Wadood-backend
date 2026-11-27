# Shop.Co Backend

Express + MongoDB API for the supplied Shop.Co React storefront.

## Setup
1. Install Node.js 18+ (Node.js 20 LTS is recommended).
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `MONGO_URI` to your own MongoDB connection string and set a long random `JWT_SECRET`.
5. Set `CLIENT_URL=http://localhost:5173` for local frontend development. Multiple frontend origins may be comma-separated.
6. Run `npm run seed` only on a fresh/test database. **This command deletes all existing Product documents before inserting the supplied storefront products.**
7. Run `npm run dev`.

API: `http://localhost:4000`  
Health check: `http://localhost:4000/api/health`

## Frontend connection
In the separate frontend project, copy `.env.example` to `.env` and set `VITE_API_URL=http://localhost:4000/api`. Start this backend before the Vite frontend. The API serves product images from `/images`.

## Environment
The backend reads `MONGO_URI` (also accepts legacy `MONGO_URL`), `PORT`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `CLIENT_URL`. Never commit `.env`, database credentials, or JWT secrets. If a real database credential has ever been shared or committed, rotate it in MongoDB Atlas and use the replacement only in your local `.env`.

## API endpoints
- Public: `GET /api/products`, `GET /api/products/:id`, `GET /api/categories`
- Authentication: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Protected cart: `GET /api/cart`, `POST /api/cart/items`, `PATCH /api/cart/items/:itemId`, `DELETE /api/cart/items/:itemId`, `DELETE /api/cart`
- Protected orders: `POST /api/orders/checkout`, `GET /api/orders/my`
- Protected wishlist: `GET /api/wishlist`, `POST /api/wishlist/:productId`
- Admin product and order management routes require an authenticated admin user.

## Notes
The supplied frontend currently has a guest localStorage cart and backend-aware cart synchronization when a JWT is present. It does not yet provide login/register or checkout screens; the frontend exports API helpers for those flows, but a UI must call them to expose the complete customer journey.
