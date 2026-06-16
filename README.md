# User Management Application

### Backend

* Node.js
* Express.js
* MySQL
* mysql2
* dotenv

### Frontend

* React.js
* Axios

---

# Project Structure

assignment/
│
├── backend/
├── user-management-frontend/
└── user-node-backend/

---

# Backend Setup
cd user-node-backend/user-api

## Install dependencies
npm install


## Configure Environment Variables
Create `.env` file using `.env.example`

Example:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=userdb


## Start Backend
npm run dev


Backend runs on: http://localhost:5000


---

# Database Setup

1. Open MySQL Workbench
2. Create database:

CREATE DATABASE userdb;


3. Import SQL dump from:
database/users.sql


---

# Frontend Setup

cd user-management-frontend

## Install dependencies
npm install


## Start Frontend
npm start


Frontend runs on:http://localhost:3000


---

# API Endpoint

## Get Users
GET /api/users

Example:
http://localhost:5000/api/users

