namespace WebApi.DTOs
{
    public class CardItemDto
    {
        public string Name { get; set; } = string.Empty;

        public int Quantity { get; set; }
        public decimal Price { get; set; }
    }
}
