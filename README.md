# Rad 5 Backend Development Journey 🚀

A collection of projects, exercises, and practical assignments completed during my backend development training at **Rad 5 Tech Hub**.

This repository documents my progression from JavaScript fundamentals to building RESTful APIs using Node.js, Express.js, TypeScript, MongoDB, authentication, authorization, and data validation.

The goal of this repository is to demonstrate my continuous learning, practical experience, and development as a backend developer.

---

## 📚 Table of Contents

- [About the Repository](#about-the-repository)
- [Technologies Used](#technologies-used)
- [Weekly Learning Journey](#weekly-learning-journey)
  - [Week 2 – JavaScript and User Management](#week-2--javascript-and-user-management)
  - [Week 3 – Learning Progress](#week-3--learning-progress)
  - [Week 4 – JavaScript Practice](#week-4--javascript-practice)
  - [Week 5 – JavaScript Projects](#week-5--javascript-projects)
  - [Week 6 – JavaScript and TypeScript](#week-6--javascript-and-typescript)
  - [Week 7 – TypeScript Development](#week-7--typescript-development)
  - [Week 8 – Backend Development and Notes API](#week-8--backend-development-and-notes-api)
  - [Week 9 – Student Management API](#week-9--student-management-api)
- [Major Projects](#major-projects)
- [Project Architecture](#project-architecture)
- [Installation and Setup](#installation-and-setup)
- [API Testing](#api-testing)
- [Key Concepts Learned](#key-concepts-learned)
- [Future Improvements](#future-improvements)
- [Acknowledgements](#acknowledgements)
- [Author](#author)

---

## About the Repository

This repository contains my weekly backend development projects and exercises from Week 2 to Week 9 of my training at Rad 5 Tech Hub.

Throughout the training, I have worked with JavaScript, TypeScript, Node.js, Express.js, REST API development, authentication, authorization, database management, and API testing.

Each week represents a step in my development, with increasing attention to writing structured, reusable, and maintainable backend code.

---

## Technologies Used

The following technologies and tools have been used across the projects in this repository:

| Technology | Purpose |
|---|---|
| JavaScript | Programming fundamentals and backend logic |
| TypeScript | Static typing and structured application development |
| Node.js | JavaScript runtime for backend development |
| Express.js | Building RESTful APIs and handling HTTP requests |
| MongoDB | NoSQL database management |
| Mongoose | MongoDB object modeling |
| Zod | Request validation and schema definition |
| JWT | Authentication and token-based authorization |
| bcryptjs | Password hashing and verification |
| JSON | Data storage and data exchange |
| Postman | API testing |
| Git | Version control |
| GitHub | Source code hosting |
| ESLint | Code quality and linting |
| Prettier | Code formatting |

---

# Weekly Learning Journey

## Week 2 – JavaScript and User Management

**Focus:** JavaScript fundamentals and working with user data.

This week introduced practical JavaScript development and working with structured data.

The repository contains a user management project with JavaScript source files and JSON data storage.

### Project: User Management

The project includes:

- JavaScript application logic.
- User-related operations.
- JSON-based user data.
- Working with files and structured data.

**Key Learning Areas:**
- JavaScript fundamentals.
- Variables and functions.
- Objects and arrays.
- Working with JSON.
- Organizing application logic.

---

## Week 3 – Learning Progress

Week 3 forms part of the training timeline. A separate project folder is not currently included in this repository.

---

## Week 4 – JavaScript Practice

**Focus:** Strengthening JavaScript fundamentals through practical exercises.

This section contains JavaScript practice files and exercises.

**Key Learning Areas:**
- JavaScript syntax.
- Functions.
- Variables and data handling.
- Writing and executing JavaScript programs.
- Problem-solving through practical exercises.

---

## Week 5 – JavaScript Projects

**Focus:** Applying JavaScript concepts through practical projects.

This week contains JavaScript project files demonstrating continued practice with programming logic and application development.

**Key Learning Areas:**
- JavaScript programming.
- Application logic.
- Functions and reusable code.
- Practical problem-solving.

---

## Week 6 – JavaScript and TypeScript

**Focus:** Moving from JavaScript into TypeScript.

This week introduced TypeScript alongside continued JavaScript practice.

### Key Learning Areas

- Understanding TypeScript.
- Type annotations.
- Variables and data types.
- Functions and return types.
- Working with JavaScript and TypeScript files.
- Understanding the benefits of static typing.

This stage provided the foundation for building more structured backend applications.

---

## Week 7 – TypeScript Development

**Focus:** TypeScript configuration and development tools.

This week involved working with TypeScript in a structured project environment.

### Technologies

- TypeScript
- Node.js
- ESLint
- Prettier

### Key Learning Areas

- TypeScript project configuration.
- Working with `tsconfig.json`.
- Understanding compilation.
- Type checking.
- Code formatting.
- Code quality and linting.

The project includes TypeScript source code and configuration files for development.

---

## Week 8 – Backend Development and Notes API

**Focus:** Building REST APIs using Node.js, Express.js and TypeScript.

Week 8 marked a major step into practical backend development.

Two projects are included:

1. MyFirstServer
2. Notes API

### Project 1: MyFirstServer

A basic server application built using Express.js and TypeScript.

**Technologies:**
- Node.js
- Express.js
- TypeScript

This project introduced server creation and the foundation of handling HTTP requests.

### Project 2: Notes API

A REST API built with Node.js, Express and TypeScript. It allows users to create, retrieve, update and delete notes, while also providing user registration, login and JWT-based authentication.

#### Technologies Used

- Node.js
- Express.js
- TypeScript
- Zod
- bcryptjs
- JSON Web Token (JWT)
- Postman

#### Features

- User registration
- User login
- Password hashing with bcrypt
- JWT generation and authentication
- Protected user profile route
- Notes CRUD operations (Create, Read, Update and Delete)
- Request validation using Zod
- Custom validation middleware
- Structured validation error responses
- JSON file storage for notes and user data
- Role-based authorization

#### How It Works

Users can register with a username, email and password. Before their details are saved, the password is hashed using bcrypt.

When a user logs in with the correct credentials, the API generates a JWT token. This token is used to access protected routes through the Authorization header.

The Notes API handles note-related requests, while the Users API handles registration, login and authentication.

Zod is used to validate incoming request data before it reaches the controllers. Separate validation schemas define the required fields and validation rules for notes, user registration and login.

Validation middleware uses Zod's `safeParse()` method to check incoming data. If validation fails, the API returns a 400 Bad Request response containing details about the invalid fields.

#### API Routes

**Users API**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a new user |
| POST | `/users/login` | Log in and receive a JWT |
| GET | `/users/profile` | Access the protected user profile |

**Notes API**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/notes` | Retrieve all notes |
| GET | `/notes/:id` | Retrieve a single note |
| POST | `/notes` | Create a new note |
| PUT | `/notes/:id` | Update an existing note |
| DELETE | `/notes/:id` | Delete a note |

#### Authentication

Protected routes require a valid JWT in the request's Authorization header:

```text
Authorization: Bearer your_token
```

#### Validation with Zod

Zod validation is applied to:

- `POST /notes`
- `PUT /notes/:id`
- `POST /users/register`
- `POST /users/login`

The validation schemas check required fields, data types, email format, password length and empty values.

Invalid requests return a `400 Bad Request` response with a description of the validation errors.

#### Testing

The API endpoints were tested using Postman.

Tests covered:

- User registration and login.
- Password hashing and verification.
- JWT generation and authentication.
- Access to protected routes.
- Creating, retrieving, updating and deleting notes.
- Valid and invalid request bodies.
- Missing required fields.
- Invalid email addresses.
- Password length validation.

#### What I Learned

Building this project helped me understand how REST APIs handle requests and responses, how passwords are securely hashed, how JWT authentication works, and how to organise an Express application using TypeScript.

I also learned how to use Zod for schema-based validation, create reusable validation middleware, handle invalid request data and ensure that data is validated before reaching the controllers.

---

## Week 9 – Student Management API

**Focus:** Building a database-connected REST API with authentication and role-based authorization.

Week 9 introduced MongoDB and Mongoose for persistent database management.

### Project: Student Management API

A RESTful API built with Node.js, Express.js, TypeScript and MongoDB for managing student records and user authentication.

### Technologies Used

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- Zod
- bcryptjs
- JSON Web Token (JWT)
- Postman

### Features

**Student Management**
- Register/create student records.
- Retrieve all students.
- Retrieve an individual student by ID.
- Update existing student records.
- Delete student records.

**Authentication**
- User registration.
- User login.
- Password hashing with bcrypt.
- JWT generation.
- Protected API routes.

**Authorization**
- Role-based access control.
- Admin, teacher and student roles.
- Different permissions depending on user roles.
- Restricted access to sensitive operations.

**Validation and Error Handling**
- Request validation using Zod.
- Separate validation schemas.
- Custom validation middleware.
- Error-handling middleware.
- MongoDB document validation.

### User Roles and Permissions

The application supports three user roles:

| Role | Permissions |
|---|---|
| Admin | Create, retrieve, update and delete student records. |
| Teacher | Create, retrieve and update student records. |
| Student | Cannot access the protected student-management operations. |

### API Routes

The Student Management API includes the following operations:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Authenticate a user |
| POST | `/students` | Register a student |
| GET | `/students` | Retrieve all students |
| GET | `/students/:id` | Retrieve a student by ID |
| PATCH | `/students/:id` | Update student information |
| DELETE | `/students/:id` | Delete a student |

*Note: The authentication and student route prefixes depend on how the routers are mounted in the application.*

### Database Management

MongoDB is used to store application data, while Mongoose provides the object modeling layer.

The application uses Mongoose schemas to define document structures and validation rules.

Database operations include:

- Creating documents.
- Finding documents.
- Updating documents.
- Deleting documents.
- Validating stored data.
- Connecting the application to MongoDB.

### Authentication Flow

1. A user registers with their details.
2. The password is hashed using bcrypt.
3. User information is stored in MongoDB.
4. The user logs in with their credentials.
5. The API verifies the password.
6. A JWT is generated after successful authentication.
7. The token is used to access protected endpoints.

### Role-Based Authorization

Authentication verifies who the user is, while authorization determines what the user is permitted to do.

The application uses middleware to verify user roles before allowing access to restricted routes.

For example:
- Admins can delete student records.
- Teachers can create, retrieve and update student records.
- Unauthorized users receive a `403 Forbidden` response.

### What I Learned

Building the Student Management API improved my understanding of database-connected backend development.

I gained practical experience with MongoDB, Mongoose models, database connections, CRUD operations, authentication, authorization and request validation.

I also developed a better understanding of how middleware, controllers, routes and schemas work together in a structured Express application.

---

# Major Projects

The two major backend applications developed during this training are:

| Project | Description | Main Technologies |
|---|---|---|
| Notes API | Notes management with user authentication and role-based authorization. | Node.js, Express, TypeScript, JWT, Zod |
| Student Management API | Student record management with MongoDB, authentication and role-based permissions. | Node.js, Express, TypeScript, MongoDB, Mongoose, JWT, Zod |

---

# Project Architecture

The Week 8 Notes API and Week 9 Student Management API follow a modular backend architecture.

The main components include:

| Component | Responsibility |
|---|---|
| `server.ts` | Starts the backend server. |
| `app.ts` | Configures the Express application and middleware. |
| `routes/` | Defines API endpoints. |
| `controllers/` | Handles incoming requests and responses. |
| `services/` | Contains application logic and operations. |
| `models/` | Defines database models. |
| `schemas/` | Defines data validation rules. |
| `middleware/` | Handles authentication, authorization, validation and errors. |
| `config/` | Stores application and database configuration. |

This structure helps separate responsibilities and makes applications easier to maintain and extend.

---

# Installation and Setup

## Prerequisites

Before running the projects, ensure you have installed:

- Node.js
- npm
- Git
- Postman

MongoDB is also required to run the Week 9 Student Management API.

## Clone the Repository

```bash
git clone https://github.com/thesimeons001/Rad-5-projects.git
```

Navigate into the repository:

```bash
cd Rad-5-projects
```

## Running the Notes API

Navigate to the project:

```bash
cd "Week 8/NotesApi"
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=3000
JWT_SECRET=your_secret_key
```

Start the application:

```bash
npm run dev
```

## Running the Student Management API

Navigate to the project:

```bash
cd "Week 9/StudentManagementApi"
```

Install dependencies:

```bash
npm install
```

Create a `.env` file containing the required environment variables:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Build the TypeScript application:

```bash
npm run build
```

Start the application:

```bash
npm start
```

For development:

```bash
npm run dev
```

**Important:** Never commit `.env` files, database credentials or private JWT secrets to GitHub.

---

# API Testing

Postman was used to test the backend APIs.

Testing included:

- Sending GET, POST, PATCH, PUT and DELETE requests.
- Testing user registration and login.
- Verifying JWT authentication.
- Testing protected routes.
- Checking role-based permissions.
- Testing CRUD operations.
- Sending valid and invalid request bodies.
- Testing validation errors.
- Checking database operations and responses.

---

# Key Concepts Learned

Throughout Weeks 2–9, I developed practical knowledge in the following areas:

### Programming
- JavaScript fundamentals.
- TypeScript.
- Variables, functions and objects.
- Type annotations.
- Asynchronous JavaScript.

### Backend Development
- Node.js.
- Express.js.
- REST API architecture.
- HTTP methods and status codes.
- Request and response handling.
- Routes and controllers.
- Middleware.
- Error handling.

### Database Management
- JSON file storage.
- MongoDB.
- Mongoose.
- Schemas and models.
- CRUD operations.
- Database connections.

### Security
- Password hashing.
- Authentication.
- JWT.
- Authorization.
- Role-based access control.
- Protected routes.

### Data Validation
- Zod.
- Schema validation.
- Custom validation middleware.
- Request validation.
- Error responses.

### Development Tools
- Git and GitHub.
- Postman.
- ESLint.
- Prettier.
- TypeScript compiler.

---

# Future Improvements

Some areas I intend to explore and improve as I continue developing my backend engineering skills include:

- Automated testing with Jest or Vitest.
- API documentation with Swagger/OpenAPI.
- Advanced database relationships.
- Pagination, filtering and searching.
- Refresh token implementation.
- Improved security practices.
- Deployment and production environments.
- More advanced backend architecture.

---

# Acknowledgements

Special thanks to **Rad 5 Tech Hub** for providing the training environment and practical learning opportunities throughout this journey.

I also appreciate my tutor, **Carita Ndibe**, for her guidance, instruction and support during the backend development training.

---

# Author

**Chukwuma Simeon Ugochukwu**

Backend Developer in Training | Node.js | Express.js | TypeScript | MongoDB

GitHub: [@thesimeons001](https://github.com/thesimeons001)

---

*This repository represents my continuous learning journey in backend development. Every project, exercise and challenge has contributed to my growth as a developer.*