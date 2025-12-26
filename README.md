#  Express MVC Server

A **simple and clean Express.js backend project** built using a **basic MVC (Model–View–Controller) architecture**.
This project is designed to help beginners understand backend fundamentals while following **real-world best practices**.

---

##  Project Objective

The goal of this project is to:

* Understand **Express.js server basics**
* Learn **routing and controller separation**
* Apply a **beginner-friendly MVC pattern**
* Handle **GET and POST requests**
* Work with **JSON-based APIs**

This project follows clean structure and organization similar to production-level backends.

---

##  Technologies Used

* **Node.js**
* **Express.js**
* **JavaScript**
* **MVC Architecture**

---

##  Project Structure

```
express-mvc-server/
├── src/
│   ├── controllers/
│   │   └── homeController.js
│   ├── routes/
│   │   └── apiRoutes.js
│   ├── middlewares/
│   │   └── errorHandler.js
│   └── app.js
├── server.js
├── package.json
├── .gitignore
└── README.md
```

### Structure Explanation

* **controllers/** → Handles all request and response logic
* **routes/** → Defines API routes only (no logic)
* **middlewares/** → Centralized error handling
* **app.js** → Express app configuration
* **server.js** → Server startup file

---

##  Base API Route

All endpoints are accessed through the base route:

```
/api
```

Example:

```
http://localhost:3000/api
```

---

##  API Endpoints

### 1️⃣ Home Route

* **Method:** GET
* **Endpoint:** `/api`
* **Description:** Returns a welcome message

```json
{
  "success": true,
  "message": "Welcome to the Express MVC API"
}
```

---

### 2️⃣ About Route

* **Method:** GET
* **Endpoint:** `/api/about`
* **Description:** Returns information about the application

---

### 3️⃣ Contact Route

* **Method:** GET
* **Endpoint:** `/api/contact`
* **Description:** Returns contact information

---

### 4️⃣ Dynamic Data Route

* **Method:** GET
* **Endpoint:** `/api/dynamic`
* **Description:** Returns dynamic data such as the current time

---

### 5️⃣ Echo JSON Route

* **Method:** POST
* **Endpoint:** `/api/echo`
* **Description:** Accepts JSON input and returns it back

**Sample Request Body:**

```json
{
  "name": "Rebik",
  "role": "Student"
}
```

**Response:**

```json
{
  "success": true,
  "received": {
    "name": "Rebik",
    "role": "Student"
  }
}
```

---

##  Error Handling

### Unknown Route

If a route does not exist, the server returns:

```json
{
  "success": false,
  "message": "API route not found"
}
```

### Invalid POST Request

If POST data is missing or empty:

```json
{
  "success": false,
  "message": "Request body must contain valid JSON"
}
```

---

##  MVC Architecture Rules Followed

* Routes handle **only routing**
* Controllers handle **all business logic**
* Responses are returned **only from controllers**
* Clean separation of concerns

---

## ▶️ How to Run the Project

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Run the Server

```bash
npm run dev
```

or

```bash
npm start
```

### 3️⃣ Access the API

```
http://localhost:3000/api
```

---

##  Evaluation Checklist

* ✔ Server runs without errors
* ✔ MVC structure followed
* ✔ GET and POST requests handled
* ✔ JSON responses only
* ✔ Unknown routes handled
* ✔ Clean and readable code

---
