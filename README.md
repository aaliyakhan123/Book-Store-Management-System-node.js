# 📚 Book Store Management System

## 📌 Project Overview

This is a web-based **Book Store Management System** built using **Node.js, Express.js, MongoDB, and EJS**.
It allows users to perform complete CRUD operations on books with image upload support.

---

## 🎯 Objective

To create a system where users can:

* Add new books with details and image
* View all books
* Update book information
* Delete books

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **Frontend:** EJS, CSS
* **File Upload:** Multer
* **Tools:** Nodemon

---

## 📂 Folder Structure

```
book-store/
│
├── models/
│   └── Book.js
│
├── controllers/
│   └── bookController.js
│
├── routes/
│   └── bookRoutes.js
│
├── views/
│   ├── layout.ejs
│   ├── index.ejs
│   ├── add.ejs
│   ├── edit.ejs
│
├── public/
│   └── style.css
│
├── uploads/
├── app.js
├── package.json
```

---

## ⚙️ Features

### ➕ Add Book

* Enter title, author, category, price, quantity, description
* Upload book cover image using Multer

### 📖 View Books

* Display all books in card layout
* Show image, title, author, price, quantity

### ✏️ Update Book

* Edit existing book details
* Update image if needed

### ❌ Delete Book

* Remove book from database

---

## 🖼️ Image Handling

* Images uploaded using **Multer**
* Stored in `uploads/` folder
* File path saved in MongoDB

---

## 🚀 How to Run Project

### 1️⃣ Install dependencies

```
npm install
```

### 2️⃣ Start server

```
npx nodemon app.js
```

or

```
node app.js
```

### 3️⃣ Open in browser

```
http://localhost:3000
```

---

## 🗄️ MongoDB Setup

* Make sure MongoDB is running
* Default connection:

```
mongodb://127.0.0.1:27017/bookstore
```

---

## 📊 Example Data

```
Title: Rich Dad Poor Dad
Author: Robert Kiyosaki
Category: Finance
Price: ₹499
Quantity: 10
```

---

## 📸 Screenshots

(Add your project screenshots here)

---

## 📌 Concepts Covered

* Express Routing
* MongoDB CRUD Operations
* EJS Templating
* Multer File Upload
* MVC Architecture

---

## 📦 Future Improvements

* Search & Filter books
* User authentication
* Pagination
* Better UI/UX

---

## 👨‍💻 Author

Your Name

---
<img width="1907" height="987" alt="AdobeExpressPhotos_30919ff8a96f4f75abbe024b1a138544_CopyEdited" src="https://github.com/user-attachments/assets/560f7ab1-680b-4cbf-80dd-735638f61a71" />
<img width="1906" height="978" alt="Screenshot 5" src="https://github.com/user-attachments/assets/da524f2f-c959-4f8f-a86e-c715c2c352d8" />
<img width="1907" height="1002" alt="Screenshot 4" src="https://github.com/user-attachments/assets/e74d0565-ce25-49e3-a422-f6eff598a6c1" />
<img width="1907" height="960" alt="Screenshot 3" src="https://github.com/user-attachments/assets/e773a42a-3dda-4344-bd6e-ab924d1474bf" />
<img width="1879" height="950" alt="Screenshot 2" src="https://github.com/user-attachments/assets/5a7a228d-d0c7-4940-bab6-d3ee953de48d" />
<img width="1906" height="969" alt="Screenshot 1" src="https://github.com/user-attachments/assets/6f7553c5-b479-431f-874f-bd81dc44e09f" />
