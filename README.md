# Paradise Nursery

Paradise Nursery is a responsive online houseplant shop built with React and Redux Toolkit. Visitors can explore indoor plants by category, add plants to a shopping cart, adjust quantities, remove items, and view an automatically calculated order total.

## Features

- Responsive landing page with a welcoming hero section and background image
- About Us page describing the nursery and its mission
- Plant catalogue with three categories and six products in each category
- Product cards with images, descriptions, prices, and Add to Cart buttons
- Redux Toolkit cart state management
- Dynamic cart item count in the navigation bar
- Increase/decrease quantity controls and item removal
- Automatic line totals and cart grand total
- Checkout placeholder message and Continue Shopping navigation

## Technology

- React
- Vite
- React Router
- Redux Toolkit
- React Redux
- CSS

## Getting Started

### Requirements

- Node.js 18 or later
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

### Create a production build

```bash
npm run build
```

The production files will be generated in the `dist` directory.

## Project Structure

```text
paradise-nursery/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── app/
    │   └── store.js
    ├── features/
    │   └── cart/
    │       └── CartSlice.jsx
    └── components/
        ├── Navbar.jsx
        ├── AboutUs.jsx
        ├── ProductList.jsx
        └── CartItem.jsx
```

## Plant Categories

- Air Purifying Plants
- Succulents
- Low Maintenance Plants

## Notes

Plant photographs are loaded from Unsplash. An internet connection is required to display the remote images.
