# student-management-system


## 📌 Project Overview
The Student Management System is a web-based application developed to manage student records efficiently. It allows users to add, view, update, delete, and search student information through a simple and user-friendly interface.

The application is developed using Java Spring Boot for backend operations, MySQL for database management, and HTML, CSS, and JavaScript for the frontend.

## 🚀 Features
- Add new student records.
- View all student details.
- Update existing student information.
- Delete student records.
- Search students by course.
- Store student information in a MySQL database.
- User-friendly web interface.
- RESTful API integration.

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST API

### Database
- MySQL

### Development Tools
- IntelliJ IDEA
- MySQL Workbench
- Postman
- Git & GitHub
- Maven

## 📂 Project Structure

```text
student-management/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/student_management/
│       │       ├── controller/
│       │       ├── entity/
│       │       ├── repository/
│       │       └── StudentManagementApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── index.html
│           │   ├── style.css
│           │   └── script.js
│           │
│           └── application.properties
│
├── pom.xml
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project
Open the project in IntelliJ IDEA.

### 3. Create MySQL Database

```sql
CREATE DATABASE student_management;
```

### 4. Configure Database

Update `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Replace `YOUR_MYSQL_PASSWORD` with your MySQL password.

### 5. Run the Application

Run `StudentManagementApplication.java` from IntelliJ IDEA.

### 6. Open in Browser

```text
http://localhost:8080/
```

## 🔗 REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/{id} | Get student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/{id} | Update student |
| DELETE | /api/students/{id} | Delete student |

## 👨‍💻 Developer
**Abhishek Kumar Pal**

B.Tech – Computer Science Engineering

## 🎯 Project Objective
The main objective of this project is to understand full-stack web application development, REST API integration, database connectivity, and CRUD operations using Java Spring Boot and MySQL.

## 📄 License
This project is created for educational and learning purposes.
