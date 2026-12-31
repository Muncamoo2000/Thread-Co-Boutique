-- THREAD & CO. Boutique
-- Customer Order Detail Report

USE THREAD_CO_BOUTIQUE;
GO

SELECT
    o.OrderID,
    o.CustomerName,
    o.CustomerEmail,
    o.OrderDate,
    o.OrderStatus,
    p.ProductName,
    od.Size,
    od.Quantity,
    od.UnitPrice,
    (od.Quantity * od.UnitPrice) AS LineTotal,
    o.Subtotal,
    o.Tax,
    o.Total
FROM dbo.Orders AS o
INNER JOIN dbo.OrderDetails AS od
    ON o.OrderID = od.OrderID
INNER JOIN dbo.Products AS p
    ON od.ProductID = p.ProductID
ORDER BY o.OrderDate DESC;

SELECT *
FROM dbo.Orders
WHERE CustomerEmail = 'jane@example.com'
ORDER BY OrderID;
GO