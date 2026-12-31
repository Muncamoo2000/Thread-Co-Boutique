-- THREAD & CO. Boutique
-- Sample Product Data
-- Purpose: Populate the Products table with initial
-- boutique inventory catalog records.

USE THREAD_CO_BOUTIQUE;
GO

USE THREAD_CO_BOUTIQUE;
GO

INSERT INTO Products
    (ProductName, Category, Price, ImageURL, ProductTag)
VALUES
('Classic White Button-Up', 'shirts', 38.00,
 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=85',
 'Bestseller'),

('Everyday Striped Blouse', 'shirts', 42.00,
 'https://images.unsplash.com/photo-1564257577-8a9b4f2f2f2f?auto=format&fit=crop&w=800&q=85',
 'New Arrival'),

('Casual Knit Top', 'shirts', 34.00,
 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=85',
 'Everyday Essential'),

('Black Tailored Trousers', 'pants', 56.00,
 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=85',
 'Bestseller'),

('High-Waisted Jeans', 'pants', 64.00,
 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=85',
 'Customer Favorite'),

('Wide-Leg Dress Pants', 'pants', 59.00,
 'https://images.unsplash.com/photo-1506629905607-d9c297d4c5c5?auto=format&fit=crop&w=800&q=85',
 'New Arrival');
GO