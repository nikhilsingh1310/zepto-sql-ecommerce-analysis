-- Drop table if it already exists
DROP TABLE IF EXISTS zepto;

-- Create the zepto table
CREATE TABLE zepto (
    sku_id        SERIAL PRIMARY KEY,
    category      VARCHAR(120),
    name          VARCHAR(255) NOT NULL,
    mrp           NUMERIC,
    discount_percent  NUMERIC,
    available_quantity INTEGER,
    discounted_selling_price NUMERIC,
    weight_in_grams  INTEGER,
    out_of_stock  BOOLEAN,
    quantity      INTEGER
);

-- Import zepto_v2.csv using COPY command
-- Note: Exclude sku_id column during import since it is auto-generated
COPY zepto (category, name, mrp, discount_percent, available_quantity, discounted_selling_price, weight_in_grams, out_of_stock, quantity)
FROM '/Users/nikhilsingh/Documents/Windsurf Projects/Zepto/zepto_v2_utf8.csv'
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8');
