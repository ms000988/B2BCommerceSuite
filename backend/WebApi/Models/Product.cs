namespace WebApi.Models;

public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Description { get; set; } = "";
    public decimal Price { get; set; }
    public int Stock { get; set; }

    public string? ImageUrl { get; set; }

    // NEW (NEXT LEVEL)
    public string? ImagesJson { get; set; } // ["url1","url2"]

    public string? ColorsJson { get; set; } // ["red","blue"]
    public string? SizesJson { get; set; }  // ["S","M","L"]
    public int CategoryId { get; set; }

}