
namespace BoutiqueAPI.Models;

public class Order
{
    public int OrderID { get; set; }

    public string CustomerName { get; set; } = string.Empty;

    public string? CustomerEmail { get; set; }

    public DateTime OrderDate { get; set; } = DateTime.Now;

    public string OrderStatus { get; set; } = "Pending";

    public decimal Subtotal { get; set; }

    public decimal Tax { get; set; }

    public decimal Total { get; set; }
}
