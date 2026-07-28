# 📂 File Management System

A modern web-based file management system inspired by cloud storage applications. Users can create nested folders, upload files, organize their content, and securely manage everything through an intuitive interface.

---

## 📸 Preview


![Dashboard](./screenshots/dashboard.png)

---

## ✨ Features

- 🔐 User Authentication
  - User registration
  - Secure login/logout
  - Session-based authentication
  - Password hashing using bcrypt

- 📁 Folder Management
  - Create folders
  - Nested folder support (Unlimited levels)
  - Expand/Collapse folders
  - Tree structure navigation

- 📄 File Management
  - Upload files
  - Store files inside folders
  - Download files
  - Delete files

- 🎨 Modern UI
  - Responsive layout
  - Sidebar navigation
  - Popup dialogs
  - Clean interface

- 🗄 Database
  - PostgreSQL
  - Prisma ORM
  - Relational data structure

---

# 🛠 Tech Stack

## Frontend

- React.js
- CSS3
- Fetch API

## Backend

- Node.js
- Express.js
- Passport.js
- Express Session
- Multer

## Database

- PostgreSQL
- Prisma ORM

---

# 📁 Project Structure

```
File-System/
│
├── client/
│   ├── public/
│   ├── src/
│   │
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── FolderItem.jsx
│   │   ├── Popup.jsx
│   │   ├── AddFolderModal.jsx
│   │   └── Dashboard.jsx
│   │
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── prisma/
│   ├── routes/
│   ├── uploads/
│   ├── app.js
│   └── server.js
│
└── README.md
```

---

# 🚀 Installation

## Clone the repository

```bash
git clone https://github.com/yourusername/file-system.git
```

```bash
cd file-system
```

---

## Backend Setup

```bash
cd server
```

Install dependencies

```bash
npm install
```

Create a `.env`

```env
DATABASE_URL="postgresql://username:password@localhost:5432/filesystem"

SESSION_SECRET=yourSecretKey
```

Run Prisma

```bash
npx prisma migrate dev
```

Generate Prisma Client

```bash
npx prisma generate
```

Start the server

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd client
```

Install packages

```bash
npm install
```

Run React

```bash
npm run dev
```

---

# Database Schema

```
User
│
├── id
├── name
├── password
│
└──── Folder
      │
      ├── id
      ├── name
      ├── parentId
      ├── userId
      │
      └──── File
            │
            ├── id
            ├── filename
            ├── filepath
            └── folderId
```

---

# 📂 Folder Tree Example

```
Documents
│
├── College
│   ├── Notes.pdf
│   ├── Assignment.docx
│   └── Semester 1
│       └── Java.pdf
│
├── Personal
│   ├── Resume.pdf
│   └── Photos
│
└── Projects
    ├── React
    └── Node
```

---

# 🔒 Authentication

- Passport Local Strategy
- Express Sessions
- Cookies
- Password hashing using bcrypt

---

# Future Improvements

- ⭐ Drag and Drop folders
- ⭐ File preview
- ⭐ Search functionality
- ⭐ File sharing
- ⭐ Trash Bin
- ⭐ Recent Files
- ⭐ Favorites
- ⭐ Storage Usage
- ⭐ Multiple File Upload
- ⭐ Rename folders/files
- ⭐ Dark Mode
- ⭐ Role-based permissions

---

# Learning Outcomes

This project demonstrates:

- React component architecture
- Recursive rendering
- State management
- REST APIs
- Authentication
- Prisma ORM
- PostgreSQL relationships
- Session handling
- File uploads using Multer
- Nested data structures
- Tree traversal
- Responsive UI design

---

# Contributing

Contributions are welcome!

1. Fork the project
2. Create your feature branch

```bash
git checkout -b feature/NewFeature
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push

```bash
git push origin feature/NewFeature
```

5. Open a Pull Request

---

# License

This project is licensed under the MIT License.

---

# Author

**Your Name**

GitHub: https://github.com/yourusername

---

⭐ If you found this project helpful, consider giving it a star!
