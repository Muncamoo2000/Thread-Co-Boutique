
namespace BoutiqueAPI.Models;

public class OrderRequest
{
    public string CustomerName { get; set; } = string.Empty;

    public string? CustomerEmail { get; set; }

    public List<OrderItemRequest> Items { get; set; } = new();
}

public class OrderItemRequest
{
    public int ProductID { get; set; }

    public string Size { get; set; } = string.Empty;

    public int Quantity { get; set; }
}
