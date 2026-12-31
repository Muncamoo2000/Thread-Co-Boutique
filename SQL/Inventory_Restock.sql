-- =============================================
-- REPORT 3: Low Inventory
-- =============================================

SELECT
    p.ProductName,
    p.Category,
    i.Size,
    i.QuantityInStock
FROM dbo.Products p
INNER JOIN dbo.Inventory i
    ON p.ProductID = i.ProductID
WHERE i.QuantityInStock <= 5
ORDER BY i.QuantityInStock ASC;