-- =============================================
-- REPORT 2: Revenue by Product Category
-- =============================================

SELECT
    p.Category,
    SUM(od.Quantity) AS UnitsSold,
    SUM(od.Quantity * od.UnitPrice) AS TotalRevenue
FROM dbo.Products p
INNER JOIN dbo.OrderDetails od
    ON p.ProductID = od.ProductID
GROUP BY
    p.Category
ORDER BY
    TotalRevenue DESC;