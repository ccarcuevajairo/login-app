using Microsoft.AspNetCore.Mvc;
using FullstackApp.Domain.Services;
using FullstackApp.Domain.Entities;

namespace FullstackApp.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AuthService _authService;

        public AuthController(AuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] UserLoginDto loginDto)
        {
            try
            {
                var user = await _authService.ValidateUser(loginDto.Username, loginDto.Password);
                if (user == null)
                {
                    return Unauthorized(new { message = "Invalid username or password" });
                }
                return Ok(new { id = user.Id, username = user.Username, fullName = user.FullName });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPost("signup")]
        public async Task<IActionResult> Signup([FromBody] UserSignupDto signupDto)
        {
            try
            {
                var user = await _authService.CreateUser(signupDto.Username, signupDto.FullName, signupDto.Password);
                return CreatedAtAction(nameof(Login), new { username = user.Username }, 
                    new { id = user.Id, username = user.Username, fullName = user.FullName });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }
    }

    public class UserLoginDto
    {
        public string Username { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    public class UserSignupDto
    {
        public string Username { get; set; } = string.Empty;
        public string FullName { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}