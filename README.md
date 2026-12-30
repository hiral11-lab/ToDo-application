ToDo Application

A full-stack ToDo application built using Node.js, Express.js, and Microsoft SQL Server. The application allows users to manage tasks through a browser-based interface.

Technologies Used

- Backend: Node.js, Express.js
- Database: Microsoft SQL Server
- Database Connectivity: MSSQL
- Frontend: HTML, CSS, JavaScript
- Deployment: AWS EC2 (Windows Server)

Features

- Add new tasks
- View saved tasks
- Store task information in SQL Server
- REST API endpoints for task operations
- Browser-based interface

Project Structure

ToDo-application/
│
├── Public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── db.js
├── server.js
├── package.json
├── package-lock.json
├── .env.example
└── .gitignore

Prerequisites

- Node.js and npm
- Microsoft SQL Server
- SQL Server Management Studio (SSMS)

Setup Instructions

1. Clone the repository:

git clone https://github.com/hiral11-lab/ToDo-application.git

2. Navigate to the project directory:

cd ToDo-application

3. Install dependencies:

npm install

4. Create a ".env" file in the project root and configure your database connection:

DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_SERVER=localhost
DB_NAME=ToDoDB
DB_INSTANCE=SQLEXPRESS

5. Configure SQL Server and create the required database and Tasks table.

6. Start the application:

node server.js

7. Open your browser:

http://localhost:3000

Deployment

The application was deployed on an AWS EC2 Windows Server instance and tested through a public browser connection.

Security

Database credentials should be stored in environment variables. Never commit your actual ".env" file or database passwords to GitHub.

Repository

"GitHub - ToDo Application" (https://github.com/hiral11-lab/ToDo-application)
