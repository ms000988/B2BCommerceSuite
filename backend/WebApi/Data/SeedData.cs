using Microsoft.EntityFrameworkCore;
using WebApi.Models;

namespace WebApi.Data;

public static class SeedData
{
    public static void Initialize(AppDbContext db)
    {
        if (!db.Products.Any())
        {
            // =========================
            // CATEGORIES
            // =========================
            var categories = new List<Category>
        {
            new() { Name = "Electronics" },
            new() { Name = "Gaming" },
            new() { Name = "Fashion" },
            new() { Name = "Home" }
        };

            db.Categories.AddRange(categories);
            db.Products.AddRange(
                           new()
                           {
                               Name = "Laptop Pro 15",
                               Description = "High-performance laptop for developers and creators.",
                               Price = 1500,
                               Stock = 10,
                               ImageUrl = "https://picsum.photos/600?1",
                               ImagesJson = "[\"https://picsum.photos/600?1\",\"https://picsum.photos/600?2\"]",
                               ColorsJson = "[\"#000000\", \"#1e90ff\"]",
                               SizesJson = "[]",
                               CategoryId = 1
                           },
            new()
            {
                Name = "Gaming Mouse X",
                Description = "Ultra-precision gaming mouse with RGB.",
                Price = 80,
                Stock = 40,
                ImageUrl = "https://picsum.photos/600?3",
                ImagesJson = "[\"https://picsum.photos/600?3\"]",
                ColorsJson = "[\"#000000\", \"#ff0000\"]",
                SizesJson = "[]",
                CategoryId = 2
            },
            new()
            {
                Name = "Mechanical Keyboard Pro",
                Description = "RGB mechanical keyboard for gamers.",
                Price = 120,
                Stock = 25,
                ImageUrl = "https://picsum.photos/600?4",
                ImagesJson = "[\"https://picsum.photos/600?4\"]",
                ColorsJson = "[\"#111111\"]",
                SizesJson = "[]",
                CategoryId = 2
            },
            new()
            {
                Name = "Street Hoodie",
                Description = "Modern oversized hoodie.",
                Price = 60,
                Stock = 50,
                ImageUrl = "https://picsum.photos/600?5",
                ImagesJson = "[\"https://picsum.photos/600?5\"]",
                ColorsJson = "[\"#000000\", \"#ffffff\", \"#888888\"]",
                SizesJson = "[\"S\",\"M\",\"L\",\"XL\"]",
                CategoryId = 3
            },
            new()
            {
                Name = "Running Shoes",
                Description = "Lightweight performance running shoes.",
                Price = 110,
                Stock = 30,
                ImageUrl = "https://picsum.photos/600?6",
                ImagesJson = "[\"https://picsum.photos/600?6\"]",
                ColorsJson = "[\"#ff0000\", \"#000000\"]",
                SizesJson = "[\"40\",\"41\",\"42\",\"43\",\"44\"]",
                CategoryId = 3
            }
            );
        }

        if (!db.Users.Any())
        {
            CreatePasswordHash("Admin123!", out var hash, out var salt);

            db.Users.Add(new User
            {
                Username = "admin",
                Email = "admin@site.com",
                PasswordHash = hash,
                PasswordSalt = salt,
                Role = "Admin"
            });
        }

        if (!db.FlashSales.Any())
        {
            db.FlashSales.Add(new FlashSale
            {
                Title = "Summer Sale",
                StartDate = DateTime.UtcNow,
                EndDate = DateTime.UtcNow.AddDays(7),
                IsActive = true
            });

            db.SaveChanges();
        }

        if (!db.Coupons.Any())
        {
            db.Coupons.AddRange(
        new Coupon
        {
            Code = "WELCOME10",
            DiscountPercentage = 10,
            ExpiryDate = DateTime.UtcNow.AddYears(1),
            IsActive = true,
            UsageLimit = 100,
            TimesUsed = 0
        },
        new Coupon
        {
            Code = "SUMMER25",
            DiscountPercentage = 25,
            ExpiryDate = DateTime.UtcNow.AddMonths(6),
            IsActive = true,
            UsageLimit = 500,
            TimesUsed = 0
        },
        new Coupon
        {
            Code = "SAVE50",
            DiscountAmount = 50,
            ExpiryDate = DateTime.UtcNow.AddMonths(3),
            IsActive = true,
            UsageLimit = 50,
            TimesUsed = 0
        }
    );
        }

        db.SaveChanges();

    }
    private static void CreatePasswordHash(string password, out byte[] hash, out byte[] salt)
    {
        using var hmac = new System.Security.Cryptography.HMACSHA256();
        salt = hmac.Key;
        hash = hmac.ComputeHash(System.Text.Encoding.UTF8.GetBytes(password));
    }

}

