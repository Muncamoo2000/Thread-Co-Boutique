namespace BoutiqueAPI.Models;

public class Product
{
    public int ProductID { get; set; }

    public string ProductName { get; set; } = string.Empty;

    public string Category { get; set; } = string.Empty;

    public decimal Price { get; set; }

    public string? ImageURL { get; set; }

    public string? ProductTag { get; set; }

    public bool IsActive { get; set; } = true;
}
