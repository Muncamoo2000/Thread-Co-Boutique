-- THREAD & CO. Boutique
-- Sample Order Data

USE THREAD_CO_BOUTIQUE;
GO

INSERT INTO dbo.Orders
    (CustomerName, CustomerEmail, Subtotal, Tax, Total)
VALUES
    ('Jane Smith', 'jane@example.com', 102.00, 8.42, 110.42);
GO