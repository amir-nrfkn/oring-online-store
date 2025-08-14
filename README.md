# Industrial O-Ring Store (React)

A clean, responsive storefront for selling industrial O-rings. Browse a CSV-backed catalog, filter by every spec, add quantities per row, and manage a simple cart with line totals and a subtotal. Defaults kick in if your CSV doesn’t yet include pricing or inventory.

# Features

- CSV-powered catalog (upload your own file in the UI)
- Filter by Dash #, CS/ID/OD (inch & mm), Material, and Color
- Unit Price and Qty Available shown in the catalog
- Per-row quantity + “Add” to cart
- Cart page with line totals and a subtotal; header shows total items
- Data persists in localStorage
- Fast, minimal UI with Tailwind CSS

# How it works

- CSV is parsed client-side; column headers become fields you can filter on.
- If your CSV has Price and Qty Available, those are used.
- If not present, the app defaults to $1.00 per unit and 1000 available.
- Sample data is bundled so you can try filters and cart immediately.

# CSV Format

## Required columns today (case-sensitive):

Dash Number,C.S. Inch,I.D. Inch,O.D. Inch,C.S. MM,I.D. MM,O.D. MM,Material,Color

## Optional (recommended):

Price,Qty Available


## Example:

Dash Number,C.S. Inch,I.D. Inch,O.D. Inch,C.S. MM,I.D. MM,O.D. MM,Material,Color,Price,Qty Available
14,0.07,0.38,0.52,1.78,9.65,13.21,NBR,Black,0.95,1200
14,0.07,0.38,0.52,1.78,9.65,13.21,Viton,Orange,1.25,500

# Getting Started

1. Clone and install

npm install

2. Run

- Vite: npm run dev
- CRA: npm start

3. Open the app and (optionally) click Upload CSV to load your catalog.

# Roadmap

- Checkout flow (payment + shipping)
- Order history and tracking
- Variants for multiple materials/colors per dash number
- CSV export of cart / order

___________________________________________

Built with React + Tailwind. Contributions and issues welcome!