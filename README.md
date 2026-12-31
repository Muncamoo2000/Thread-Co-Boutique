# THREAD & CO. Boutique

### Full-Stack Retail Shopping Application

A software development portfolio project demonstrating frontend development, backend programming, REST API integration, relational database design, and SQL reporting.

---

## Project Overview

THREAD & CO. Boutique is a full-stack retail shopping demonstration application created for a fictional women's clothing boutique.

The project brings together a customer-facing storefront, an ASP.NET Core backend API, and a Microsoft SQL Server database to demonstrate how software components work together to support retail operations.

Customers can browse products, select clothing sizes, manage a shopping bag, and complete a simulated checkout. The backend validates orders, checks available inventory, calculates transaction totals, and saves completed orders to the database.

The project was developed to apply software development concepts to a practical business application.

## Technology Stack

| Technology | Purpose |
|---|---|
| C# | Backend application logic |
| .NET / ASP.NET Core | REST API development |
| Entity Framework Core | Database access and object-relational mapping |
| Microsoft SQL Server | Relational database management |
| SQL | Database design, queries, and reporting |
| HTML5 | Storefront structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Shopping cart and frontend interactions |
| Python | Local frontend development server |
| Git | Source control |
| GitHub | Repository hosting and project documentation |

## Application Features

### 1. Customer Storefront

- Single-page boutique storefront.
- Product cards with photographs, descriptions, and pricing.
- Product category filtering.
- Clothing size selection.
- Promotional banner and navigation.
- Responsive layout.

### 2. Product Catalog

The demonstration catalog includes six fictional clothing products.

| Product | Category |
|---|---|
| Classic White Button-Up | Shirts |
| Everyday Striped Blouse | Shirts |
| Casual Knit Top | Shirts |
| Black Tailored Trousers | Pants |
| High-Waisted Jeans | Pants |
| Wide-Leg Dress Pants | Pants |

Product information is retrieved through the backend API.

### 3. Shopping Bag

Customers can:

- Add products to their shopping bag.
- Select clothing sizes.
- Increase or decrease quantities.
- Remove products.
- View item subtotals.
- See the bag quantity update.
- Review subtotal, sales tax, and order total.

### 4. Checkout and Receipt Generation

The checkout process simulates a retail transaction.

Customers enter their information and submit an order through the application.

The system:

- Validates submitted products and quantities.
- Checks available inventory.
- Calculates the order subtotal.
- Calculates sales tax.
- Calculates the final order total.
- Saves the order and its details to SQL Server.
- Updates inventory quantities.

After a successful order, the application displays a receipt with transaction information and purchase details.

Receipts can also be printed through the browser.

**Note:** This is a simulated checkout. The application does not collect payment information or process actual financial transactions.

### 5. Inventory Management

Inventory is tracked by product and clothing size.

The application includes:

- Product inventory records.
- Size-specific stock quantities.
- Inventory availability validation.
- Automatic inventory deductions after successful orders.
- Low-inventory reporting.

### 6. Database Design

The application uses Microsoft SQL Server with a relational database named `THREAD_CO_BOUTIQUE`.

The database includes four primary tables:

**Products**
- Product ID
- Product name
- Category
- Price
- Image URL
- Product tag
- Active status

**Inventory**
- Inventory ID
- Product ID
- Size
- Quantity in stock

**Orders**
- Order ID
- Customer name
- Customer email
- Order date
- Order status
- Subtotal
- Tax
- Total

**OrderDetails**
- Order detail ID
- Order ID
- Product ID
- Size
- Quantity
- Unit price

Primary keys, foreign keys, and unique constraints help maintain data integrity and relationships between records.

### 7. Backend API Development

The backend is developed using C# and ASP.NET Core.

The API provides endpoints for retrieving product information and processing customer orders.

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/products` | Retrieve the product catalog |
| POST | `/api/orders` | Submit and process an order |

Order processing uses database transactions to help ensure that order records and inventory updates are handled consistently.

### 8. SQL Reporting

SQL queries provide reporting capabilities for retail business operations.

Current reports include:

- Sales by product.
- Revenue by product category.
- Units sold.
- Low inventory levels.

These reports demonstrate the use of SQL joins, aggregate functions, grouping, filtering, and sorting to retrieve meaningful business information.

---

## Application Architecture

The application separates the customer-facing interface, backend business logic, and database operations.

```text
          CUSTOMER
              |
              v
      HTML / CSS / JavaScript
          STOREFRONT
              |
              v
           REST API
         ASP.NET Core
              |
              v
          C# BUSINESS
             LOGIC
              |
              v
      ENTITY FRAMEWORK CORE
              |
              v
       MICROSOFT SQL SERVER
              |
       +------+------+
       |             |
     ORDERS       INVENTORY
       |             |
       +------+------+
              |
         SQL REPORTS
```

This structure demonstrates how a frontend application communicates with backend services and how business transactions interact with a relational database.

## Development and Testing

The application has been tested through hands-on functional testing.

Verified functionality includes:

- Product catalog retrieval from the API.
- Product category filtering.
- Adding products to the shopping bag.
- Updating product quantities.
- Removing products.
- Recalculating order totals.
- Submitting customer orders.
- Generating and printing receipts.
- Saving orders to SQL Server.
- Updating inventory after successful orders.
- Running SQL sales and inventory reports.

## Installation and Setup

### Prerequisites

- .NET 8 SDK
- Microsoft SQL Server
- SQL Server Management Studio (SSMS)
- Python
- Git
- A modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/THREAD-CO-BOUTIQUE.git
```

Navigate to the project folder:

```bash
cd "Thread Co Boutique"
```

### 2. Set Up the Database

Create the `THREAD_CO_BOUTIQUE` database in SQL Server.

Run the database creation and sample data scripts included in the `SQL` directory.

### 3. Configure the Backend

Update the local development connection string in:

`Backend/BoutiqueAPI/appsettings.Development.json`

Use your own SQL Server instance and database settings.

The development settings file is excluded from source control.

### 4. Run the Backend API

Open a terminal and navigate to:

```bash
cd Backend/BoutiqueAPI
```

Run:

```bash
dotnet restore
dotnet run
```

The local API runs at:

`http://localhost:5123`

### 5. Run the Storefront

Open another terminal in the main project directory and run:

```bash
python -m http.server 5500
```

Open the storefront in your browser:

`http://localhost:5500`

Keep both servers running while using the application.

---

## Security and Project Limitations

- Local database connection settings are excluded from source control.
- Order input is validated by the backend.
- Database operations use Entity Framework Core.
- Customer payment information is not collected.
- The application is a development demonstration and is not a production payment system.
- Authentication, employee accounts, and role-based authorization are not currently implemented.

## Future Enhancements

Potential improvements include:

- Customer account management.
- Product administration.
- Supplier and purchase order management.
- Return and exchange processing.
- Advanced inventory alerts.
- Additional business intelligence reports.
- Automated unit and integration testing.
- Cloud deployment and containerization.

---

## Project Status

**Development Status: Functional Portfolio Demonstration**

THREAD & CO. Boutique demonstrates a working connection between a customer-facing storefront, a C# backend API, and a Microsoft SQL Server database.

The project includes product retrieval, shopping cart functionality, simulated checkout, order processing, inventory updates, receipt generation, and SQL reporting.

All products, prices, customers, and transactions are fictional demonstration data.

## Author

**Software Development Portfolio Project**

Developed to demonstrate practical skills in full-stack application development, database design, backend programming, API integration, and business software development.

**Technologies:** C# · .NET · ASP.NET Core · Entity Framework Core · SQL Server · SQL · JavaScript · HTML5 · CSS3 · Git · GitHub

---

*THREAD & CO. Boutique is a fictional business created for software development and educational purposes. It is not affiliated with any existing retail business.*
