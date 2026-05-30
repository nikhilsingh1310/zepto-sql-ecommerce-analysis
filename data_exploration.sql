-- 1. Count total rows imported
SELECT COUNT(*) FROM zepto;

-- 2. Preview first 10 rows
SELECT * FROM zepto LIMIT 10;

-- 3. Check for NULL values in any column
SELECT * FROM zepto
WHERE name IS NULL
   OR category IS NULL
   OR mrp IS NULL
   OR discount_percent IS NULL
   OR discounted_selling_price IS NULL
   OR weight_in_grams IS NULL
   OR available_quantity IS NULL
   OR out_of_stock IS NULL
   OR quantity IS NULL;

-- 4. List all distinct product categories alphabetically
SELECT DISTINCT category FROM zepto ORDER BY category;

-- 5. Count products in stock vs out of stock
SELECT out_of_stock, COUNT(sku_id) AS product_count
FROM zepto
GROUP BY out_of_stock;

-- 6. Product names appearing more than once (multiple SKUs for same product)
SELECT name, COUNT(sku_id) AS number_of_skus
FROM zepto
GROUP BY name
HAVING COUNT(sku_id) > 1
ORDER BY number_of_skus DESC;
