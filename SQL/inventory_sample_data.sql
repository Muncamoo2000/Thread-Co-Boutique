-- THREAD & CO. Boutique
-- Initial Inventory Data

USE THREAD_CO_BOUTIQUE;
GO

INSERT INTO dbo.Inventory
    (ProductID, Size, QuantityInStock)
VALUES
-- Classic White Button-Up
(1, 'XS', 10),
(1, 'S', 10),
(1, 'M', 10),
(1, 'L', 10),
(1, 'XL', 10),

-- Everyday Striped Blouse
(2, 'XS', 10),
(2, 'S', 10),
(2, 'M', 10),
(2, 'L', 10),
(2, 'XL', 10),

-- Casual Knit Top
(3, 'XS', 10),
(3, 'S', 10),
(3, 'M', 10),
(3, 'L', 10),
(3, 'XL', 10),

-- Black Tailored Trousers
(4, '2', 10),
(4, '4', 10),
(4, '6', 10),
(4, '8', 10),
(4, '10', 10),
(4, '12', 10),

-- High-Waisted Jeans
(5, '2', 10),
(5, '4', 10),
(5, '6', 10),
(5, '8', 10),
(5, '10', 10),
(5, '12', 10),

-- Wide-Leg Dress Pants
(6, '2', 10),
(6, '4', 10),
(6, '6', 10),
(6, '8', 10),
(6, '10', 10),
(6, '12', 10);
GO