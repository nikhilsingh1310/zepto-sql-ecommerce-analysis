# Zepto SQL Data Analysis Project

## Overview
A portfolio-grade SQL data analysis project using a real e-commerce product dataset scraped from Zepto's website. Covers data import, cleaning, exploration, and business insight extraction using PostgreSQL.

## Dataset
- File: zepto_v2.csv
- Rows: ~3,732 (each row = one unique SKU)
- Columns: category, name, mrp, discount_percent, available_quantity, discounted_selling_price, weight_in_grams, out_of_stock, quantity
- Source: Kaggle (Zepto product listings)

## Tools Used
- PostgreSQL
- pgAdmin 4

## How to Run
1. Open pgAdmin and create a database called zepto_sql_project
2. Run schema.sql to create the table and import zepto_v2.csv
3. Run data_exploration.sql to understand the data
4. Run data_cleaning.sql to fix invalid prices and convert paise to rupees
5. Run business_insights.sql to extract all 8 business insights

## Business Questions Answered
1. Which 10 products offer the highest discounts?
2. Which high-priced products are currently out of stock?
3. What is the estimated total revenue per product category?
4. Which expensive products have very low discounts?
5. Which 5 categories give the highest average discounts?
6. Which products offer the best value per gram?
7. How are products distributed across Low, Medium, and Bulk weight categories?
8. Which categories contribute the most to total inventory weight?

## Key Findings

### Data Summary
- **Total Products**: 3,731 SKUs (after cleaning)
- **Highest Discounts**: Dukes Waffy products lead with 51% discount
- **Top Revenue Categories**: Cooking Essentials and Munchies (~₹337k each)
- **Highest Avg Discounts**: Fruits & Vegetables (15.46%), followed by Meats/Fish/Eggs (11.03%)

### Business Insights
1. **Best Deals**: Waffer products offer the steepest discounts (51%), targeting price-sensitive customers
2. **Revenue Leaders**: Cooking Essentials and Munchies are the top revenue generators
3. **Discount Strategy**: Fruits & Vegetables use aggressive discounting (15.46% avg) vs premium categories
4. **Stock Status**: Most products are in stock; out-of-stock items represent missed revenue opportunities
5. **Value Products**: Products with lower price-per-gram ratios offer better value for bulk buyers
