using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApi.Data;
using WebApi.DTOs;
using WebApi.Models;

namespace WebApi.Controllers;

[ApiController]
[Route("api/orders")]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _db;

    public OrdersController(AppDbContext db)
    {
        _db = db;
    }

    // GET: api/orders
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var orders = await _db.Orders
            .Include(o => o.Items)
            .ThenInclude(i => i.Product)
            .ToListAsync();

        return Ok(orders);
    }

    // GET: api/orders/5
    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id)
    {
        var order = await _db.Orders
            .Include(o => o.Items)
            .ThenInclude(i => i.Product)
            .FirstOrDefaultAsync(o => o.Id == id);

        if (order == null) return NotFound();

        return Ok(order);
    }

    // POST: api/orders
    [Authorize]
    [HttpPost]
    public async Task<IActionResult> CreateOrder(
        CreateOrderDto dto)
    {
        var userId = int.Parse(
            User.FindFirst("UserId")!.Value
        );

        decimal total = 0;

        var order = new Order
        {
            UserId = userId,
            Status = "Pending",
            PaymentStatus = "Pending",
            PaymentMethod = dto.PaymentMethod
        };

        foreach (var item in dto.Items)
        {
            var product = await _db.Products
                .FindAsync(item.ProductId);

            if (product == null)
                return BadRequest();

            total += product.Price * item.Quantity;

            order.Items.Add(new OrderItem
            {
                ProductId = product.Id,
                Quantity = item.Quantity,
                UnitPrice = product.Price
            });
        }

        order.TotalAmount = total;

        _db.Orders.Add(order);

        await _db.SaveChangesAsync();

        return Ok(order.Id);
    }
}
