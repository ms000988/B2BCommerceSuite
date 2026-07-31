namespace WebApi.DTOs
{
    public class CreateOrderDto
    {
        public string PaymentMethod { get; set; } = "";

        public List<OrderItemDto> Items { get; set; }
            = new();
    }
}
