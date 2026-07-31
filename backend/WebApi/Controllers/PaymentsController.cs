using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PayPalCheckoutSdk.Orders;
using Stripe;
using Stripe.Checkout;
using WebApi.Clients;
using WebApi.Data;
using WebApi.DTOs;

namespace WebApi.Controllers
{
    [ApiController]
    [Route("api/payments")]
    public class PaymentsController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly IConfiguration _configuration;


        public PaymentsController(AppDbContext db, IConfiguration configuration)
        {
            _db = db;
            _configuration = configuration;
        }
        [HttpPost("create-stripe-session")]
        public IActionResult CreateStripeSession([FromBody] List<CardItemDto> items)
        {
            var lineItems = items.Select(i => new SessionLineItemOptions
            {
                PriceData = new SessionLineItemPriceDataOptions
                {
                    Currency = "usd",
                    UnitAmount = (long)(i.Price * 100),
                    ProductData = new SessionLineItemPriceDataProductDataOptions
                    {
                        Name = i.Name
                    }
                },
                Quantity = i.Quantity
            }).ToList();

            var options = new SessionCreateOptions
            {
                PaymentMethodTypes = new List<string> { "card" },
                LineItems = lineItems,
                Mode = "payment",
                SuccessUrl = "http://localhost:3000/success",
                CancelUrl = "http://localhost:3000/checkout"
            };

            var service = new SessionService();
            var session = service.Create(options);

            return Ok(new { url = session.Url });
        }
        [HttpPost("create-session/{orderId}")]
        public async Task<IActionResult> CreateSession(
    int orderId)
        {
            var order = await _db.Orders
                .Include(o => o.Items)
                .ThenInclude(i => i.Product)
                .FirstAsync(o => o.Id == orderId);

            var options = new SessionCreateOptions
            {
                Mode = "payment",

                SuccessUrl =
                    "http://localhost:3000/order-success",

                CancelUrl =
                    "http://localhost:3000/checkout",

                LineItems = order.Items.Select(i =>
                    new SessionLineItemOptions
                    {
                        Quantity = i.Quantity,

                        PriceData =
                            new SessionLineItemPriceDataOptions
                            {
                                Currency = "usd",

                                UnitAmount =
                                    (long)(i.UnitPrice * 100),

                                ProductData =
                                    new SessionLineItemPriceDataProductDataOptions
                                    {
                                        Name =
                                            i.Product.Name
                                    }
                            }
                    }).ToList()
            };

            var service = new SessionService();

            var session =
                await service.CreateAsync(options);

            return Ok(session.Url);
        }
        [HttpPost("create-paypal-order")]
        public async Task<IActionResult> CreatePayPalOrder()
        {
            var client = PayPalClient.Client();

            var request = new OrdersCreateRequest();
            request.Prefer("return=representation");

            request.RequestBody(new OrderRequest
            {
                CheckoutPaymentIntent = "CAPTURE",
                PurchaseUnits = new List<PurchaseUnitRequest>
        {
            new PurchaseUnitRequest
            {
                AmountWithBreakdown = new AmountWithBreakdown
                {
                    CurrencyCode = "USD",
                    Value = "100.00"
                }
            }
        }
            });

            var response = await client.Execute(request);
            var result = response.Result<Order>();

            return Ok(new { orderId = result.Id });
        }
        [HttpPost("webhook")]
        public async Task<IActionResult> Webhook()
        {
            var json =
                await new StreamReader(
                    Request.Body
                ).ReadToEndAsync();

            var stripeEvent =
                EventUtility.ConstructEvent(
                    json,
                    Request.Headers["Stripe-Signature"],
                    _configuration["Stripe:WebhookSecret"]
                );

            if (
                stripeEvent.Type ==
                "checkout.session.completed"
            )
            {
                var session =
                    stripeEvent.Data.Object
                    as Session;

                var orderId =
                    int.Parse(
                        session.Metadata["OrderId"]
                    );

                var order =
                    await _db.Orders.FindAsync(orderId);

                order.PaymentStatus = "Paid";

                order.Status = "Processing";

                await _db.SaveChangesAsync();
            }

            return Ok();
        }
    }
}
