# Employee Management System — Full Stack (React + Spring Boot + MySQL)

A complete, beginner-friendly, full-stack CRUD application built to teach how the
frontend, backend, REST APIs, database, JPA/Hibernate, and HTTP all fit together.

```
employee-management-system/
├── backend/     Spring Boot REST API (Java, Maven, JPA/Hibernate, MySQL)
└── frontend/    React app (Vite, Axios, Tailwind via CDN)
```

---

## 1. Architecture — how a request travels through every layer

```
React Frontend (browser, localhost:5173)
    ↓  Axios makes an HTTP request
HTTP / REST API  (JSON over HTTP, localhost:8080)
    ↓
Spring Boot Controller   (EmployeeController)     -- reads the HTTP request
    ↓
Service Layer            (EmployeeService)         -- business logic, validation rules
    ↓
Repository Layer         (EmployeeRepository)      -- talks to the database, no SQL written by us
    ↓
JPA / Hibernate                                    -- turns Java objects into SQL
    ↓
MySQL Database           (employee_db.employees table)
```

**Concrete example — adding an employee:**

1. User fills the "Add Employee" form and clicks Save (`AddEmployee.jsx`).
2. React calls `createEmployee(formData)` in `employeeService.js`.
3. Axios sends `POST http://localhost:8080/api/employees` with a JSON body.
4. `EmployeeController.createEmployee()` receives it, `@Valid` checks the DTO.
5. `EmployeeServiceImpl.createEmployee()` checks for a duplicate email, then
   builds an `Employee` entity.
6. `EmployeeRepository.save(employee)` is called.
7. Hibernate translates that into `INSERT INTO employees (...) VALUES (...)`.
8. MySQL stores the row and returns the generated ID.
9. The saved entity flows back up: Repository → Service (converted to DTO) →
   Controller, which returns it as JSON with HTTP status **201 Created**.
10. Axios resolves the promise in React; the app navigates back to the employee
    list, which re-fetches and shows the new row.

Every page component (`EmployeeList`, `AddEmployee`, `EditEmployee`,
`EmployeeDetails`) has this exact flow documented in comments at the top of
its file.

---

## 2. Backend package structure — why each package exists

```
com.example.employeemanagement
├── controller   Handles HTTP requests/responses only. No business logic.
├── service      Business logic: validation rules, duplicate checks,
│                Entity <-> DTO conversion. Keeps controllers thin.
├── repository   Talks to the database via Spring Data JPA. No SQL written
│                by hand — Hibernate generates it from interface methods.
├── entity       Java classes annotated with @Entity that map 1:1 to
│                database tables.
├── dto          "Data Transfer Objects" — the shape of JSON sent/received
│                over HTTP. Kept separate from entities so validation and
│                API contracts don't leak into the database model.
├── exception    Custom exceptions + a @RestControllerAdvice that converts
│                them into clean, consistent JSON error responses.
└── config       Cross-cutting setup, e.g. CorsConfig (allows React to call
                 the API from a different port/origin).
```

Splitting the code this way means each class has ONE job, which makes the
app much easier to read, test, and extend later (e.g. swapping MySQL for
PostgreSQL only touches `application.properties` + the JDBC driver — the
Controller/Service code doesn't change at all).

---

## 3. Key JPA/Hibernate concepts

| Concept | What it means here |
|---|---|
| **Entity** | `Employee.java`, annotated `@Entity` — tells Hibernate "map this class to a table". |
| **Primary key** | The `id` field — the unique identifier for each row. |
| **`@Id`** | Marks `id` as the primary key column. |
| **`@GeneratedValue`** | `strategy = GenerationType.IDENTITY` tells MySQL to auto-increment the ID (1, 2, 3...) on every insert. |
| **Repository** | `EmployeeRepository extends JpaRepository<Employee, Long>` — gives you `save()`, `findAll()`, `findById()`, `deleteById()` etc. for free, plus custom "derived query methods" like `findByDepartment(...)`. |
| **Hibernate** | The ORM (Object-Relational Mapper) that translates Java method calls (`repository.save(employee)`) into real SQL (`INSERT INTO employees ...`) and back. |
| **JPA** | Jakarta Persistence API — the *specification* (a set of interfaces/annotations like `@Entity`, `@Id`) that Hibernate *implements*. |
| **Database connection** | Configured in `application.properties` via `spring.datasource.*` properties; Spring Boot creates and manages a connection pool (HikariCP) automatically. |

### `application.properties` explained

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_mysql_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

server.port=8080
```

- `spring.datasource.url` — the JDBC connection string. `createDatabaseIfNotExist=true`
  makes MySQL create `employee_db` automatically the first time you run the app.
- `spring.datasource.username` / `password` — your MySQL credentials. **Change
  the password to your own before running.**
- `spring.jpa.hibernate.ddl-auto=update` — Hibernate reads your `@Entity`
  classes and creates/updates matching tables automatically. Great for
  learning; real production systems typically use Flyway/Liquibase migrations
  instead so schema changes are tracked and reviewable.
- `spring.jpa.show-sql=true` — prints every generated SQL statement to the
  console, so you can see exactly what Hibernate is doing.
- `server.port=8080` — the port the backend listens on.

---

## 4. REST API reference

Base URL: `http://localhost:8080/api/employees`

| Method | Endpoint | Purpose | Success status |
|---|---|---|---|
| GET | `/api/employees` | List all employees | 200 OK |
| GET | `/api/employees/{id}` | Get one employee by ID | 200 OK (404 if missing) |
| POST | `/api/employees` | Create a new employee | 201 Created |
| PUT | `/api/employees/{id}` | Update an existing employee | 200 OK |
| DELETE | `/api/employees/{id}` | Delete an employee | 204 No Content |
| GET | `/api/employees/search?keyword=xyz` | Search by name or email | 200 OK |
| GET | `/api/employees/department/{department}` | Filter by department | 200 OK |

### Example: POST /api/employees

**Request**
```json
{
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "phone": "9876543210",
  "salary": 35000,
  "department": "IT",
  "designation": "Java Developer"
}
```

**What happens internally:**
```
Postman/React
  → HTTP POST /api/employees
  → EmployeeController.createEmployee()
  → EmployeeServiceImpl.createEmployee()   (checks for duplicate email)
  → EmployeeRepository.save()
  → Hibernate: INSERT INTO employees (...) VALUES (...)
  → MySQL stores the row, returns generated id
  → Controller responds 201 Created
  → JSON response back to Postman/React
```

**Response (201 Created)**
```json
{
  "id": 1,
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "phone": "9876543210",
  "salary": 35000.0,
  "department": "IT",
  "designation": "Java Developer"
}
```

---

## 5. Error handling & HTTP status codes

| Situation | Exception thrown | Status code | Why |
|---|---|---|---|
| Employee ID doesn't exist | `ResourceNotFoundException` | **404 Not Found** | The requested resource doesn't exist. |
| Missing/invalid fields (blank name, bad email, negative salary) | `MethodArgumentNotValidException` (from `@Valid`) | **400 Bad Request** | The client sent malformed data. |
| Duplicate email on create/update | `DuplicateEmailException` | **400 Bad Request** | The request conflicts with existing data / violates a business rule. |
| Anything else unexpected (DB down, bug, etc.) | generic `Exception` | **500 Internal Server Error** | Something failed on the server side, not the client's fault. |
| Successful GET/PUT | — | **200 OK** | Request succeeded, response has a body. |
| Successful POST (created a resource) | — | **201 Created** | A new resource now exists. |
| Successful DELETE | — | **204 No Content** | Request succeeded, nothing to return. |

All errors are handled centrally in `GlobalExceptionHandler` (`@RestControllerAdvice`)
so every endpoint returns errors in the same consistent JSON shape:
```json
{
  "timestamp": "2026-09-20T10:15:30",
  "status": 404,
  "error": "Not Found",
  "message": "Employee not found with id: 99"
}
```

**Backend unavailable / database connection failure** are handled on the
*frontend* side: every `try/catch` around an Axios call in the React pages
catches network errors (Axios throws when it can't reach the server at all)
and shows a friendly message like *"Could not reach the backend"* instead of
letting the app crash.

---

## 6. What is CORS, and why do we configure it?

- Your React app runs on `http://localhost:5173` (Vite) or `:3000` (CRA).
- Your Spring Boot backend runs on `http://localhost:8080`.
- Even on the same machine, browsers treat different **ports** as different
  **origins** — this is the browser's **Same-Origin Policy**, a security
  feature that stops a malicious website from silently calling APIs on your
  behalf using your cookies/session.
- Because of this, a plain `fetch`/Axios call from React to `:8080` would be
  **blocked by the browser** with a CORS error, even though the exact same
  request works fine from Postman (Postman isn't a browser, so it doesn't
  enforce this policy).
- **CORS (Cross-Origin Resource Sharing)** is the mechanism that lets the
  *server* explicitly whitelist origins that are allowed to call it.
  `CorsConfig.java` does exactly that — it tells Spring Boot "requests from
  `localhost:5173`/`localhost:3000` are allowed on `/api/**`".

---

## 7. How to run the backend

**Prerequisites:** Java 17+, Maven, MySQL running locally.

1. Open `backend/` in IntelliJ IDEA or Eclipse (or use the terminal).
2. Edit `backend/src/main/resources/application.properties` and set your
   real MySQL `username`/`password`.
3. Make sure MySQL is running. You do **not** need to manually create
   `employee_db` — `createDatabaseIfNotExist=true` handles that, and
   Hibernate will create the `employees` table automatically on first run.
4. Run it:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   or run `EmployeeManagementApplication.java` directly from your IDE.
5. You should see Spring Boot start up and log `Tomcat started on port 8080`.

### Test it in Postman (do this before touching React)

1. **Create:** `POST http://localhost:8080/api/employees` with the JSON body
   shown in section 4. Expect `201 Created`.
2. **List all:** `GET http://localhost:8080/api/employees`. Expect `200 OK`
   with a JSON array containing the employee you just created.
3. **Get one:** `GET http://localhost:8080/api/employees/1`. Expect `200 OK`.
4. **Update:** `PUT http://localhost:8080/api/employees/1` with a modified
   JSON body. Expect `200 OK` with the updated fields.
5. **Search:** `GET http://localhost:8080/api/employees/search?keyword=rahul`.
6. **Filter:** `GET http://localhost:8080/api/employees/department/IT`.
7. **Delete:** `DELETE http://localhost:8080/api/employees/1`. Expect
   `204 No Content`. A subsequent `GET /1` should now return `404 Not Found`.

✅ **Checkpoint:** Don't move on to React until all 7 of the above work
correctly in Postman.

---

## 8. How to run the frontend

**Prerequisites:** Node.js 18+ and npm.

```bash
cd frontend
npm install
npm run dev
```

Vite will start the dev server, typically at `http://localhost:5173`. Open
that URL — you should see the Navbar and (once the backend is running) the
employee list. If you see a CORS error in the browser console, double-check
`CorsConfig.java` includes your Vite port.

### Frontend structure

```
frontend/src/
├── components/
│   └── Navbar.jsx
├── pages/
│   ├── EmployeeList.jsx      (GET all, search, filter, delete)
│   ├── AddEmployee.jsx       (POST, with client-side validation)
│   ├── EditEmployee.jsx      (GET by id to pre-fill, then PUT)
│   └── EmployeeDetails.jsx   (GET by id, read-only view)
├── services/
│   └── employeeService.js    (all Axios calls live here, nowhere else)
├── App.jsx                   (routes)
└── main.jsx                  (React entry point)
```

Every page component's top comment traces the exact request/response flow
(who sends what, which URL, which Spring class receives it, and how React
uses the response) — read those comments as you explore the code.

---

## 9. Suggested learning order

1. Read `entity/Employee.java` → understand `@Entity`, `@Id`, `@GeneratedValue`.
2. Read `repository/EmployeeRepository.java` → understand derived query methods.
3. Read `service/EmployeeServiceImpl.java` → understand business logic + DTO mapping.
4. Read `controller/EmployeeController.java` → understand how HTTP maps to Java methods.
5. Run the backend, test every endpoint in Postman.
6. Read `config/CorsConfig.java` and `exception/GlobalExceptionHandler.java`.
7. Run the frontend, and read each page component's data-flow comment while
   clicking through the corresponding feature in the browser.

Enjoy building on top of this — good next steps once you're comfortable are
adding pagination, sorting, JWT-based login, and unit tests for the service layer.
