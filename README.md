# TeamFlow - Task Management System

A simple full-stack task management application for users to create, assign, and track tasks.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS
- **Backend**: Spring Boot, Spring Security (JWT), Spring Data JPA
- **Database**: MySQL 8
- **DevOps**: Docker, Docker Compose, GitHub Actions

## Features
- User Authentication (Login / Register) using JWT
- Role-based Access (Admin vs User)
- Task Creation, Updating, Deleting
- Task Assignment to Users
- Dashboard with Filtering (Status, Assignee)
- Admin User Management

## Setup & Running Environment

### Prerequisites
- Docker and Docker Compose installed

### Running with Docker Compose
1. Clone the repository.
2. Build the backend JAR file (required before Docker build):
   ```bash
   cd backend
   ./mvnw clean package -DskipTests
   # Or using installed maven: mvn clean package -DskipTests
   ```
3. Run docker-compose from the root directory:
   ```bash
   cd ..
   docker-compose up --build
   ```
4. Access the application:
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:8080/api/...`

### Test Users
Since self-registration is enabled, you can register a new user from the frontend interface. 
To create an admin: Register a user with any details. Then in your mysql database run:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'your@email.com';
```

## Known Limitations
- "Admin" role can be set by updating DB manually after registration (for simplicity in this student project, the registration form defaults to USER).
- Basic error handling

## Database E-R Diagram Concept
- `User` (1) --- (N) `Task` (Created By)
- `User` (1) --- (N) `Task` (Assigned To)
