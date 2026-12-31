using BoutiqueAPI.Models;
using System.Data;
using BoutiqueAPI.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Connect to SQL Server
builder.Services.AddDbContext<BoutiqueDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("BoutiqueConnection")));

// Allow the storefront to communicate with the API
builder.Services.AddCors(options =>
{
    options.AddPolicy("BoutiquePolicy", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("BoutiquePolicy");

// Get all active products and their available sizes
app.MapGet("/api/products", async (BoutiqueDbContext db) =>
{
    var products = await db.Products
        .Where(p => p.IsActive)
        .Select(p => new
        {
            Id = p.ProductID,
            Name = p.ProductName,
            Category = p.Category,
            Price = p.Price,
            Image = p.ImageURL,
            Tag = p.ProductTag,
            Sizes = db.Inventory
                .Where(i => i.ProductID == p.ProductID
                         && i.QuantityInStock > 0)
                .Select(i => i.Size)
                .ToArray()
        })
        .ToListAsync();

    return Results.Ok(products);
});

// Get one product by ID, including its available sizes
app.MapGet("/api/products/{id:int}", async (int id, BoutiqueDbContext db) =>
{
    var product = await db.Products
        .Where(p => p.ProductID == id && p.IsActive)
        .Select(p => new
        {
            Id = p.ProductID,
            Name = p.ProductName,
            Category = p.Category,
            Price = p.Price,
            Image = p.ImageURL,
            Tag = p.ProductTag,
            Sizes = db.Inventory
                .Where(i => i.ProductID == p.ProductID
                         && i.QuantityInStock > 0)
                .Select(i => i.Size)
                .ToArray()
        })
        .FirstOrDefaultAsync();

    return product is not null
        ? Results.Ok(product)
        : Results.NotFound();
});

// Check inventory for a specific product and size
app.MapGet("/api/inventory/{productId:int}/{size}",
    async (int productId, string size, BoutiqueDbContext db) =>
{
    var inventory = await db.Inventory
        .Where(i => i.ProductID == productId
                 && i.Size == size)
        .Select(i => new
        {
            ProductID = i.ProductID,
            Size = i.Size,
            QuantityInStock = i.QuantityInStock
        })
        .FirstOrDefaultAsync();

    return inventory is not null
        ? Results.Ok(inventory)
        : Results.NotFound(new
        {
            Message = "Product size not found."
        });
});

// Submit a customer order
app.MapPost("/api/orders", async (
    OrderRequest request,
    BoutiqueDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(request.CustomerName))
    {
        return Results.BadRequest(new
        {
            Message = "Customer name is required."
        });
    }

    if (request.Items == null || request.Items.Count == 0)
    {
        return Results.BadRequest(new
        {
            Message = "The shopping bag is empty."
        });
    }

    if (request.Items.Any(i =>
        i.ProductID <= 0 ||
        string.IsNullOrWhiteSpace(i.Size) ||
        i.Quantity <= 0))
    {
        return Results.BadRequest(new
        {
            Message = "One or more order items are invalid."
        });
    }

    await using var transaction =
        await db.Database.BeginTransactionAsync(
            IsolationLevel.Serializable);

    var orderDetails = new List<OrderDetail>();
    var subtotal = 0m;

    // Combine duplicate product and size entries
    var requestedItems = request.Items
        .GroupBy(i => new
        {
            i.ProductID,
            Size = i.Size.Trim().ToUpperInvariant()
        })
        .Select(g => new
        {
            g.Key.ProductID,
            g.Key.Size,
            Quantity = g.Sum(i => i.Quantity)
        })
        .ToList();

    foreach (var item in requestedItems)
    {
        var product = await db.Products
            .FirstOrDefaultAsync(p =>
                p.ProductID == item.ProductID &&
                p.IsActive);

        if (product == null)
        {
            return Results.BadRequest(new
            {
                Message = $"Product {item.ProductID} was not found."
            });
        }

        var inventory = await db.Inventory
            .FirstOrDefaultAsync(i =>
                i.ProductID == item.ProductID &&
                i.Size == item.Size);

        if (inventory == null ||
            inventory.QuantityInStock < item.Quantity)
        {
            return Results.BadRequest(new
            {
                Message = $"Insufficient stock for {product.ProductName}, size {item.Size}."
            });
        }

        // Deduct inventory
        inventory.QuantityInStock -= item.Quantity;

        // Calculate using the database product price
        subtotal += product.Price * item.Quantity;

        orderDetails.Add(new OrderDetail
        {
            ProductID = product.ProductID,
            Size = item.Size,
            Quantity = item.Quantity,
            UnitPrice = product.Price
        });
    }

    // Demo tax rate: 8.25%
    var tax = Math.Round(
        subtotal * 0.0825m,
        2,
        MidpointRounding.AwayFromZero);

    var order = new Order
    {
        CustomerName = request.CustomerName.Trim(),
        CustomerEmail = request.CustomerEmail,
        OrderDate = DateTime.Now,
        OrderStatus = "Pending",
        Subtotal = subtotal,
        Tax = tax,
        Total = subtotal + tax
    };

    db.Orders.Add(order);

    // Save the order first to generate its ID
    await db.SaveChangesAsync();

    // Attach order ID to each detail
    foreach (var detail in orderDetails)
    {
        detail.OrderID = order.OrderID;
    }

    db.OrderDetails.AddRange(orderDetails);

    await db.SaveChangesAsync();

    await transaction.CommitAsync();

    return Results.Ok(new
    {
        Message = "Order successfully placed!",
        OrderID = order.OrderID,
        CustomerName = order.CustomerName,
        Subtotal = order.Subtotal,
        Tax = order.Tax,
        Total = order.Total,
        OrderStatus = order.OrderStatus,
        Items = orderDetails
    });
});

app.Run();
