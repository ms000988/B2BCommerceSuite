using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApi.Data;
using WebApi.DTOs;

namespace WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CouponsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public CouponsController(AppDbContext db)
        {
            _db = db;
        }

        [HttpPost("validate")]
        public async Task<IActionResult> Validate(
            ValidateCouponDto dto)
        {
            var coupon = await _db.Coupons
                .FirstOrDefaultAsync(c =>
                    c.Code.ToUpper() == dto.Code.ToUpper());

            if (coupon == null)
                return BadRequest("Invalid coupon");

            if (!coupon.IsActive)
                return BadRequest("Coupon inactive");

            if (coupon.ExpiryDate < DateTime.UtcNow)
                return BadRequest("Coupon expired");

            if (coupon.TimesUsed >= coupon.UsageLimit)
                return BadRequest("Coupon usage limit reached");

            decimal discount = 0;

            if (coupon.DiscountPercentage > 0)
            {
                discount =
                    dto.OrderTotal *
                    coupon.DiscountPercentage / 100m;
            }

            if (coupon.DiscountAmount.HasValue)
            {
                discount = coupon.DiscountAmount.Value;
            }

            return Ok(new
            {
                coupon.Code,
                discount,
                finalTotal = dto.OrderTotal - discount
            });
        }
    }
}
