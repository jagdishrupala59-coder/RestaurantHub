# RestaurantHub

RestaurantHub is a full-stack online food ordering system built with AngularJS 1.x, Node.js, Express, MongoDB, Mongoose, JWT authentication, Bootstrap 4, and custom CSS.

## Project Structure

```text
RestaurantHub/
  client/   AngularJS frontend
  server/   Express + MongoDB backend
```

## Prerequisites

- Node.js 18+
- MongoDB running locally, or a MongoDB Atlas connection string

## Backend Setup

```bash
cd server
npm install
copy .env.example .env
npm start
```

The API runs on `http://localhost:3000`.

Update `server/.env` if needed:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/restauranthub
JWT_SECRET=change_this_secret
PORT=3000
```

On startup, the server seeds the database with 8 menu items across Starters, Main Course, Drinks, and Desserts if the menu collection is empty. It also creates the sample admin and user accounts if they do not exist.

## Frontend Setup

Serve the `client` folder with any static file server. For example:

```bash
cd client
npx http-server -p 8080
```

Open `http://localhost:8080` in your browser.

The frontend includes demo restaurant/menu data and local fallback auth/orders, so the site still shows restaurants, dishes, checkout, and order demos even if the backend or MongoDB is not running yet. When the API is available, authentication and orders use the real backend automatically.

Registered users are saved in MongoDB through `POST /api/auth/register` when the backend is running. In frontend-only demo mode, newly registered users are saved in browser `localStorage`, so they can log in again from the same browser.

## Sample Accounts

Admin:

```text
Email: admin@restauranthub.com
Password: admin123
```

User:

```text
Email: user@restauranthub.com
Password: user123
```

## API Routes

Authentication:

- `POST /api/auth/register`
- `POST /api/auth/login`

Menu:

- `GET /api/menu`
- `GET /api/menu/:category`
- `POST /api/menu` admin only
- `PUT /api/menu/:id` admin only
- `DELETE /api/menu/:id` admin only

Orders:

- `POST /api/orders`
- `GET /api/orders/my`
- `GET /api/orders` admin only
- `PUT /api/orders/:id/status` admin only

JWTs are stored in browser `localStorage` and sent as `Authorization: Bearer <token>` on API requests.
