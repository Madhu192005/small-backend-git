# 📁 File Versioning Microservice

A simple REST-based microservice built using **Node.js + Express** that supports file versioning.  
Each time a file is updated, a new version is created instead of overwriting existing content.

---

## 🚀 Features

- Create a new file (Version 1)
- View file with all versions
- Update file → Automatically creates new version
- JSON-based persistent storage
- Simple REST API design

---

## 🛠 Tech Stack

- Node.js
- Express.js
- File System (`fs` module)
- JSON file storage

---

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
### Install Dependencies
npm install
### 3️⃣ Start Server
```bash
node server.js

Server runs at:

http://localhost:3000
📡 API Endpoints
🔹 1. Create File (Version 1)

POST /files

Request Body
{
  "name": "example.txt",
  "content": "Hello World"
}
Response
File created - version 1
🔹 2. Get File With All Versions

GET /files/:name

Example
GET /files/example.txt
Response
{
  "name": "example.txt",
  "versions": [
    {
      "version": 1,
      "content": "Hello World"
    }
  ]
}
🔹 3. Update File (Creates New Version)

PUT /files/:name

Request Body
{
  "content": "Updated Content"
}
Response
New version added

Each update automatically increments the version number.

🗄 Sample data.json Structure

Initial:

{
  "files": []
}

After operations:

{
  "files": [
    {
      "name": "example.txt",
      "versions": [
        { "version": 1, "content": "Hello World" },
        { "version": 2, "content": "Updated Content" }
      ]
    }
  ]
}
