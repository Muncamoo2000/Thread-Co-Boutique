-- THREAD & CO. Boutique
-- Sample Order Details

USE THREAD_CO_BOUTIQUE;
GO

DECLARE @OrderID INT;

SELECT @OrderID = OrderID
FROM dbo.Orders
WHERE CustomerEmail = 'jane@example.com';

INSERT INTO dbo.OrderDetails
    (OrderID, ProductID, Size, Quantity, UnitPrice)
VALUES
    (@OrderID, 1, 'M', 1, 38.00),
    (@OrderID, 5, '8', 1, 64.00);
GO