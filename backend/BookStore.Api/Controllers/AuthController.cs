// using BookStore.Api.Data;
// using BookStore.Api.Models;
// using Microsoft.AspNetCore.Mvc;
// using BookStore.Api.DTOs;
// using Microsoft.EntityFrameworkCore;
// namespace BookStore.Api.Controllers;

// [ApiController]
// [Route("api/auth")]
// public class AuthController : ControllerBase
// {
//     private readonly ApplicationDbContext _context;

//     public AuthController(ApplicationDbContext context)
//     {
//         _context = context;
//     }

//     // POST: api/auth/register
//     [HttpPost("register")]
// public async Task<IActionResult> Register(RegisterDto dto)
// {
//     if (await _context.Users.AnyAsync(u => u.Email == dto.Email))
//         return BadRequest("User already exists");

//     var user = new User
//     {
//         Email = dto.Email,
//         Password = BCrypt.Net.BCrypt.HashPassword(dto.Password),
//         Role = "User"
//     };

//     _context.Users.Add(user);
//     await _context.SaveChangesAsync();

//     return Ok("Registered successfully");
// }

//     // POST: api/auth/login
//     // [HttpPost("login")]
//     // public IActionResult Login(LoginDto dto)
//     // {
//     //     var user = _context.Users.FirstOrDefault(u =>
//     //         u.Email == login.Email &&
//     //         u.Password == login.Password
//     //     );

//     //     if (user == null)
//     //         return Unauthorized("Invalid credentials");

//     //     return Ok(new
//     //     {
//     //         email = user.Email,
//     //         role = user.Role,
//     //         token = "FAKE_JWT_FOR_NOW"
//     //     });
//     // }

//     [HttpPost("login")]
// public IActionResult Login(LoginDto dto)
// {
//     var user = _context.Users.FirstOrDefault(u => u.Email == dto.Email);

//     if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.Password))
//         return Unauthorized("Invalid credentials");

//     var token = GenerateToken(user);

//     return Ok(new
//     {
//         user.Email,
//         user.Role,
//         token
//     });
// }


//     // DEBUG ONLY (optional)
//     [HttpGet("users")]
//     public IActionResult GetUsers()
//     {
//         return Ok(_context.Users.ToList());
//     }
// }




using BookStore.Api.Data;
using BookStore.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using BookStore.Api.DTOs;

namespace BookStore.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly IConfiguration _config;

    public AuthController(ApplicationDbContext context, IConfiguration config)
    {
        _context = context;
        _config = config;
    }

    // =========================
    // REGISTER
    // =========================
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto dto)
    {
        if (await _context.Users.AnyAsync(u => u.Email == dto.Email))
            return BadRequest("User already exists");

        var user = new User
        {
            Email = dto.Email,
            Password = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            Role = "User"
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return Ok("User registered successfully");
    }

    // =========================
    // LOGIN
    // =========================
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.Email == dto.Email);

        if (user == null)
            return Unauthorized("Invalid credentials");

        if (!BCrypt.Net.BCrypt.Verify(dto.Password, user.Password))
            return Unauthorized("Invalid credentials");

        var token = GenerateToken(user);

        return Ok(new
        {
            user.Email,
            user.Role,
            token
        });
    }

    // =========================
    // JWT TOKEN CREATOR
    // =========================
    private string GenerateToken(User user)
    {
        var claims = new[]
        {
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Role, user.Role)
        };

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(_config["Jwt:Key"]!)
        );

        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: _config["Jwt:Issuer"],
            audience: _config["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(60),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
