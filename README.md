# ElevateU

> **A Career & Admission Counseling Platform**

ElevateU is a full-stack web application designed to connect students and users with career and admission counselors. The platform provides personalized counseling, real-time communication, secure authentication, and an admin-controlled approval workflow to create a structured and reliable counseling experience.

## 🚀 Features

### 🔐 Authentication & Authorization

* Secure user registration and login
* JWT-based authentication
* Role-based access control
* OTP-based verification
* Protected routes and APIs
* Secure password handling

### 👥 User & Counselor Management

* Separate user roles and permissions
* Counselor profile management
* User and counselor interaction
* Counselor approval workflow
* Admin-controlled account management

### 💬 Real-Time Chat

* Real-time communication between users and counselors
* Implemented using **Socket.IO**
* Instant message delivery
* Interactive chat experience

### 📩 Email Notifications

* Automated email notifications
* Account-related notifications
* Important updates and communication alerts

### 🛡️ Admin Approval Workflow

* Admin dashboard for managing users and counselors
* Counselor verification and approval
* Controlled access to platform services
* Centralized platform management

### 🎨 Modern User Interface

* Responsive design for different screen sizes
* Built with **React.js**
* Styled using **Tailwind CSS**
* Enhanced UI components using **ShadCN UI**
* User-friendly navigation and interactions

---

## 🏗️ Project Architecture

The application follows a full-stack architecture consisting of:

```text
┌──────────────────────┐
│      React.js        │
│    Frontend (UI)     │
└──────────┬───────────┘
           │
           │ REST APIs
           ▼
┌──────────────────────┐
│   Node.js + Express  │
│      Backend         │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│       MongoDB        │
│       Database       │
└──────────────────────┘

Additional Services:
- Socket.IO → Real-Time Communication
- JWT → Authentication
- Cloudinary → Media Management
- Email Service → Notifications
```

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* Tailwind CSS
* ShadCN UI
* HTML5
* CSS3

### Backend

* Node.js
* Express.js
* REST APIs
* JWT Authentication
* Socket.IO

### Database

* MongoDB
* MongoDB Atlas

### Authentication & Security

* JSON Web Token (JWT)
* OTP Verification
* Role-Based Access Control

### Cloud & Deployment

* Cloudinary
* Vercel
* Render

### Development Tools

* Git
* GitHub
* Postman
* VS Code

---

## 👨‍💻 My Role & Contributions

As a **Full Stack Developer**, I contributed to the development of the application across both frontend and backend.

### Frontend Development

* Developed responsive and reusable React components.
* Designed and implemented user interfaces using Tailwind CSS and ShadCN UI.
* Integrated frontend components with backend REST APIs.
* Implemented authentication-related UI flows.
* Developed user and counselor interaction interfaces.

### Backend Development

* Developed RESTful APIs using Node.js and Express.js.
* Implemented JWT-based authentication and authorization.
* Developed role-based access control.
* Implemented OTP verification functionality.
* Integrated MongoDB for data persistence.
* Developed admin approval and management workflows.

### Real-Time Communication

* Implemented real-time chat functionality using Socket.IO.
* Integrated real-time communication between users and counselors.

### Integration & Deployment

* Integrated Cloudinary for media management.
* Tested and validated APIs using Postman.
* Managed source code using Git and GitHub.
* Contributed to deployment and configuration using Vercel and Render.

---


> **Note:** Update the folder structure above according to the actual structure of your repository.

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have the following installed:

* Node.js
* npm
* Git
* MongoDB or MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the Project

```bash
cd ElevateU
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the backend directory and configure the required environment variables.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
EMAIL_USER=your_email
EMAIL_PASSWORD=your_email_password
```

> Never commit your `.env` file or expose sensitive credentials publicly.

### 6. Start the Backend

```bash
npm run dev
```

### 7. Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

The application will now be available at the local development URL provided by your frontend development server.

---

## 🔑 Key Highlights

* Full-stack MERN application
* Secure JWT authentication
* OTP-based verification
* Role-based authorization
* RESTful API architecture
* Real-time communication using Socket.IO
* Admin approval workflow
* Responsive user interface
* Cloud-based media management
* MongoDB Atlas database integration
* Production deployment support

---

## 📊 Project Information

| Category                | Details                                |
| ----------------------- | -------------------------------------- |
| Project Name            | ElevateU                               |
| Project Type            | Group Project                          |
| Domain                  | EdTech / Career & Admission Counseling |
| Development Period      | December 2024 – June 2025              |
| Architecture            | Full Stack                             |
| Frontend                | React.js                               |
| Backend                 | Node.js, Express.js                    |
| Database                | MongoDB                                |
| Authentication          | JWT, OTP Verification                  |
| Real-Time Communication | Socket.IO                              |
| UI                      | Tailwind CSS, ShadCN UI                |
| Cloud Storage           | Cloudinary                             |
| Deployment              | Vercel, Render                         |

---

## 🎯 Key Outcome

ElevateU provides a centralized platform for career and admission counseling, enabling users to connect with counselors, communicate through real-time chat, and access counseling services through a secure and structured workflow. The platform demonstrates practical implementation of authentication, authorization, REST APIs, real-time communication, database management, and full-stack application development.

---

## 🔮 Future Enhancements

* Online video counseling sessions
* Integrated appointment scheduling
* Payment gateway integration
* AI-powered career recommendations
* Advanced counselor search and filtering
* Notification system with push notifications
* Analytics dashboard for administrators
* Advanced reporting and monitoring

---

## 👥 Team

**ElevateU – Group 5 Project**

This project was developed as a collaborative group project.

> Add your team members' names and GitHub profiles here if appropriate.

---

## 📄 License

This project was developed for educational and project demonstration purposes.

---

## ⭐ Acknowledgement

Special thanks to everyone who contributed to the development and completion of the **ElevateU** project.
