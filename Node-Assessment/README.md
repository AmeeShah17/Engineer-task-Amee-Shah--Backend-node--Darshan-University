# User Management System (Node.js + MSSQL + React)

This is a full-stack User Management System built using:
- Node.js + Express.js (Backend API)
- MSSQL Server (Database)
- React.js (Frontend)
- JWT Authentication for login security

The application supports two types of users:
- Admin → can view, edit, delete all users
- Staff → can view and update only their own profile

Search and filter features are fully handled in backend (as required).
- Search by: name, email
- Filter by: country

---

## 📌 Features

- User Registration & Login
- JWT-based Authentication
- Admin & Staff Authorization
- View / Edit / Delete Users (Admin)
- Staff can view & edit their own details
- Search (name/email) and Filter (country)
- Clean and responsive UI
- Validation on all forms

---

## 📦 How to Run the Project

### 1️⃣ **Setup Database**
- Open SQL Server Management Studio (SSMS)
- Create a database named:UserManagementDB
- Create a SQL user and give permission to the DB (`db_owner`)
- That’s it — the backend will auto-create tables.

---

## 🛠 **Run Backend**
cd backend
npm install
npm start

Backend will start automatically.

---

## 🎨 **Run Frontend**
cd frontend
npm install
npm start

The React app will open automatically in the browser.

---

## 🔑 **Login Details**
After registration:
- Staff sees only their own profile.
- Admin can view, edit, and delete all users.

---
