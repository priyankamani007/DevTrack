# DevTrack – Task Management System

## 1. Project Description

DevTrack is a full-stack task management application designed to help users organize, manage, and track their daily tasks efficiently.

The application provides a simple and user-friendly dashboard where users can create, update, delete, and monitor tasks. It also includes user authentication and an analytics dashboard to visualize task progress and productivity.

The main goal of DevTrack is to simplify task management through an intuitive interface and organized task tracking.

## 2. Features and Functionality

- **User Registration:** Create a new account using name, email, and password.
- **User Login:** Secure email and password-based authentication.
- **Password Security:** Password hashing using bcrypt.
- **JWT Authentication:** Token-based authentication for protected access.
- **Task Creation:** Add new tasks with relevant details.
- **Task Management:** Edit, update, and delete existing tasks.
- **Task Status Tracking:** Track pending, in-progress, and completed tasks.
- **Analytics Dashboard:** View total tasks, completed tasks, and pending tasks.
- **Productivity Tracking:** Visualize task progress through charts.
- **Logout:** Securely end the current login session.

## 3. Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Authentication and Security
- JSON Web Token (JWT)
- bcryptjs

### Development Tools
- Visual Studio Code
- OpenAI Codex (Code0)
- Git
- GitHub
- Postman (if used for API testing)

## 4. Application Architecture

DevTrack follows a client-server architecture.

**Frontend:** The React application provides the user interface, dashboard, login, registration, and task management features.

**Backend:** The Node.js and Express.js server handles authentication, task operations, and API requests.

**Database:** MongoDB stores user and task information.

### Application Flow

1. Users register or log in.
2. The backend validates credentials and generates a JWT.
3. Authenticated users access the dashboard.
4. Users perform task management operations.
5. The backend processes requests and communicates with MongoDB.
6. The frontend displays updated task information and analytics.

## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB database
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd DevTrack
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Backend Environment

Create a `.env` file inside the server folder.

Add the following variables:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Use your own MongoDB connection string and a strong, private JWT secret.

### Step 4: Start the Backend

Run the backend using the development script configured in `server/package.json`.

```bash
npm run dev
```

### Step 5: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 6: Configure Frontend Environment

Create a `.env` file inside the client folder:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Step 7: Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal to access DevTrack.

## 6. Screenshots and Demonstration

Add screenshots of the following application pages:

- Login Page
- Registration Page
- Main Dashboard
- Task Creation
- Task Management
- Analytics Dashboard

### Application Screenshots

<!-- Add your screenshots here after uploading them to the repository -->

## 7. AI Development Experience – Code0

AI-assisted development played an important role in building DevTrack.

We used Code0 as an AI development assistant alongside Visual Studio Code to improve development efficiency, understand code structure, identify issues, and implement application features.

AI assistance was used throughout the development process while reviewing and testing the generated changes.

### Specific Tasks Performed Using Code0

1. **Frontend Dashboard Development:** Assisted in improving the dashboard layout, summary cards, progress indicators, and productivity charts.

2. **Backend Verification:** Assisted in inspecting API endpoints and testing task creation, editing, deletion, and database persistence.

3. **Error Handling:** Helped identify and fix frontend error handling issues, API configuration problems, and import path inconsistencies.

4. **Authentication Implementation:** Assisted in developing user registration, login, password hashing, JWT authentication, and protected API routes.

5. **Testing and Debugging:** Assisted in reviewing application code, identifying errors, running checks, and verifying frontend and backend functionality.

AI-generated suggestions were reviewed and tested during development to ensure they worked with the existing application.

## 8. Future Enhancements

- Individual task ownership for each user.
- Project-based task organization.
- Deployment and cloud hosting.
- Additional productivity analytics.
- Task deadlines and reminders.

## 9. Conclusion

DevTrack provides a simple and organized approach to task management through a full-stack web application.

The project demonstrates practical implementation of frontend development, backend API integration, database management, authentication, and AI-assisted software development.

## 10. Repository

GitHub Repository: https://github.com/priyankamani007/DevTrack
