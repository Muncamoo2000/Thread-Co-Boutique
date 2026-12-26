# THREAD & CO. Boutique
### Full-Stack Retail Shopping & Point-of-Sale Management System

**A Full-Stack Software Development Portfolio Project**

---

## Project Overview

THREAD & CO. Boutique is a full-stack retail shopping and point-of-sale (POS) demonstration application designed for a fictional small clothing boutique.

The application demonstrates how modern web technologies can work together to support everyday retail business operations, including product browsing, inventory management, shopping cart functionality, sales processing, receipt generation, and business reporting.

The project combines a responsive, card-based eCommerce storefront with backend application development, relational database management, and API integration.

The storefront features a curated collection of clothing products, including shirts, blouses, jeans, and trousers. Customers can browse products, select clothing sizes, add products to a shopping bag, review their purchases, and complete a simulated checkout that generates a printable receipt.

Behind the storefront, the application is designed around a structured database and a RESTful API to demonstrate the relationship between the customer-facing interface and business application logic.

**Project Objective:** Demonstrate practical full-stack development skills through the design and implementation of a small-business retail application.

---

## Technology Stack

The project incorporates multiple programming languages, frameworks, and development tools.

| Technology | Application |
|---|---|
| C# | Backend business logic and application development |
| .NET / ASP.NET Core | REST API and backend services |
| PHP | Server-side scripting and product catalog integration |
| MySQL | Relational database management |
| SQL | Database design, queries, reporting, and data manipulation |
| HTML5 | Storefront structure |
| CSS3 | Responsive styling and user interface design |
| JavaScript | Shopping cart and interactive functionality |
| Entity Framework Core | Object-relational mapping and database access |
| REST API | Communication between application components |
| Git | Source control and version management |
| GitHub | Repository hosting and project documentation |
| Docker | Planned containerization and deployment |

---

## Application Features

### 1. Customer-Facing Storefront

The storefront provides a single-page shopping experience with a modern fashion-retail aesthetic.

Features include:

- Responsive, card-based product catalog.
- Product photographs and descriptions.
- Product pricing.
- Clothing categories.
- Product filtering.
- Clothing size selection.
- Promotional banner.
- Navigation to product categories.
- Mobile-friendly layout.

The initial product catalog focuses on six fictional clothing products.

### 2. Product Catalog

The application includes a small demonstration inventory.

| Product | Category |
|---|---|
| Classic White Button-Up | Shirts |
| Everyday Striped Blouse | Shirts |
| Casual Knit Top | Shirts |
| Black Tailored Trousers | Pants |
| High-Waisted Jeans | Pants |
| Wide-Leg Dress Pants | Pants |

Each product is designed to support attributes such as:

- Product ID
- SKU
- Product name
- Category
- Price
- Available inventory
- Clothing sizes
- Product image

### 3. Shopping Cart

Customers can interact with a shopping bag without leaving the storefront.

Shopping cart functionality includes:

- Adding products to the cart.
- Selecting product sizes.
- Increasing or decreasing quantities.
- Removing products.
- Calculating item subtotals.
- Calculating order totals.
- Applying sales tax.
- Displaying the current shopping bag quantity.

### 4. Checkout and Receipt Generation

The checkout process simulates a retail transaction.

The application calculates:

- Individual product totals.
- Order subtotal.
- Sales tax.
- Final purchase total.

Upon checkout, the application generates a receipt containing:

- Boutique name.
- Transaction identification number.
- Transaction date and time.
- Purchased products.
- Product quantities.
- Selected clothing sizes.
- Individual product totals.
- Subtotal.
- Tax.
- Final transaction amount.

Receipts can be printed through the browser's print functionality.

**Note:** Checkout is simulated. The application does not collect customer payment information or process actual financial transactions.

### 5. Inventory Management

The backend database and API are designed to support retail inventory operations.

Planned inventory capabilities include:

- Product creation and maintenance.
- SKU tracking.
- Inventory quantity tracking.
- Product category management.
- Automatic inventory deductions following completed orders.
- Stock availability validation.
- Low-inventory reporting.

### 6. Database Management

MySQL serves as the relational database platform.

The database architecture includes the following primary entities:

**Products**
- Product identification.
- SKU.
- Product name.
- Category.
- Price.
- Available quantity.

**Orders**
- Order identification.
- Transaction date.
- Subtotal.
- Tax.
- Final total.

**Order Items**
- Order identification.
- Product identification.
- Quantity purchased.
- Unit price at the time of purchase.

The database uses primary keys, foreign keys, unique constraints, and appropriate decimal data types to support data integrity.

### 7. Backend API Development

The ASP.NET Core application provides RESTful endpoints for communication with the database.

Initial API functionality includes:

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/products` | Retrieve product catalog |
| POST | `/api/orders` | Create a retail order |

The order endpoint validates submitted products and quantities, checks inventory availability, calculates transaction totals, and updates inventory.

### 8. PHP Integration

PHP is incorporated as an additional server-side technology.

The PHP product catalog endpoint uses PDO to connect to MySQL and retrieve product information.

This demonstrates:

- PHP server-side development.
- Database connectivity.
- Prepared application/database boundaries.
- JSON response generation.
- Exception handling.
- Integration with a relational database.

---

## Application Architecture

The application follows a layered architecture that separates the customer-facing interface, application logic, and data storage.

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
        +--------+--------+
        |                 |
        v                 v
   C# BUSINESS        ENTITY FRAMEWORK
      LOGIC                 CORE
        |                 |
        +--------+--------+
                 |
                 v
             MySQL
            DATABASE
                 ^
                 |
          PHP / PDO
       PRODUCT CATALOG
```

This architecture provides a foundation for expanding the application without tightly coupling the user interface to database operations.

---

## Repository Structure

```text
THREAD-CO-BOUTIQUE/
│
├── index.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── app.js
│
├── Backend/
│   └── BoutiqueAPI/
│       ├── BoutiqueAPI.csproj
│       ├── Program.cs
│       │
│       ├── Models/
│       │   ├── Product.cs
│       │   ├── Order.cs
│       │   └── OrderItem.cs
│       │
│       ├── Data/
│       │   └── BoutiqueDb.cs
│       │
│       └── Services/
│
├── PHP/
│   └── products.php
│
├── SQL/
│   ├── schema.sql
│   ├── sample_data.sql
│   └── reports.sql
│
├── Tests/
│
├── Documentation/
│
├── README.md
│
└── .gitignore
```

---

## Database Design

The relational database is designed around the relationship between products, orders, and order details.

### Entity Relationships

```text
PRODUCTS
   |
   | 1
   |
   | Many
ORDER_ITEMS
   |
   | Many
   |
   | 1
ORDERS
```

One order can contain multiple order items. Each order item references one product.

This structure allows the application to maintain transaction history independently of current product pricing.

### SQL Development

SQL scripts are used to:

- Create the database.
- Define relational tables.
- Establish primary and foreign keys.
- Insert demonstration data.
- Retrieve product information.
- Calculate sales totals.
- Generate sales reports.
- Analyze product performance.
- Monitor inventory levels.

---

## Development and Testing

Testing is an important part of the development process.

The project is intended to incorporate automated and manual testing.

### Functional Testing

- Verify product catalog rendering.
- Test category filtering.
- Verify size selection.
- Test shopping cart operations.
- Validate quantity calculations.
- Verify tax calculations.
- Test receipt generation.
- Verify API responses.
- Test database connectivity.

### Backend Testing

Planned automated testing includes:

- C# unit testing with xUnit.
- API endpoint validation.
- Order calculation testing.
- Inventory validation.
- Invalid product and quantity handling.
- PHP endpoint testing.

### Data Integrity

The application is designed to validate order information before saving transactions.

Inventory must be checked before order completion, and transaction-related database changes should be handled consistently.

---

## Installation and Setup

### Prerequisites

The following development tools are recommended:

- Visual Studio 2022 or Visual Studio Code.
- .NET 8 SDK.
- MySQL Server.
- MySQL Workbench.
- PHP 8 or later.
- Composer.
- Git.
- Modern web browser.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/THREAD-CO-BOUTIQUE.git
```

Navigate into the project:

```bash
cd THREAD-CO-BOUTIQUE
```

### 2. Launch the Storefront

Open `index.html` in a web browser.

The storefront's initial demonstration functionality runs independently using its sample product catalog.

### 3. Configure MySQL

Create the database using the SQL scripts located in the SQL directory.

Configure your local database credentials in the backend application settings.

Do not commit actual passwords or production credentials to GitHub.

### 4. Run the .NET API

Navigate to the backend project:

```bash
cd Backend/BoutiqueAPI
```

Restore dependencies:

```bash
dotnet restore
```

Launch the application:

```bash
dotnet run
```

The API can then be tested using its Swagger interface when running in development mode.

### 5. Configure PHP

Configure the database environment variables:

```text
DB_HOST
DB_NAME
DB_USER
DB_PASS
```

Run the PHP application through a PHP-enabled web server.

---

## Security Considerations

The project incorporates several foundational software security practices.

- Database credentials should be stored outside source control.
- API input should be validated.
- Database access should use parameterized operations.
- Error responses should avoid exposing sensitive implementation details.
- Customer payment information is not collected.
- Production deployments should use HTTPS.
- Authentication and role-based authorization are planned enhancements.

---

## Future Enhancements

The application provides a foundation for additional retail business functionality.

Potential improvements include:

**Customer Management**
- Customer profiles.
- Purchase history.
- Loyalty programs.
- Customer-specific discounts.

**Inventory Management**
- Supplier management.
- Purchase orders.
- Inventory adjustments.
- Stock alerts.
- Product size and color variants.

**Point-of-Sale Operations**
- Return and exchange processing.
- Employee sales tracking.
- Transaction history.
- Discount codes.

**Business Intelligence**
- Daily sales summaries.
- Monthly revenue reports.
- Best-selling products.
- Inventory valuation.
- Category performance.
- SQL-based business reporting.

**Deployment**
- Docker containerization.
- Cloud hosting.
- Automated testing pipelines.
- Continuous integration and deployment.

---

## Professional Development Objectives

This project demonstrates practical application of software development concepts within a business-oriented environment.

Development objectives include:

1. Designing and implementing a relational database.
2. Developing backend functionality using C# and ASP.NET Core.
3. Creating RESTful API endpoints.
4. Integrating PHP with MySQL.
5. Developing a responsive web interface.
6. Implementing client-side application logic.
7. Applying CRUD operations.
8. Validating and processing business transactions.
9. Managing application data through SQL.
10. Maintaining source code using Git and GitHub.

The project also demonstrates the ability to translate business requirements into functional software components.

---

## Project Status

**Development Status:** In Progress

This is a fictional retail business created for software development portfolio and educational purposes.

Product pricing, inventory, and transactions are demonstration data. No actual payments are processed.

---

## Author

**Software Development Portfolio Project**

Developed as a demonstration of full-stack application development, database design, API integration, and business software engineering.

**Technologies:** C# · .NET · PHP · MySQL · SQL · JavaScript · HTML5 · CSS3 · Git

**Repository:** THREAD & CO. Boutique

---

*THREAD & CO. Boutique is a demonstration application and is not affiliated with any existing retail business.*
