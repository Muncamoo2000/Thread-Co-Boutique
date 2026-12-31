
using BoutiqueAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace BoutiqueAPI.Data;

public class BoutiqueDbContext : DbContext
{
    public BoutiqueDbContext(DbContextOptions<BoutiqueDbContext> options)
        : base(options)
    {
    }

    public DbSet<Product> Products => Set<Product>();
    public DbSet<Inventory> Inventory => Set<Inventory>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderDetail> OrderDetails => Set<OrderDetail>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Products
        modelBuilder.Entity<Product>(entity =>
        {
            entity.ToTable("Products");
            entity.HasKey(p => p.ProductID);

            entity.Property(p => p.ProductName)
                .HasMaxLength(100)
                .IsRequired();

            entity.Property(p => p.Category)
                .HasMaxLength(50)
                .IsRequired();

            entity.Property(p => p.Price)
                .HasColumnType("decimal(10,2)");

            entity.Property(p => p.ImageURL).HasMaxLength(500);
            entity.Property(p => p.ProductTag).HasMaxLength(50);
        });

        // Inventory
        modelBuilder.Entity<Inventory>(entity =>
        {
            entity.ToTable("Inventory");
            entity.HasKey(i => i.InventoryID);

            entity.Property(i => i.Size)
                .HasMaxLength(10)
                .IsRequired();
        });

        // Orders
        modelBuilder.Entity<Order>(entity =>
        {
            entity.ToTable("Orders");
            entity.HasKey(o => o.OrderID);

            entity.Property(o => o.CustomerName)
                .HasMaxLength(100)
                .IsRequired();

            entity.Property(o => o.CustomerEmail)
                .HasMaxLength(150);

            entity.Property(o => o.OrderStatus)
                .HasMaxLength(30)
                .IsRequired();

            entity.Property(o => o.OrderDate)
                .HasColumnType("datetime2");

            entity.Property(o => o.Subtotal)
                .HasColumnType("decimal(10,2)");

            entity.Property(o => o.Tax)
                .HasColumnType("decimal(10,2)");

            entity.Property(o => o.Total)
                .HasColumnType("decimal(10,2)");
        });

        // Order Details
        modelBuilder.Entity<OrderDetail>(entity =>
        {
            entity.ToTable("OrderDetails");
            entity.HasKey(od => od.OrderDetailID);

            entity.Property(od => od.Size)
                .HasMaxLength(10)
                .IsRequired();

            entity.Property(od => od.UnitPrice)
                .HasColumnType("decimal(10,2)");

            entity.HasOne<Order>()
                .WithMany()
                .HasForeignKey(od => od.OrderID);

            entity.HasOne<Product>()
                .WithMany()
                .HasForeignKey(od => od.ProductID);
        });
    }
}
