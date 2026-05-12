# Coffee Shop Website (Artisan Editorial)

A full-stack e-commerce web application for a premium artisan coffee roaster, "Dark Roast Pro". The project features an editorial-style, premium UI designed to showcase single-origin coffees, manage an integrated shopping cart, and provide a subscription service.

## 🚀 Features

- **Editorial-Style UI**: A beautiful, premium, and responsive user interface built with React, Vite, and Tailwind CSS.
- **Product Catalog**: Showcase single-origin coffees and blends with detailed descriptions and pricing.
- **Shopping Cart**: Fully functional cart management system.
- **Subscription Service**: Allows users to subscribe to their favorite coffee blends.
- **Contact Form**: An interactive contact form with proper success feedback and backend email integration.
- **Backend API**: RESTful API built with Node.js, Express, and MongoDB (Mongoose) for managing products and user data.

## 🛠️ Tech Stack

**Frontend:**
- React 19
- Vite
- Tailwind CSS v4
- Framer Motion (for animations)
- React Router DOM
- Axios

**Backend:**
- Node.js
- Express
- MongoDB (Mongoose)
- Nodemailer (for email services)
- CORS & dotenv

## 📦 Project Structure

```
CoffeeShopWebsite/
├── client/         # React frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components (Cart, Navigation, etc.)
│   │   ├── pages/       # Page components (Home, Shop, Story, Journal, etc.)
│   │   └── index.css    # Tailwind CSS configuration and global styles
│   ├── package.json
│   └── vite.config.js
└── server/         # Node.js backend
    ├── index.js    # Express app entry point
    ├── db.js       # MongoDB connection setup
    └── package.json
```

## 💻 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or MongoDB Atlas URI)

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/CoffeeShopWebsite.git
   cd CoffeeShopWebsite
   ```

2. **Setup the Backend Server:**
   ```bash
   cd server
   npm install
   ```
   - Create a `.env` file in the `server` directory and add your MongoDB URI and email credentials:
     ```env
     PORT=5000
     MONGO_URI=your_mongodb_connection_string
     EMAIL_USER=your_email@example.com
     EMAIL_PASS=your_email_password
     ```
   - Start the server:
     ```bash
     npm run dev
     ```

3. **Setup the Frontend Client:**
   ```bash
   cd ../client
   npm install
   ```
   - Start the React development server:
     ```bash
     npm run dev
     ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` to see the application running.

## 📜 License

This project is licensed under the MIT License.
