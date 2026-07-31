namespace WebApi.DTOs
{
    public class ValidateCouponDto
    {
        public string Code { get; set; } = string.Empty;

        public decimal OrderTotal { get; set; }
    }
}
