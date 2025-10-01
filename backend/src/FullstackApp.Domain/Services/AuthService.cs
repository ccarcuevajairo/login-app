using System;
using System.Threading.Tasks;
using FullstackApp.Domain.Entities;
using FullstackApp.Domain.Interfaces;

namespace FullstackApp.Domain.Services
{
    public class AuthService
    {
        private readonly IUserRepository _userRepository;

        public AuthService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public async Task<User> CreateUser(string username, string fullName, string password)
        {
            var existingUser = await _userRepository.GetUserByUsernameAsync(username);
            if (existingUser != null)
            {
                throw new InvalidOperationException("Username already exists.");
            }

            var user = new User
            {
                Username = username,
                FullName = fullName,
                Password = password // In production, hash this password
            };

            return await _userRepository.CreateUserAsync(user);
        }

        public async Task<User?> ValidateUser(string username, string password)
        {
            var user = await _userRepository.GetUserByUsernameAsync(username);
            if (user == null || user.Password != password) // In production, compare hashed passwords
            {
                return null;
            }

            return user;
        }
    }
}