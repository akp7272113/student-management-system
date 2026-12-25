# 🎓 Student Management System

A full-stack web application developed using **Java, Spring Boot, MySQL, HTML, CSS, and JavaScript** to manage student records efficiently.

This application allows users to add, view, update, delete, and search student records through a simple and user-friendly web interface.

## 🚀 Features

- ➕ Add new student records.
- 📋 View all student details.
- ✏️ Update existing student information.
- 🗑️ Delete student records.
- 🔍 Search students by course.
- 💾 Store student information in MySQL database.
- 🌐 RESTful API integration.
- 🎨 Simple and responsive user interface.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Java, Spring Boot |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| API | REST API |
| Build Tool | Maven |
| IDE | IntelliJ IDEA |
| API Testing | Postman |
| Version Control | Git & GitHub |

## 📂 Project Structure

```text
student-management-system/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/student_management/
│   │   │       ├── controller/
│   │   │       │   └── StudentController.java
│   │   │       ├── entity/
│   │   │       │   └── Student.java
│   │   │       ├── repository/
│   │   │       │   └── StudentRepository.java
│   │   │       └── StudentManagementApplication.java
│   │   │
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── style.css
│   │       │   └── script.js
│   │       └── application.properties
│   │
│   └── test/
│
├── .gitignore
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/akp7272113/student-management-system.git
```

### 2. Open the Project

Open the project in IntelliJ IDEA.

### 3. Create MySQL Database

Execute the following SQL command:

```sql
CREATE DATABASE student_management;
```

### 4. Configure Database Connection

Open `src/main/resources/application.properties` and configure:

```properties
spring.application.name=student-management

spring.datasource.url=jdbc:mysql://localhost:3306/student_management
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=8080
```

Set the `DB_PASSWORD` environment variable with your MySQL password.

**Note:** Never upload your actual database password to GitHub.

### 5. Run the Application

Run the following command in the project directory:

```bash
mvnw.cmd spring-boot:run
```

Alternatively, run `StudentManagementApplication.java` from IntelliJ IDEA.

### 6. Open in Browser

```text
http://localhost:8080/
```

## 🔗 REST API Endpoints

Base URL:

`http://localhost:8080/api/students`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/{id}` | Update student details |
| DELETE | `/api/students/{id}` | Delete student |
| GET | `/api/students?course=Java` | Search students by course |

## 💡 CRUD Operations

| Operation | Description |
|---|---|
| Create | Add new student records |
| Read | Display student information |
| Update | Modify student details |
| Delete | Remove student records |

## 🎯 Project Objective

The objective of this project is to gain practical experience in full-stack web development, Java backend programming, Spring Boot, REST API integration, MySQL database connectivity, and CRUD operations.

## 👨‍💻 Developer

**Abhishek Kumar Pal**

B.Tech – Computer Science Engineering

- **GitHub:** [akp7272113](https://github.com/akp7272113)
- **LinkedIn:** [Abhishek Kumar Pal](https://www.linkedin.com/in/abhishek-kumar-pal-649948306/)

## ⭐ Support

If you find this project useful, please consider giving it a star ⭐ on GitHub.

---

**Developed with ❤️ using Java and Spring Boot.**
