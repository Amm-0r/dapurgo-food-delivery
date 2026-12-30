# DapurGo — Food Delivery Web App

A responsive food delivery web application built with pure **HTML, CSS, and JavaScript** (zero build tools required) — ready to host directly on **GitHub Pages**.

## Included Activities

1. **View Food Menu**
   - Browse dishes with names, descriptions, prices in **Malaysian Ringgit (RM)**, ratings, prep time, and food photos.
   - Filter by category (`All`, `Malaysian Classics`, `Rice & Noodles`, `Burgers & Sides`, `Drinks & Desserts`) and sort by popularity, rating, or price.
2. **Search Food Items**
   - Live search bar to find dishes by name, description, category, or tags (press `/` to focus).
   - Highlights matching text in results, shows popular search chips, and saves recent searches locally.
   - Helpful empty state with a one-click reset when no items match.
3. **Add Food to Cart**
   - Quick-add directly from any menu card (turns into an inline quantity stepper once added).
   - Click any food card to open a **Food Detail Modal** with spice level selection, optional add-ons, special instructions, and quantity selector.
   - Slide-over **Shopping Cart Drawer** with live item count, `localStorage` persistence, free delivery progress bar (`RM 50.00`), promo codes (`DAPUR10` for 10% off or `FREEDEL` for free delivery), payment method picker, and order confirmation screen.

## Project Structure

```text
food-delivery-app/
├── index.html          # Main app layout, search bar, menu grid, modals & cart drawer
├── styles.css          # Responsive styling and design tokens
├── app.js              # Menu data, live search, customization modal & cart logic
├── .nojekyll           # Ensures clean GitHub Pages serving
├── .gitignore
└── README.md
```

Food photography is loaded from open-licensed Wikimedia Commons URLs with an automatic inline SVG fallback if offline. You can also swap any `image` URL in `app.js` for your own local files.

## Run Locally

Open `index.html` directly in your browser, or serve the folder with any static server (e.g. VS Code Live Server or `python -m http.server`).

## Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g. `dapurgo-food-delivery`).
2. Upload all files in this folder to the repository root.
3. Go to **Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. Your app will be live at `https://<your-username>.github.io/<repo-name>/`.
