
namespace BoutiqueAPI.Models;

public class Inventory
{
    public int InventoryID { get; set; }
    public int ProductID { get; set; }
    public string Size { get; set; } = string.Empty;
    public int QuantityInStock { get; set; }
}
