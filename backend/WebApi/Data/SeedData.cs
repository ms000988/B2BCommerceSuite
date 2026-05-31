using WebApi.Models;

namespace WebApi.Data;

public static class SeedData
{
    public static void Initialize(AppDbContext db)
    {
        if (!db.Products.Any())
        {
            db.Products.AddRange(
                new Product { Name = "Laptop Pro 15", Description = "High-end laptop", Price = 1500, Stock = 10 },
                new Product { Name = "Wireless Mouse", Description = "Ergonomic mouse", Price = 40, Stock = 50 },
                new Product { Name = "Mechanical Keyboard", Description = "RGB backlit", Price = 120, Stock = 20 },
                new Product { Name = "USB-C Hub", Description = "7-in-1 hub", Price = 60, Stock = 30 }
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

        db.SaveChanges();
    }
    private static void CreatePasswordHash(string password, out byte[] hash, out byte[] salt)
    {
        using var hmac = new System.Security.Cryptography.HMACSHA256();
        salt = hmac.Key;
        hash = hmac.ComputeHash(System.Text.Encoding.UTF8.GetBytes(password));
    }

}

