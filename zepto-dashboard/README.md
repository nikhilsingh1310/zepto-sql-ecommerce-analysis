# Zepto Analytics Dashboard

A modern, interactive web dashboard for visualizing Zepto e-commerce SQL data analysis.

## Features

- **Overview Tab**: Key metrics and KPIs
  - Total products, stock status, revenue
  - Category distribution pie chart
  - Stock status visualization

- **Revenue Tab**: Revenue analysis
  - Revenue by category bar chart
  - Top 10 revenue-generating products
  - Detailed financial insights

- **Discounts Tab**: Discount strategy analysis
  - Average discount by category
  - Top 10 most discounted products
  - Price optimization insights

- **Inventory Tab**: Warehouse and logistics
  - Weight distribution analysis
  - Total inventory weight by category
  - Bulk vs individual product analysis

## Tech Stack

- **Frontend**: React 18
- **Charts**: Recharts
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Build**: React Scripts

## Installation

```bash
cd zepto-dashboard
npm install
```

## Running the Dashboard

```bash
npm start
```

The dashboard will open at `http://localhost:3000`

## Building for Production

```bash
npm run build
```

## Data Integration

Currently using mock data. To connect to PostgreSQL:

1. Create a backend API (Node.js/Express)
2. Update `src/data/mockData.js` to fetch from API
3. Use axios to make HTTP requests to your backend

Example:
```javascript
import axios from 'axios';

useEffect(() => {
  axios.get('http://localhost:5000/api/dashboard-data')
    .then(res => setData(res.data))
    .catch(err => console.error(err));
}, []);
```

## Deployment

Deploy to Netlify, Vercel, or GitHub Pages:

```bash
npm run build
# Then deploy the build folder
```

## License

MIT
