# Shop Desk: E-Commerce Dashboard

**Live URL:https://ecommerce-dashboard-nine-ruddy-67.vercel.app** add after deploying

## Features
- Firebase email/password signup, login, logout and protected routes
- CRUD with LocalStorage: vendors, buyers, products, categories, shipping, orders, payments, reviews
- Search, filters, pagination, product images, form validation
- Cart, wishlist, checkout, overview stats, settings; responsive layout

## Folder structure
src/
- App.jsx: routes and layout
- config.js: entity and field definitions
- Crud.jsx: reusable list and detail screens
- Form.jsx: reusable validated form
- Pages.jsx: auth, signup, dashboard, cart, checkout, settings
- store.js: LocalStorage helpers
- firebase.js: auth setup

## Setup
1. In the Firebase console, create a project, add a Web app and enable Authentication > Email/Password.
2. Copy `.env.example` to `.env` and fill in the web config values.
3. `npm install` then `npm run dev`

## Deploy (Vercel)
Import the GitHub repo, add the four `VITE_` variables, deploy. Then add your Vercel domain under Firebase Authentication > Settings > Authorized domains.

Data is stored per browser in LocalStorage.
