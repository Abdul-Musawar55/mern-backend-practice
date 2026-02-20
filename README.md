# Express + MongoDB Backend API

A simple and clean backend project built using **Node.js**, **Express.js**, **MongoDB Atlas**, and a structured folder system including **Routes**, **Controllers**, and **Middlewares**.

---

## 🚀 Features
- RESTful API routes  
- Controllers for clean logic handling  
- Custom Middlewares (Token, Age validation, etc.)  
- MongoDB Atlas connection  
- Error handling  
- Post & Get routes  
- Query Params + Route Params examples  

---

## 📁 Project Structure

```
project-folder/
│── controllers/
│    ├── userController.js
│    ├── productController.js
│
│── middlewares/
│    ├── checkToken.js
│    ├── checkAge.js
│
│── routes/
│    ├── userRoutes.js
│    ├── productRoutes.js
│
│── models/
│    ├── User.js
│    ├── Product.js
│
│── server.js
│── package.json
│── README.md
```

---

## 🛠️ Technologies Used
- Node.js  
- Express.js  
- MongoDB Atlas  
- Mongoose  
- Nodemon  
- JavaScript  

---

## 🔌 API Endpoints

### **User Routes**
| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/user/add` | Add new user |
| GET  | `/user/:id` | Get user by ID |

### **Product Routes**
| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/product/add` | Add new product |
| GET  | `/product/:id` | Get product by ID |

---

## 🔑 Middlewares
- **checkToken** → Validates access token  
- **checkAge** → Blocks underage users  
- **Error Handler** → 404 response  

---

## ⚙️ Installation

```bash
npm install
```

---

## ▶️ Run the Server

```bash
npm start
```

OR with nodemon:

```bash
npm run dev
```

---

## 🌐 Environment Variables
Create `.env` file:

```
MONGO_URI=your-mongodb-atlas-url
PORT=5000
TOKEN_KEY=abc123
```

---

## 📦 MongoDB Setup
- Go to MongoDB Atlas  
- Create Cluster  
- Connect via "Connection String"  
- Paste it inside `.env` file  

---

## 🧪 Testing with Thunder Client / Postman
Example Body:

```json
{
  "fullName": "Abdul Musawar",
  "age": 20
}
```
