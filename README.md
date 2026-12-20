\# JobTrack – Job Application Tracker



JobTrack is a MERN stack web application that helps users manage and track their job applications in one place.



\## Features



\- Add new job applications.

\- View all saved job applications.

\- Edit existing application details.

\- Delete job applications.

\- Track application status: Applied, Interview, Selected, and Rejected.

\- Search applications by company name or job role.

\- Filter applications by status.

\- Store job application details in MongoDB.



\## Technologies Used



\*\*Frontend\*\*

\- React.js

\- CSS

\- JavaScript

\- Vite



\*\*Backend\*\*

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose



\*\*Tools\*\*

\- Visual Studio Code

\- Code0 VS Code Extension

\- Git and GitHub

\- Postman (if used for API testing)



\## Project Structure



```text

JobTrack/

├── backend/

│   ├── config/

│   ├── controllers/

│   ├── models/

│   ├── routes/

│   ├── .env

│   ├── package.json

│   └── server.js

├── frontend/

│   ├── src/

│   │   ├── App.jsx

│   │   ├── App.css

│   │   └── main.jsx

│   └── package.json

├── .gitignore

└── README.md

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone https://github.com/thanujamaraka09-arch/JobTrack.git

cd JobTrack

```



\### 2. Start the backend



```bash

cd backend

npm install

```



Create a `.env` file inside the backend folder:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

```



Start the backend:



```bash

npm run dev

```



\### 3. Start the frontend



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open `http://localhost:5173/` in your browser.



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/jobs | Get all jobs |

| POST | /api/jobs | Add a new job |

| PUT | /api/jobs/:id | Update a job |

| DELETE | /api/jobs/:id | Delete a job |



\## Code0 Extension Usage



The Code0 VS Code extension was used during development to assist with coding and understanding the application.



Development activities and independently verified outcomes will be documented here based on the actual work performed.



\## Author



Developed as a MERN Stack project for the Software Developer Intern assessment.



\## GitHub Repository



https://github.com/thanujamaraka09-arch/JobTrack



