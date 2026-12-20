# JobTrack – Job Application Tracker

JobTrack is a MERN stack web application that helps users manage and track their job applications in one place.

## Features

- Add new job applications.
- View all saved job applications.
- Edit existing application details.
- Delete job applications.
- Track application status: Applied, Interview, Selected, and Rejected.
- Search applications by company name or job role.
- Filter applications by status.
- Store job application details in MongoDB.

## Technologies Used

### Frontend
- React.js
- CSS
- JavaScript
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Tools
- Visual Studio Code
- Code0 / CodeZero VS Code Extension
- Git and GitHub
- Postman

## Project Structure

```text
JobTrack/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── screenshots/
│   └── JobTrack_Project.png
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/thanujamaraka09-arch/JobTrack.git
cd JobTrack
```

### 2. Start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get all jobs |
| POST | `/api/jobs` | Add a new job |
| PUT | `/api/jobs/:id` | Update a job |
| DELETE | `/api/jobs/:id` | Delete a job |

## Code0 Extension Usage

The Code0 VS Code extension (CodeZero AI IDE by Frigga Labs) was used to review the project and support code understanding during development.

### Development Activities

1. **Project Architecture Review:** Used Code0 to review the frontend and backend structure, CRUD functionality, and separation of responsibilities. Independently checked the project files.

2. **API Validation and Error Handling Review:** Asked Code0 to review the GET, POST, PUT, and DELETE endpoints and suggest successful and invalid-input test cases. Independently examined the API implementation.

3. **MongoDB Schema Validation Verification:** Used Code0 to recheck the Job model and createJob controller. Verified that Mongoose enforces the status enum when `Job.create()` is called. Valid statuses are Applied, Interview, Selected, and Rejected.

Code0 was used for review and explanations. These activities did not modify project files.

## API Testing with Postman

The backend API was tested manually using Postman.

| Operation | Test Result |
|---|---|
| GET – View jobs | 200 OK |
| POST – Create job | 201 Created |
| PUT – Update job | 200 OK |
| DELETE – Delete job | 200 OK |
| GET – Verify deletion | 200 OK |

The newly created test job was successfully deleted and was no longer present in the subsequent GET response.

## Project Screenshot

![JobTrack Application](screenshots/JobTrack_Project.png)

## Author

Developed as a MERN Stack project for the Software Developer Intern assessment.

## GitHub Repository

https://github.com/thanujamaraka09-arch/JobTrack
