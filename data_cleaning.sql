-- 1. Find rows where MRP or selling price is zero (invalid data)
SELECT * FROM zepto
WHERE mrp = 0 OR discounted_selling_price = 0;

-- 2. Delete rows where MRP is zero
DELETE FROM zepto WHERE mrp = 0;

-- 3. Convert prices from paise to rupees (divide by 100)
-- Raw scraped data stores prices in paise; 1 rupee = 100 paise
UPDATE zepto
SET mrp = mrp / 100.0,
    discounted_selling_price = discounted_selling_price / 100.0;

-- 4. Verify the update
SELECT name, mrp, discounted_selling_price FROM zepto LIMIT 10;
