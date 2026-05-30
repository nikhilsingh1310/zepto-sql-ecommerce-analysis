-- Q1. Top 10 products with the highest discount percentage (best deals for customers)
SELECT DISTINCT name, mrp, discount_percent
FROM zepto
ORDER BY discount_percent DESC
LIMIT 10;

-- Q2. High-priced items (MRP > 300) currently out of stock (missed revenue opportunity)
SELECT DISTINCT name, mrp
FROM zepto
WHERE out_of_stock = TRUE AND mrp > 300
ORDER BY mrp DESC;

-- Q3. Estimated total revenue per category (discounted price x available quantity)
SELECT category,
       SUM(discounted_selling_price * available_quantity) AS total_revenue
FROM zepto
GROUP BY category
ORDER BY total_revenue DESC;

-- Q4. Expensive products with minimal discounts (MRP > 500 and discount < 10%)
-- These likely sell well without promotions
SELECT DISTINCT name, mrp, discount_percent
FROM zepto
WHERE mrp > 500 AND discount_percent < 10
ORDER BY mrp DESC, discount_percent DESC;

-- Q5. Top 5 categories by average discount percentage (where price cuts are highest)
SELECT category,
       ROUND(AVG(discount_percent), 2) AS average_discount
FROM zepto
GROUP BY category
ORDER BY average_discount DESC
LIMIT 5;

-- Q6. Price per gram for products weighing 100g or more (value-for-money comparison)
SELECT DISTINCT name,
       weight_in_grams,
       discounted_selling_price,
       ROUND(discounted_selling_price / weight_in_grams, 2) AS price_per_gram
FROM zepto
WHERE weight_in_grams >= 100
ORDER BY price_per_gram ASC;

-- Q7. Classify all products into weight categories: Low, Medium, Bulk
SELECT DISTINCT name,
       weight_in_grams,
       CASE
           WHEN weight_in_grams < 1000 THEN 'Low'
           WHEN weight_in_grams < 5000 THEN 'Medium'
           ELSE 'Bulk'
       END AS weight_category
FROM zepto
ORDER BY weight_in_grams;

-- Q8. Total inventory weight by category (useful for warehouse and logistics planning)
SELECT category,
       SUM(weight_in_grams * available_quantity) AS total_weight_grams
FROM zepto
GROUP BY category
ORDER BY total_weight_grams DESC;
