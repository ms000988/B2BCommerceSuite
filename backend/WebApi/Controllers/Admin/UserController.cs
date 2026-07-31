using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WebApi.Data;
using WebApi.DTOs;
using WebApi.Helpers;
using WebApi.Models;

namespace WebApi.Controllers.Admin
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly AuthHelper _authHelper;

        public UsersController(AppDbContext db, AuthHelper authHelper)
        {
            _db = db;
            _authHelper = authHelper;
        }

        [HttpGet]
        public IActionResult GetUsers()
        {
            var users = _db.Users
                .Select(u => new {
                    u.Id,
                    u.Username,
                    u.Role,
                    u.FirstName,
                    u.LastName
                })
                .ToList();

            return Ok(users);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteUser(int id)
        {
            var user = _db.Users.Find(id);
            if (user == null) return NotFound();

            _db.Users.Remove(user);
            _db.SaveChanges();

            return Ok();
        }

        [HttpPut("{id}/role")]
        public IActionResult ChangeRole(int id, [FromBody] ChangeRoleDto body)
        {
            var user = _db.Users.Find(id);
            if (user == null) return NotFound();

            user.Role = body.Role;
            _db.SaveChanges();

            return Ok();
        }
        [Authorize]
        [HttpGet("me")]
        public IActionResult GetProfile()
        {
            var userId = int.Parse(User.FindFirst("UserId")!.Value);

            var user = _db.Users.FirstOrDefault(u => u.Id == userId);

            if (user == null)
                return NotFound();

            return Ok(new
            {
                user.Id,
                user.Username,
                user.Email,
                user.Role,
                user.Address,
                user.FirstName,
                user.LastName
            });
        }

        // PUT /api/account/update-profile
        [Authorize]
        [HttpPut("update-profile")]
        public IActionResult UpdateProfile([FromBody] UpdateProfileDto updated)
        {
            var userId = int.Parse(User.FindFirst("UserId")!.Value);

            var user = _db.Users.FirstOrDefault(u => u.Id == userId);

            if (user == null)
                return NotFound();

            user.FirstName = updated.FirstName;
            user.LastName = updated.LastName;
            user.Address = updated.Address;

            _db.SaveChanges();

            return Ok(new { message = "Profile updated successfully" });
        }

        // PUT /api/account/change-password
        [Authorize]
        [HttpPut("change-password")]
        public IActionResult ChangePassword([FromBody] ChangePasswordDto body)
        {
            var userId = int.Parse(User.FindFirst("UserId")!.Value);

            var user = _db.Users.FirstOrDefault(u => u.Id == userId);

            if (user == null)
                return NotFound();

            string currentPassword = body.CurrentPassword;
            string newPassword = body.NewPassword;

            // Verify current password
            _authHelper.CreatePasswordHash(currentPassword, out var hash, out var salt);

            if (!_authHelper.VerifyPassword(currentPassword, user.PasswordHash, user.PasswordSalt))
                return BadRequest(new { message = "Current password is incorrect" });

            // Set new password
            _authHelper.CreatePasswordHash(newPassword, out var newHash, out var newSalt);

            user.PasswordHash = newHash;
            user.PasswordSalt = newSalt;

            _db.SaveChanges();

            return Ok(new { message = "Password changed successfully" });
        }
    }

}
