SELECT
    p.ProductName,
    i.Size,
    i.QuantityInStock
FROM dbo.Products p
INNER JOIN dbo.Inventory i
    ON p.ProductID = i.ProductID
ORDER BY p.ProductID, i.Size;