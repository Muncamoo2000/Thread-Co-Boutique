SELECT
    p.ProductName,
    i.Size,
    i.QuantityInStock
FROM dbo.Inventory i
INNER JOIN dbo.Products p
    ON i.ProductID = p.ProductID
ORDER BY p.ProductID, i.Size;