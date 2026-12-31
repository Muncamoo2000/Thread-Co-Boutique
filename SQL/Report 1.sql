SELECT TOP 5
    OrderID,
    CustomerName,
    CustomerEmail,
    OrderDate,
    OrderStatus,
    Subtotal,
    Tax,
    Total
FROM dbo.Orders
ORDER BY OrderID DESC;