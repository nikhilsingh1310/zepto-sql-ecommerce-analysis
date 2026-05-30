# Zepto SQL E-commerce Analysis Project

A complete data analysis and visualization project for Zepto e-commerce platform using PostgreSQL and React.

## 📁 Project Structure

```
Zepto/
├── zepto_v2.csv                    # Main dataset (3,732 products)
├── zepto_v1.xlsx                   # Backup copy
├── Zepto_video_transcript.txt       # Reference transcript
│
├── SQL Analysis Files/
│   ├── schema.sql                  # Table creation & data import
│   ├── data_exploration.sql        # 6 exploratory queries
│   ├── data_cleaning.sql           # Data validation & cleaning
│   └── business_insights.sql       # 8 business intelligence queries
│
├── zepto-dashboard/                # React web dashboard
│   ├── src/
│   │   ├── App.js                  # Main dashboard component
│   │   ├── components/             # Reusable UI components
│   │   ├── data/mockData.js        # Dashboard data
│   │   └── index.css               # TailwindCSS styles
│   ├── public/index.html
│   ├── package.json
│   └── README.md
│
├── README.md                        # SQL project documentation
└── PROJECT_OVERVIEW.md              # This file
```

## 🎯 Project Goals

1. **Data Import**: Load 3,732 Zepto products into PostgreSQL
2. **Data Cleaning**: Fix encoding issues, convert prices (paise → rupees)
3. **Data Exploration**: Understand dataset structure and quality
4. **Business Analysis**: Extract 8 key business insights
5. **Visualization**: Create interactive web dashboard

## 🗄️ Database Setup

### Prerequisites
- PostgreSQL 15+
- Node.js 18+ (for dashboard)

### Quick Start

1. **Create Database**
   ```bash
   createdb zepto_sql_project
   ```

2. **Import Data**
   ```bash
   psql zepto_sql_project -f schema.sql
   ```

3. **Explore Data**
   ```bash
   psql zepto_sql_project -f data_exploration.sql
   ```

4. **Clean Data**
   ```bash
   psql zepto_sql_project -f data_cleaning.sql
   ```

5. **Extract Insights**
   ```bash
   psql zepto_sql_project -f business_insights.sql
   ```

## 📊 SQL Queries Overview

### data_exploration.sql
- Total row count
- First 10 rows preview
- NULL value detection
- Distinct categories
- Stock status distribution
- Products with multiple SKUs

### data_cleaning.sql
- Identify invalid prices (zero values)
- Delete invalid rows
- Convert prices from paise to rupees (÷100)
- Verify updates

### business_insights.sql

**Q1**: Top 10 products with highest discounts
- Dukes Waffy products lead with 51% discount

**Q2**: High-priced items (MRP > ₹300) out of stock
- Patanjali Cow's Ghee (₹565) - missed revenue opportunity

**Q3**: Total revenue per category
- Cooking Essentials & Munchies: ₹337k each

**Q4**: Expensive products with minimal discounts (MRP > ₹500, discount < 10%)
- Premium products with strong sales

**Q5**: Top 5 categories by average discount
- Fruits & Vegetables: 15.46% (highest)
- Meats, Fish & Eggs: 11.03%

**Q6**: Price per gram analysis (products ≥ 100g)
- Onion: ₹0.02/gram (best value)

**Q7**: Weight category classification
- Low (< 1kg): 3,392 products (91%)
- Medium (1-5kg): 293 products (8%)
- Bulk (> 5kg): 46 products (1%)

**Q8**: Total inventory weight by category
- Munchies & Cooking Essentials: 1.4M grams each

## 🎨 Dashboard Features

### Tech Stack
- **Frontend**: React 18
- **Charts**: Recharts
- **Styling**: TailwindCSS
- **Icons**: Lucide React

### Dashboard Tabs

**Overview**
- 4 key metric cards (products, stock, revenue)
- Category distribution pie chart
- Stock status visualization

**Revenue**
- Revenue by category bar chart
- Top 10 revenue products
- Financial insights

**Discounts**
- Average discount by category
- Top 10 most discounted products
- Pricing strategy analysis

**Inventory**
- Weight distribution pie chart
- Inventory weight by category
- Logistics planning data

## 🚀 Running the Dashboard

```bash
cd zepto-dashboard
npm install
npm start
```

Dashboard opens at: `http://localhost:3000`

## 📈 Key Findings

### Data Quality
- **Total Products**: 3,731 (after cleaning)
- **In Stock**: 3,278 (87.9%)
- **Out of Stock**: 453 (12.1%)
- **Categories**: 14 distinct categories

### Revenue Insights
- **Total Estimated Revenue**: ₹2.28M
- **Top Category**: Cooking Essentials (₹337k)
- **Lowest Category**: Fruits & Vegetables (₹10.8k)

### Discount Strategy
- **Highest Avg Discount**: Fruits & Vegetables (15.46%)
- **Lowest Avg Discount**: Biscuits (3.80%)
- **Best Deals**: Waffer products (51% discount)

### Inventory Insights
- **Majority Low Weight**: 91% of products < 1kg
- **Heaviest Categories**: Packaged Food, Ice Cream (490k grams)
- **Best Value**: Onion at ₹0.02/gram

## 🔗 Connecting Dashboard to Database

To use real data instead of mock data:

1. **Create Backend API** (Node.js/Express)
   ```javascript
   const express = require('express');
   const { Pool } = require('pg');
   
   const pool = new Pool({
     connectionString: 'postgresql://user:password@localhost/zepto_sql_project'
   });
   
   app.get('/api/dashboard-data', async (req, res) => {
     const result = await pool.query('SELECT * FROM zepto');
     res.json(result.rows);
   });
   ```

2. **Update Dashboard** (src/App.js)
   ```javascript
   useEffect(() => {
     axios.get('http://localhost:5000/api/dashboard-data')
       .then(res => setData(res.data))
       .catch(err => console.error(err));
   }, []);
   ```

## 📦 Deployment

### Deploy Dashboard to Netlify
```bash
cd zepto-dashboard
npm run build
# Drag build folder to Netlify
```

### Deploy Database
- **Option 1**: Heroku PostgreSQL
- **Option 2**: AWS RDS
- **Option 3**: Railway.app
- **Option 4**: Supabase

## 📝 Dataset Information

**Source**: Zepto e-commerce product listings
**Format**: CSV (UTF-8 encoded)
**Rows**: 3,732 products
**Columns**: 9 (category, name, mrp, discount_percent, available_quantity, discounted_selling_price, weight_in_grams, out_of_stock, quantity)

## 🛠️ Technologies Used

- **Database**: PostgreSQL 15
- **Backend**: Node.js (optional)
- **Frontend**: React 18
- **Visualization**: Recharts
- **Styling**: TailwindCSS
- **Version Control**: Git/GitHub

## 📄 License

MIT

## 👤 Author

Nikhil Singh

---

**Last Updated**: May 30, 2026
