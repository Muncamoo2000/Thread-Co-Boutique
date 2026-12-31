-- THREAD & CO. Boutique
-- Inventory Table Creation

USE THREAD_CO_BOUTIQUE;
GO

CREATE TABLE dbo.Inventory
(
    InventoryID INT IDENTITY(1,1) PRIMARY KEY,
    ProductID INT NOT NULL,
    Size NVARCHAR(10) NOT NULL,
    QuantityInStock INT NOT NULL DEFAULT 0,

    CONSTRAINT FK_Inventory_Products
        FOREIGN KEY (ProductID)
        REFERENCES dbo.Products(ProductID),

    CONSTRAINT UQ_Product_Size
        UNIQUE (ProductID, Size),

    CONSTRAINT CK_Inventory_Quantity
        CHECK (QuantityInStock >= 0)
);
GO