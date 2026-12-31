-- THREAD & CO. Boutique
-- Sales Revenue by Product

USE THREAD_CO_BOUTIQUE;
GO

SELECT
    p.ProductID,
    p.ProductName,
    SUM(od.Quantity) AS UnitsSold,
    SUM(od.Quantity * od.UnitPrice) AS TotalRevenue
FROM dbo.Products AS p
INNER JOIN dbo.OrderDetails AS od
    ON p.ProductID = od.ProductID
GROUP BY
    p.ProductID,
    p.ProductName
ORDER BY TotalRevenue DESC;
GO