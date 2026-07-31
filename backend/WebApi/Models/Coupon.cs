namespace WebApi.Models
{
    public class Coupon
    {
        public int Id { get; set; }

        public string Code { get; set; } = string.Empty;

        public decimal DiscountPercentage { get; set; }

        public decimal? DiscountAmount { get; set; }

        public DateTime ExpiryDate { get; set; }

        public bool IsActive { get; set; }

        public int UsageLimit { get; set; }

        public int TimesUsed { get; set; }
    }
}
