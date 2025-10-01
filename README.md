# Fullstack Application

This project is a fullstack application built with a C# .NET Core backend and a ReactJS frontend. It implements SOLID principles, domain-driven design, interfaces, abstraction, and polymorphism.

## Project Structure

The project is organized into two main parts: the backend and the frontend.

### Backend

The backend is developed using C# .NET Core and follows a clean architecture approach. It includes:

- **Controllers**: Handles HTTP requests and responses.
- **Domain**: Contains the core business logic, entities, and interfaces.
- **Infrastructure**: Manages data access and repositories.

Key files include:

- `AuthController.cs`: Manages user authentication.
- `User.cs`: Represents the user entity.
- `IUserRepository.cs`: Defines methods for user data access.
- `AuthService.cs`: Implements user authentication logic.
- `AppDbContext.cs`: Represents the database context.

### Frontend

The frontend is built with ReactJS and utilizes Tanstack Query, Tanstack Router, and Chakra UI for a responsive user interface. It includes:

- **Components**: Reusable UI components for login and signup forms.
- **Routes**: Defines application routes for navigation.
- **API**: Handles API calls related to authentication.

Key files include:

- `LoginForm.tsx`: Contains the login form with username and password fields.
- `SignupForm.tsx`: Contains the signup form with username, full name, and password fields.
- `App.tsx`: Main application component that sets up routing.

## Getting Started

### Prerequisites

- .NET SDK
- Node.js and npm

### Backend Setup

1. Navigate to the `backend` directory.
2. Restore the NuGet packages:
   ```
   dotnet restore
   ```
3. Run the application:
   ```
   dotnet run
   ```

### Frontend Setup

1. Navigate to the `frontend` directory.
2. Install the dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm start
   ```

## Usage

- Access the application in your browser at `http://localhost:3000`.
- Use the login form to authenticate or the signup form to create a new account.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License.