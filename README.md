# Electro Store

A responsive electronics storefront built with React. Products come from the public [Fake Store API](https://fakestoreapi.com/).

This is a front-end practice project. There is no real checkout or payment.

![Homepage of Electro Store](docs/screenshot.webp)

## Features

- Home page with featured products
- Product overview and product detail pages
- Shopping cart with item count and total price
- Loading and error states for API requests
- Responsive navigation menu

## Tech stack

React 19, React Router 7, Tailwind CSS 4, Vite 8, ESLint

## Getting started

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/Raadwajeeh/electro-store.git
cd electro-store
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code with ESLint |

## Project structure

```text
src/
├── components/   Navbar, hero, categories and product card
├── hooks/        useProducts: loads products with loading and error state
├── pages/        Home, products, product details and cart
├── services/     Calls to the Fake Store API
├── App.jsx       Routes and cart state
└── main.jsx      Entry point
```

## Known limitations

- The cart is kept in memory and is emptied when the page is refreshed.
- The category tiles all open the full product list.
