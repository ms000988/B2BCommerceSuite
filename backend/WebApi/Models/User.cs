namespace WebApi.Models;

public class User
{
    public int Id { get; set; }

    public string Username { get; set; } = "";
    public string Email { get; set; } = "";
    public string Address { get; set; } = "";
    public string FirstName { get; set; } = "";
    public string LastName { get; set; } = "";
    public string? AvatarUrl { get; set; }

    public byte[] PasswordHash { get; set; } = Array.Empty<byte>();
    public byte[] PasswordSalt { get; set; } = Array.Empty<byte>();
    public string Role { get; set; } = "User"; // Default role
}
