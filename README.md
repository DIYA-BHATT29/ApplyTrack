# 🚀 ApplyTrack – Job & Internship Application Tracker
**Stay organized. Track progress. Land your next opportunity.**

ApplyTrack is a full-stack web application designed to help students, fresh graduates, and job seekers manage their internship and job applications in one centralized platform.

Instead of juggling spreadsheets, bookmarks, and scattered notes, ApplyTrack provides a structured workspace to organize opportunities, monitor application progress, and keep track of important career milestones.
## HOSTED LINK-https://client-eight-xi-79.vercel.app/
---

## ✨ Features

- **Application Management:** Organize and manage job and internship applications.
- **Application Status Tracking:** Monitor the progress of applications through different recruitment stages.
- **Dashboard:** Get an overview of your job search and application activity.
- **Company & Job Details:** Maintain relevant information about companies and job opportunities.
- **Interview Tracking:** Keep track of interview schedules and related information.
- **Search & Filtering:** Find applications quickly using relevant filters.
- **Responsive Interface:** Access the application across different screen sizes.

> Note: This feature list should reflect the functionality implemented in the submitted version.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcrypt (if implemented) |
| Development Tools | VS Code, Git, GitHub, Code0 |

---

## 🏗️ Application Architecture

ApplyTrack follows a client-server architecture.

```text
           USER
             |
             v
      REACT FRONTEND
       (Client Side)
             |
             | HTTP Requests
             v
       EXPRESS SERVER
        (REST APIs)
             |
             v
        MONGODB
        DATABASE
```

**Architecture Components**

- **Frontend:** Provides the user interface and handles user interactions.
- **Backend:** Processes API requests, handles application logic, and communicates with the database.
- **Database:** MongoDB stores application-related information.
- **API Communication:** The frontend communicates with the backend through HTTP requests.

---

## 📁 Project Structure

```text
ApplyTrack/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── server/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── config/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

Ensure that the following tools are installed:

- [Node.js](https://nodejs.org/)
- npm (Node Package Manager)
- [Git](https://git-scm.com/)
- [MongoDB Atlas](https://www.mongodb.com/products/platform/atlas) account

### 1. Clone the repository

```bash
git clone https://github.com/DIYA-BHATT29/ApplyTrack.git
```

Navigate to the project directory:

```bash
cd ApplyTrack
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file in the backend directory and configure the required environment variables.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use the actual variable names required by your backend configuration.

**Important:** Never commit your `.env` file or expose database credentials and secret keys.

### 5. Run the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite in your browser (usually `http://localhost:5173`).

---

## 📸 Screenshots & Demonstration

Screenshots of the application will be added here.

| Dashboard | Application Management |
|---|---|
| Add dashboard screenshot | Add application screenshot |

**Demo Video:** Add your demonstration link here.

---

## 🧪 Testing

The application should be evaluated through the following workflows:

- Application creation and management.
- Updating application details and statuses.
- Database connectivity and data persistence.
- Frontend and backend API communication.
- Input validation and error handling.
- Responsive interface behaviour.

Testing status and results should be updated based on the tests actually performed.

---

## ⚠️ Known Limitations

- The application is currently a development-stage project.
- Some advanced job-search automation and notification features may not be available.
- Functionality depends on the availability of the configured backend and database.
- Additional testing and improvements may be required before production deployment.

---

## 🤖 Development Experience with Code0

Code0 was used as an AI-assisted development environment throughout the development of ApplyTrack.

Key development activities included:

1. **Project Setup & Architecture:** Assisted with organizing the application structure and establishing the development workflow.
2. **Frontend Development:** Assisted in developing and refining React components and user interface functionality.
3. **Backend Development:** Assisted with backend implementation and frontend-backend integration.
4. **Debugging & Troubleshooting:** Used AI-assisted development to investigate errors, resolve implementation issues, and improve the development workflow.
5. **Code Review & Refinement:** Used Code0 to review implementation decisions and refine application functionality.

Code0 helped streamline development by supporting code generation, debugging, and iterative implementation.

---

## 🔮 Future Enhancements

- Automated application deadline reminders.
- Email notifications for important updates.
- Advanced analytics and application insights.
- Resume and document management.
- Calendar integration.
- Exportable application reports.

---
Screenshots / Working 
<img width="1321" height="633" alt="image" src="https://github.com/user-attachments/assets/6b5650dd-ddbc-4567-a16d-0dfcbe4b80b7" />
<img width="1044" height="500" alt="image" src="https://github.com/user-attachments/assets/b3013c42-5a29-4282-9685-e7c7377e27a7" />


-----

## 👩‍💻 Developer

**Diya Bhatt A.**

Electronics and Computer Engineering  
LBS Institute of Technology for Women

- GitHub: [@DIYA-BHATT29](https://github.com/DIYA-BHATT29)
- Project: [ApplyTrack](https://github.com/DIYA-BHATT29/ApplyTrack)

---

## 📄 License

This project was developed as part of a software development assignment.

---

**Built with 💗 and a little help from AI — ApplyTrack.**
