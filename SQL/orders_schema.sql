-- THREAD & CO. Boutique
-- Orders Table Creation

USE THREAD_CO_BOUTIQUE;
GO

CREATE TABLE dbo.Orders
(
    OrderID INT IDENTITY(1,1) PRIMARY KEY,
    CustomerName NVARCHAR(100) NOT NULL,
    CustomerEmail NVARCHAR(150),
    OrderDate DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    OrderStatus NVARCHAR(30) NOT NULL DEFAULT 'Pending',
    Subtotal DECIMAL(10,2) NOT NULL,
    Tax DECIMAL(10,2) NOT NULL,
    Total DECIMAL(10,2) NOT NULL,

    CONSTRAINT CK_Orders_Amounts
        CHECK (Subtotal >= 0 AND Tax >= 0 AND Total >= 0)
);
GO