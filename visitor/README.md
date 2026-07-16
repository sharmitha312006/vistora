# Visitor Management System

A production-quality Visitor Management System built with Java 21, Spring Boot 3, and a modern Vanilla JS frontend.

## Features

- **User Authentication**: Register and login functionality.
- **Visitor Tracking**: Complete CRUD operations for visitors.
- **Check-In/Check-Out**: Track visitor entry and exit times.
- **Dashboard**: View real-time statistics and a Chart.js pie chart for departments.
- **Responsive UI**: Built using clean CSS Grid and Flexbox layouts.
- **API Security**: Standard password hashing using BCrypt.

## Tech Stack

- **Backend**: Java 21, Spring Boot 3, Spring Data JPA, Hibernate, MySQL, Maven
- **Frontend**: HTML5, CSS3, Vanilla JS (Fetch API), Thymeleaf

## Setup Instructions

1. **Database Configuration**
   Ensure MySQL is installed and running on port `3306`.
   The application will automatically create the database `visitor_management_db` and all required tables.
   Default credentials in `application.properties`:
   - Username: `root`
   - Password: `root`

2. **Sample Data**
   You can manually run the `schema-and-data.sql` script to pre-populate users and visitors, or just let Hibernate create the tables on start.
   Test credentials:
   - Email: `admin@example.com`
   - Password: `password123`

3. **Running the Application**
   Use Maven to run the application:
   ```bash
   mvnw spring-boot:run
   ```

4. **Accessing the App**
   Open your browser and navigate to:
   [http://localhost:8080](http://localhost:8080)

## API Testing

A Postman collection (`Visitor_Management_System.postman_collection.json`) is included for testing the backend endpoints.
