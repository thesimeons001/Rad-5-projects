# Student Management API

A backend REST API built with **Node.js, Express.js, TypeScript, MongoDB, and Mongoose** to manage student records securely.

The project provides the backend foundation for a digital student management system. It supports student record management, user registration and login, password hashing, authentication, role-based access control, and input validation.

It was developed as part of my Week 9 backend development training at Rad 5 Tech Hub.

---

## 1. Project Overview

### What is the Student Management API?

The Student Management API is a backend application designed to handle student information and provide controlled access to student records.

In a traditional school environment, student information may be stored in physical files, spreadsheets, or different systems. This can make it difficult to organize records, retrieve information, update details, and control who can access sensitive information.

This project explores how a backend application can help address some of these challenges.

The API acts as the communication layer between a frontend application and a database.

For example:

1. A school administrator sends a request to register a student.
2. The backend receives the request.
3. It checks whether the submitted information is valid.
4. It processes the request.
5. The student's information is saved in MongoDB.
6. The backend sends a response confirming the result.

The API can later be connected to a website, mobile application, or administrative dashboard.

**Important:** This project currently focuses on the backend foundation and student record management. It is not yet a complete school management platform.

---

## 2. Problems the Project Addresses

The project explores ways technology can improve the management of student information.

Some of the problems it is designed to address include:

### A. Difficulty managing student records

Keeping student information in separate files can make retrieving and updating records difficult.

**Proposed solution:** Store student records in a centralized MongoDB database and provide API endpoints for creating, retrieving, updating, and deleting records.

### B. Unauthorized access to information

Not every person in a school should have permission to perform every operation.

**Proposed solution:** Implement authentication and role-based authorization to control access to protected operations.

### C. Incorrect or incomplete information

When information is submitted without proper checks, invalid records can enter a database.

**Proposed solution:** Use Zod validation to check incoming student information before it reaches the database.

### D. Weak password storage

Storing passwords as ordinary readable text creates unnecessary security risks.

**Proposed solution:** Use bcrypt to hash passwords before saving them.

### E. Difficulty accessing records

Searching through physical documents or disconnected files can slow down administrative work.

**Proposed solution:** Provide API endpoints that allow authorized users to retrieve student records.

---

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Runs the backend application. |
| Express.js | Handles HTTP requests, routes, middleware, and responses. |
| TypeScript | Adds types to JavaScript and helps identify programming errors. |
| MongoDB | Stores student and user information. |
| MongoDB Atlas | Hosts the MongoDB database in the cloud. |
| Mongoose | Connects the application to MongoDB and defines data models. |
| Zod | Validates incoming information before processing. |
| bcrypt | Hashes passwords before they are stored. |
| JSON Web Token (JWT) | Provides token-based authentication. |
| dotenv | Loads private environment configuration. |
| Nodemon | Restarts the application during development when watched files change. |
| Postman | Tests API endpoints and their responses. |
| Git and GitHub | Track and manage project changes. |

---

## 4. Project Architecture

The application is organized into separate folders so that each part has a specific responsibility.

### App.ts

This is where the Express application is configured.

It is responsible for:

- Creating the Express application.
- Enabling JSON request-body parsing.
- Registering the application routes.
- Connecting the different route groups.
- Registering the centralized error handler.

### Server.ts

This is the main entry point used to start the backend server.

It is responsible for:

- Connecting to MongoDB.
- Starting the Express server.
- Listening on the configured port.
- Reporting startup and database connection errors.

### Config/

Contains application configuration, including the database connection.

The database connection function uses Mongoose to connect the application to MongoDB Atlas.

### Models/

Contains the Mongoose models.

A model defines the structure of information that the application stores in MongoDB.

For example, a student record may contain:

- First name
- Last name
- Email
- Age
- Gender
- Course
- Registration number

The model also defines rules such as required fields, data types, and permitted values.

### Controllers/

Controllers handle incoming requests and determine what response should be returned.

For example, when someone requests all student records, the student controller processes that request, retrieves the records from the database, and returns the result.

### Routes/

Routes define the API endpoints available to clients.

They connect HTTP methods and URLs to the appropriate controllers and middleware.

For example:

`GET /api/students`

This route is used to retrieve student records.

### Middleware/

Middleware contains functions that run during the request-response process.

The project uses middleware for:

- Authentication
- Authorization
- Request validation
- Centralized error handling

Middleware helps ensure that requests pass the required checks before reaching protected operations.

### Schemas/

Contains Zod validation schemas.

These schemas define the rules that incoming student information must satisfy.

For example, an age field must contain a valid number rather than an unexpected text value.

---

## 5. How the Application Works

The project follows a structured request-response process.

A typical request passes through the following stages:

**1. Client request**

A client, such as Postman or a future frontend application, sends an HTTP request.

**2. Express application**

Express receives the request and identifies the matching route.

**3. Middleware**

The request passes through the relevant middleware.

Depending on the route, this may include authentication, authorization, and validation.

**4. Controller**

The controller processes the request and determines the operation to perform.

**5. Model and database**

Mongoose communicates with MongoDB to retrieve, create, update, or delete information.

**6. Response**

The API returns a JSON response containing the result of the operation.

This separation makes the application easier to understand, maintain, and expand.

---

## 6. Student Management Features

The project implements the main CRUD operations.

CRUD means:

- Create
- Read
- Update
- Delete

These are the four basic operations used to manage stored information.

### Create a Student

Allows an authorized user to submit a new student record.

The submitted information is validated before the application saves it to MongoDB.

### Retrieve Students

Allows authorized users to retrieve student records.

The API supports retrieving the available student records and retrieving an individual student using their ID.

### Update a Student

Allows an authorized user to modify an existing student record.

For example, an administrator may need to update a student's course or age.

The application validates the submitted changes before saving them.

### Delete a Student

Allows an appropriately authorized user to remove a student record.

The deletion route includes an administrative permission check.

---

## 7. Authentication and Authorization

One of the important parts of this project is controlling access to the API.

Authentication and authorization are related, but they perform different functions.

### Authentication: Who are you?

Authentication verifies the identity of a person trying to access the application.

The project implements:

- User registration
- User login
- Password hashing
- JWT generation
- Token verification

### Password Hashing with bcrypt

Passwords should not be stored as ordinary readable text.

During registration, bcrypt converts the submitted password into a password hash before it is stored.

During login, bcrypt compares the submitted password with the stored hash.

This allows the application to verify passwords without storing the original password.

### JSON Web Token (JWT)

After a successful login, the backend generates a signed JSON Web Token.

The client sends this token when accessing protected endpoints.

The token is normally included in the Authorization header:

`Authorization: Bearer YOUR_TOKEN`

The authentication middleware verifies the token before allowing the request to continue.

### Authorization: What are you allowed to do?

Authorization determines what an authenticated user is permitted to do.

The project uses role-based access control.

The roles include:

- Admin
- Teacher
- Student

For example, an administrator may be permitted to delete a student record, while a user without the required permission should receive a forbidden response.

This helps prevent users from accessing operations outside their assigned permissions.

**Authentication identifies the user. Authorization determines what that user can do.**

---

## 8. Input Validation with Zod

Zod is used to validate information received from API requests.

Validation is important because users can submit incorrect, incomplete, or unexpected information.

For example, a student registration request may contain:

- An invalid email address
- An age submitted as text instead of a number
- A missing required field
- An unsupported gender value
- An age outside the permitted range

Zod checks the submitted information against the defined validation rules.

If the information is invalid, the API returns a validation error instead of proceeding with the operation.

The project also supports partial validation for student updates, allowing users to update selected fields without resubmitting the entire student record.

**Why is this important?**

It improves data quality and reduces the chances of invalid information entering the database.

---

## 9. MongoDB and Database Management

MongoDB is the database used to store the application's information.

Unlike a traditional relational database that organizes information primarily into tables and rows, MongoDB stores information as documents grouped into collections.

Mongoose provides the connection between the TypeScript application and MongoDB.

It allows the application to:

- Define data models.
- Validate data at the model level.
- Create database records.
- Retrieve existing records.
- Update records.
- Delete records.

### MongoDB Atlas

The project uses MongoDB Atlas to host the database remotely.

The application connects to Atlas using a connection string stored in an environment variable.

The database credentials and connection details are kept in a private `.env` file.

They should never be committed to a public GitHub repository.

---

## 10. Error Handling

The project includes centralized error-handling middleware.

Instead of handling every application error in an entirely different way, errors can be passed to a common handler.

This helps the application return more consistent error responses.

Examples of errors include:

- Invalid request information
- Missing authentication token
- Invalid or expired token
- Insufficient permissions
- Student record not found
- Database connection failure
- Unexpected server errors

The API uses appropriate HTTP status codes to communicate the outcome of requests.

Some important examples:

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource successfully created |
| 400 | Invalid request information |
| 401 | Authentication required or invalid |
| 403 | Access forbidden |
| 404 | Requested resource not found |
| 409 | Resource conflict, such as a duplicate record |
| 500 | Internal server error |

---

## 11. API Endpoints

The API runs locally on port `4000` in the current development configuration.

Base URL:

`http://localhost:4000`

### General Endpoint

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Checks whether the API is responding. |

### Authentication Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Registers a user. |
| POST | `/api/auth/login` | Authenticates a user and returns a token. |

### Student Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/students` | Creates a student record. |
| GET | `/api/students` | Retrieves student records. |
| GET | `/api/students/:id` | Retrieves one student by ID. |
| PATCH | `/api/students/:id` | Updates an existing student. |
| DELETE | `/api/students/:id` | Deletes a student record, subject to authorization. |

Protected endpoints require an appropriate Bearer token.

---

## 12. Testing with Postman

Postman was used to send requests to the API and inspect the responses.

Testing helps confirm that the endpoints behave as expected.

The main testing areas include:

### Server Testing

Checking whether the application starts and responds to requests.

### Authentication Testing

Checking whether users can register and log in successfully.

### Token Testing

Checking whether protected routes reject requests without a valid authentication token.

### Authorization Testing

Checking whether users with insufficient permissions are prevented from performing restricted operations.

### CRUD Testing

Testing the creation, retrieval, updating, and deletion of student records.

### Validation Testing

Submitting invalid information to confirm that Zod rejects it.

### Database Testing

Confirming that records are saved and changes persist in MongoDB.

Example local health-check request:

`GET http://localhost:4000/`

Example student retrieval request:

`GET http://localhost:4000/api/students`

---

## 13. Installation and Setup

### Requirements

Before running the project, ensure you have:

- Node.js installed.
- npm installed.
- MongoDB Atlas account and database.
- Git installed.
- Postman installed (for testing).

### Step 1: Clone the Repository

```bash
git clone https://github.com/thesimeons001/Rad-5-projects.git
```

### Step 2: Navigate to the Project

```bash
cd "Rad-5-projects/Week 9/StudentManagementApi"
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root.

Add the following variables:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
```

Replace the example values with your own configuration.

Never upload your real `.env` file to GitHub.

### Step 5: Build the Project

```bash
npm run build
```

This compiles the TypeScript source code into JavaScript.

### Step 6: Start the Development Server

```bash
npm run dev
```

When everything is configured correctly, the terminal should display a successful MongoDB connection message and indicate that the server is running.

---

## 14. Security Considerations

Security is an important part of a system that handles student information.

The project introduces several security-related practices:

- Password hashing with bcrypt.
- JWT-based authentication.
- Role-based authorization.
- Input validation with Zod.
- Environment variables for sensitive configuration.
- Protected API endpoints.
- Centralized error handling.

However, this is still a learning-stage backend prototype.

Before real schools use it, additional work is required, including:

- Secure administrator account creation and role assignment.
- Stronger validation of authentication requests.
- More complete authorization and data-access policies.
- Protection against abuse of login and registration endpoints.
- Comprehensive automated testing.
- Secure deployment and monitoring.
- Data backups and recovery procedures.
- Privacy controls for student information.

In particular, public registration should not allow anyone to grant themselves an administrator role. Administrative privileges must be assigned through a trusted process.

---

## 15. Current Project Scope and Future Improvements

The current implementation establishes the backend foundation for a larger school management platform.

### Implemented in the Current Project

- Express server configuration.
- TypeScript backend structure.
- MongoDB Atlas connection.
- Mongoose data models.
- Student CRUD operations.
- User registration and login.
- bcrypt password hashing.
- JWT authentication.
- Role-based authorization.
- Zod validation.
- Centralized error handling.
- Postman API testing.

### Possible Future Improvements

The following are potential extensions, not features currently claimed as completed:

1. **Teacher Management:** Create and manage teacher profiles.
2. **Class Management:** Organize students into classes.
3. **Subject Management:** Manage subjects and course assignments.
4. **Attendance Management:** Record and monitor student attendance.
5. **Results Management:** Store examination scores and academic performance.
6. **Parent or Guardian Access:** Provide appropriate access to student information.
7. **Fee Management:** Track school fees and payment records.
8. **Timetable Management:** Organize classes and school activities.
9. **Administrative Dashboard:** Provide a visual interface for school administrators.
10. **Frontend Application:** Build a website or mobile application that communicates with the API.

These improvements would gradually expand the project from a student-record backend into a broader school management platform.

---

## 16. What I Learned

Building this project helped me understand how different backend technologies work together to create an application.

Some of the major concepts I worked with include:

- Building REST APIs with Express.
- Organizing backend applications into routes, controllers, models, and middleware.
- Using TypeScript in backend development.
- Connecting applications to MongoDB using Mongoose.
- Creating and managing database models.
- Implementing authentication and authorization.
- Hashing passwords with bcrypt.
- Generating and verifying JWTs.
- Validating incoming data with Zod.
- Handling errors centrally.
- Testing API endpoints with Postman.
- Managing project versions with Git and GitHub.

The project also improved my understanding of how a backend receives requests, processes information, communicates with a database, and returns responses.

---

## 17. Conclusion

The Student Management API is a backend development project focused on building a structured foundation for managing student information.

It demonstrates how Node.js, Express, TypeScript, MongoDB, Mongoose, Zod, bcrypt, and JWT can work together to create an API with data management, validation, authentication, and access control.

Although the project does not yet represent a complete school management platform, it provides a foundation that can be expanded with additional modules and connected to a frontend application.

The overall goal is to explore how backend technology can contribute to more organized, accessible, and controlled student record management in educational institutions.

---

## Author

**Chukwuma Simeon Ugochukwu**

Backend Development Student — Rad 5 Tech Hub

**Project:** Week 9 — Student Management API