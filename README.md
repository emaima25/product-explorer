# ÉLAN MARKET — Product Explorer

A modern, responsive product browsing application built with React. Explore products, search by name, filter by category, view product details, and manage your shopping cart.

## Features

- **Product Listing:** Fetches products from the DummyJSON API.
- **Search:** Search products by name with a 500ms debounce.
- **Category Filter:** Filter products by their categories.
- **Product Details:** View individual product information using dynamic routes.
- **Shopping Cart:** Add products, remove products, and update quantities.
- **Cart Management:** Displays total item count and total price.
- **Persistent Cart:** Saves cart data in localStorage so items remain after refreshing.
- **Loading and Error States:** Provides feedback while fetching products and when errors occur.

## Technologies Used

- React
- JavaScript
- Tailwind CSS
- React Router DOM
- Context API
- useReducer
- useEffect and useState
- DummyJSON API
- Vite

## Project Structure

```text
product-explorer/
├── public/
├── screenshots/
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   └── ProductSection.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── hooks/
│   │   └── useDebounce.js
│   ├── pages/
│   │   ├── Cart.jsx
│   │   └── ProductDetails.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/emaima25/product-explorer.git
```

### 2. Navigate to the project folder

```bash
cd product-explorer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

## Screenshots

### Homepage
![Homepage](screenshots/Home.png)

### Product Catalogue
![Product Catalogue](screenshots/Product-Catalogue.png)

### Product Details
![Product Details](screenshots/Product-Details.png)

### Shopping Cart
![Shopping Cart](screenshots/Shopping-Cart.png)

### Categories
![Categories](screenshots/Categories.png)

## Author

Emaima Naveed

BS Software Engineering Student