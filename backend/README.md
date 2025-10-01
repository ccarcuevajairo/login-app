# Fullstack Application Backend

This is the backend part of the Fullstack Application, built using C# .NET Core. The project follows the principles of Domain-Driven Design (DDD) and adheres to the SOLID principles to ensure maintainability and scalability.

## Project Structure

- **FullstackApp.Api**: Contains the API controllers and the entry point of the application.
  - **Controllers**: Contains the `AuthController` for user authentication.
  - **Program.cs**: The entry point of the application.
  - **Startup.cs**: Configures services and the application's request pipeline.

- **FullstackApp.Domain**: Contains the core business logic and domain entities.
  - **Entities**: Contains the `User` entity representing the user data.
  - **Interfaces**: Contains the `IUserRepository` interface for user data access.
  - **Services**: Contains the `AuthService` for handling authentication logic.

- **FullstackApp.Infrastructure**: Contains the implementation details for data access.
  - **Data**: Contains the `AppDbContext` for database context.
  - **Repositories**: Contains the `UserRepository` implementing the `IUserRepository`.

## Getting Started

1. Clone the repository.
2. Navigate to the `backend` directory.
3. Restore the NuGet packages:
   ```
   dotnet restore
   ```
4. Run the application:
   ```
   dotnet run
   ```

## API Endpoints

- **POST /api/auth/login**: Authenticates a user with username and password.
- **POST /api/auth/signup**: Registers a new user with username, full name, and password.

## Dependencies

- .NET Core 5.0 or later
- Entity Framework Core for data access

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.