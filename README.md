# Job & Placement Management System

A full-stack job and placement management platform connecting students with recruiters. Built with Spring Boot, React, MySQL, and Docker.

## Features

### Student Features
- User registration and authentication
- Profile management with education and skills
- Resume upload and management
- Job browsing with search and filters
- Job applications with cover letters
- Application tracking and status monitoring
- Saved/bookmarked jobs

### Recruiter Features
- Company profile management
- Job posting creation and management
- Applicant review and status updates
- Hiring statistics and analytics
- Shortlist, reject, and hire candidates

### Admin Features
- Platform-wide dashboard with statistics
- User management (enable/disable/delete)
- Company management and verification
- Job moderation
- Platform analytics

## Tech Stack

### Backend
- **Java 21** with **Spring Boot 4.1**
- **Spring Security** with JWT authentication
- **Spring Data JPA** with Hibernate
- **MySQL 8.0** database
- **Flyway** for database migrations
- **Redis** for caching
- **MapStruct** for DTO mapping
- **Maven** for dependency management
- **Swagger/OpenAPI** for API documentation

### Frontend
- **React 18** with React Router v6
- **Axios** for API communication
- **React Hook Form** for form handling
- **React Hot Toast** for notifications
- **CSS3** with modern styling

### Infrastructure
- **Docker** and **Docker Compose**
- **Nginx** for frontend serving and API proxying

## Quick Start

### Prerequisites
- Docker and Docker Compose
- Java 21 (for local development)
- Node.js 20+ (for local development)
- MySQL 8.0+ (for local development)

### Using Docker (Recommended)

1. Clone the repository
```bash
git clone <repository-url>
cd job-placement-management-system
```

2. Copy environment file
```bash
cp .env.example .env
```

3. Set `DB_PASSWORD`, `DB_ROOT_PASSWORD`, and `JWT_SECRET` in `.env`. Use a unique JWT secret of at least 32 bytes.

4. Start all services
```bash
docker-compose up -d
```

5. Access the application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui.html

### Local Development

#### Backend
Set `DB_USERNAME`, `DB_PASSWORD`, and `JWT_SECRET` in the environment or in the ignored `backend/.env.local` file. Use Java properties syntax (`NAME=value`, without shell-style quotes) for the local file. Use your existing MySQL credentials and a JWT secret of at least 32 bytes.

```bash
cd backend

# Run with Maven
mvn spring-boot:run

# Or run tests
mvn test
```

The local backend listens on port 9090. The React development server on port 3000 proxies API requests to it.

For a standalone backend process on Windows, run these commands from the repository root in PowerShell:

```powershell
mvn -f backend/pom.xml clean package
java -jar backend/target/job-placement-system-1.0.0.jar
```

Use one backend launch at a time. The VS Code **Run backend** task checks port 9090 before invoking Maven. Stop a foreground launch with Ctrl+C before switching launch methods.

#### Frontend
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

## API Documentation

### Authentication Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register/student` | Register as student |
| POST | `/api/auth/register/recruiter` | Register as recruiter |
| POST | `/api/auth/login` | User login |

### Student Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/student/profile` | Get current profile |
| PUT | `/api/student/profile` | Update profile |
| POST | `/api/student/education` | Add education |
| PUT | `/api/student/education/{id}` | Update education |
| DELETE | `/api/student/education/{id}` | Delete education |
| POST | `/api/student/skills` | Add skill |
| DELETE | `/api/student/skills/{id}` | Delete skill |
| POST | `/api/student/resume` | Upload resume |
| GET | `/api/student/jobs` | Browse jobs (with filters) |
| GET | `/api/student/jobs/saved` | Get saved jobs |
| POST | `/api/student/jobs/{id}/save` | Save job |
| DELETE | `/api/student/jobs/{id}/save` | Unsave job |
| POST | `/api/student/jobs/{id}/apply` | Apply for job |
| GET | `/api/student/applications` | Get my applications |
| PUT | `/api/student/applications/{id}/withdraw` | Withdraw application |

### Recruiter Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/recruiter/profile` | Get recruiter profile |
| GET | `/api/recruiter/company` | Get company profile |
| PUT | `/api/recruiter/company` | Update company |
| POST | `/api/recruiter/jobs` | Create job |
| GET | `/api/recruiter/jobs` | Get my jobs |
| PUT | `/api/recruiter/jobs/{id}` | Update job |
| DELETE | `/api/recruiter/jobs/{id}` | Delete job |
| GET | `/api/recruiter/jobs/{id}/applications` | Get job applications |
| PUT | `/api/recruiter/applications/{id}/status` | Update application status |
| GET | `/api/recruiter/stats` | Get recruiter stats |

### Admin Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | Get all users |
| GET | `/api/admin/users/{id}` | Get user by ID |
| DELETE | `/api/admin/users/{id}` | Delete user |
| PUT | `/api/admin/users/{id}/toggle-status` | Toggle user status |
| GET | `/api/admin/companies` | Get all companies |
| DELETE | `/api/admin/companies/{id}` | Delete company |
| PUT | `/api/admin/companies/{id}/toggle-verification` | Toggle verification |
| GET | `/api/admin/jobs` | Get all jobs |
| DELETE | `/api/admin/jobs/{id}` | Delete job |
| GET | `/api/admin/stats` | Get platform stats |

### Public Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/public/jobs` | Browse jobs (with filters) |
| GET | `/api/public/jobs/{id}` | Get job details |

## Database Schema

### Core Entities
- **User** - Authentication and roles (STUDENT, RECRUITER, ADMIN)
- **StudentProfile** - Extended student information
- **RecruiterProfile** - Extended recruiter information
- **Company** - Company details
- **Job** - Job postings
- **Application** - Job applications
- **Bookmark** - Saved jobs
- **Education** - Student education history
- **Skill** - Skills catalog
- **StudentSkill** - Student skills with proficiency

## Security

- JWT-based stateless authentication
- BCrypt password hashing (strength 12)
- Role-based access control (RBAC)
- Input validation with Bean Validation
- Global exception handling
- CORS configuration

## Project Structure

```
job-placement-management-system/
├── backend/
│   ├── src/main/java/com/jobplacement/
│   │   ├── config/          # Configuration classes
│   │   ├── controller/      # REST controllers
│   │   ├── dto/             # Data Transfer Objects
│   │   ├── entity/          # JPA entities
│   │   ├── exception/       # Exception handling
│   │   ├── mapper/          # MapStruct mappers
│   │   ├── repository/      # JPA repositories
│   │   ├── security/        # Security configuration
│   │   ├── service/         # Service interfaces
│   │   └── service/impl/    # Service implementations
│   ├── src/main/resources/
│   │   ├── db/migration/    # Flyway migrations
│   │   └── application.yml  # Configuration
│   ├── Dockerfile
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── context/         # React contexts
│   │   ├── hooks/           # Custom hooks
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── styles/          # CSS styles
│   │   ├── App.js
│   │   └── index.js
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
├── .env.example
└── README.md
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| DB_HOST | Database host | localhost |
| DB_PORT | Database port | 3306 |
| DB_USERNAME | Database username | root |
| DB_PASSWORD | Database password | Required where used |
| REDIS_HOST | Redis host | localhost |
| REDIS_PORT | Redis port | 6379 |
| JWT_SECRET | JWT signing secret | Required where used |
| JWT_EXPIRATION_MS | Token expiration | 86400000 |
| REACT_APP_API_URL | Optional frontend build-time API base URL | /api |

## Testing

### Backend
```bash
cd backend
mvn test
```

### Frontend
```bash
cd frontend
npm test
```

## Deployment

### Production Considerations
1. Use strong JWT secrets
2. Enable HTTPS
3. Configure proper CORS origins
4. Use managed databases (RDS, Cloud SQL)
5. Set up monitoring and logging
6. Configure backup strategies
7. Use secrets management

### Docker Production
```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and feature requests, please create an issue in the repository.