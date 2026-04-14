# 📚 BookVault (RBAC Book Management API)

A **TypeScript-based REST API** for managing books with **CRUD operations** and **Role-Based Access Control (RBAC)**.

---

## 🚀 Features

* 📖 Book CRUD (Create, Read, Update, Delete)
* 🔐 Role-Based Access Control (Admin, User)
* 🧾 JWT Authentication
* 🧠 Clean modular architecture
* ⚡ Built with TypeScript for type safety

---

## 🛠️ Tech Stack

* **Node.js**
* **Express.js**
* **TypeScript**
* **MongoDB + Mongoose**
* **JWT (Authentication)**
* **bcrypt (Password Hashing)**

---

## 📂 Project Structure

```
src/
│── controllers/
│── models/
│── routes/
│── middleware/
│── utils/
│── config/
│── app.ts
│── server.ts
```

---

## ⚙️ Installation

```bash
git clone https://github.com/your-username/bookvault.git
cd bookvault
npm install
```

---

## 🧪 Run Project

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start
```

---

## 🔑 Environment Variables

Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

---

## 🔐 Roles

| Role  | Permissions                  |
| ----- | ---------------------------- |
| Admin | Full access (CRUD all books) |
| User  | Read books                   |

---

## 📡 API Endpoints

### Auth

```
POST /api/auth/register
POST /api/auth/login
```

### Books

```
GET    /api/books        # Public
POST   /api/books        # Admin only
PUT    /api/books/:id    # Admin only
DELETE /api/books/:id    # Admin only
```

---

## 🧠 Middleware

* `authMiddleware` → Verifies JWT
* `roleMiddleware` → Checks user roles

---

## 🧾 Example Request

```json
POST /api/books

{
  "title": "Atomic Habits",
  "author": "James Clear"
}
```

---

## 📌 Scripts

```bash
npm run dev     # Start with nodemon
npm run build   # Compile TS
npm start       # Run compiled JS
```

---

## 🤝 Contribution

Pull requests are welcome. For major changes, open an issue first.

---

## 📄 License

MIT License

---

## ⚡ Author

Mr. Atharva 🚀
