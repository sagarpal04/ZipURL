# ZipURL - URL Shortener

ZipURL is a full-stack, responsive URL shortener application. It allows users to convert long URLs into pristine, trackable short links and provides a stunning analytics dashboard to monitor clicks, locations, and timestamps.

## 🚀 Built With

### Frontend Stack
* **Framework:** React 18
* **Build Tool:** Vite
* **Routing:** React Router v6
* **HTTP Client:** Axios
* **Styling:** Vanilla CSS (with modern variables and glassmorphism UI)

### Backend Stack
* **Environment:** Node.js
* **Framework:** Express.js
* **Database Object Relational Mapper (ORM):** Sequelize
* **Database:** MySQL
* **Authentication:** JSON Web Tokens (jsonwebtoken) & bcryptjs
* **URL Generation:** nanoid
* **External API:** `ipapi.co` (via node-fetch for geolocation tracking)

---

## 🗄️ Database Schema

The database uses **MySQL** through the Sequelize ORM, structured with the following models:

### 1. `Users` Table
Stores registered users.
* **`id`**: `INTEGER` (Auto Increment, Primary Key)
* **`username`**: `STRING` (Not Null, Unique)
* **`email`**: `STRING` (Not Null, Unique, validated as Email)
* **`password`**: `STRING` (Not Null, hashed)
* **`createdAt` / `updatedAt`**: Auto-managed timestamps

### 2. `Urls` Table
Stores the mapping between original and shortened URLs.
* **`id`**: `INTEGER` (Auto Increment, Primary Key)
* **`shortId`**: `STRING` (Not Null, Unique, length 6 generated via nanoid)
* **`originalUrl`**: `STRING(2048)` (Not Null)
* **`userId`**: `INTEGER` (Nullable) - Foreign key referencing the user who generated the URL (if logged in).
* **`createdAt` / `updatedAt`**: Auto-managed timestamps

### 3. `Clicks` Table
Tracks analytic data for every visit to a shortened link.
* **`id`**: `INTEGER` (Auto Increment, Primary Key)
* **`shortId`**: `STRING` (Not Null) - References the shortened URL visited.
* **`country`**: `STRING` (Default: 'Unknown') - Derived from user's IP address.
* **`city`**: `STRING` (Default: 'Unknown') - Derived from user's IP address.
* **`time`**: `DATE` (Default: `NOW()`)
* **`createdAt` / `updatedAt`**: Auto-managed timestamps

---

## ⚙️ Running Locally

### Backend Setup
1. Open the `backend` directory.
2. Create a `.env` file with the following variables:
   ```env
   DB_HOST=127.0.0.1
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=urlshorter
   PORT=5005
   JWT_SECRET=your_jwt_secret
   ```
3. Run `npm install` to install dependencies.
4. Run `npm start` to start the Node backend with nodemon. (The server will automatically sync the database schemas).

### Frontend Setup
1. Open the `frontend` directory.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the Vite development server.
4. Open the displayed `localhost` link (e.g. `http://localhost:5173`) in your browser to start generating short links!
