# TaskFlow - Kanban Project Manager

A full-stack MERN (MongoDB, Express, React, Node.js) application for project and task management using Kanban boards.

## Features

### Core Features
- ✅ **User Authentication** - Register, login with JWT
- ✅ **Project Management** - Create, update, delete projects
- ✅ **Kanban Boards** - Drag-and-drop task management
- ✅ **Task Management** - Full CRUD operations on tasks
- ✅ **Comments** - Add comments to tasks
- ✅ **File Attachments** - Upload files to tasks (with Cloudinary)
- ✅ **Activity Timeline** - Track all project activities
- ✅ **Time Tracking** - Track time spent on tasks
- ✅ **Priority Management** - Set task priorities (low, medium, high)
- ✅ **Due Dates** - Set and track task deadlines
- ✅ **Tags** - Organize tasks with tags
- ✅ **Team Collaboration** - Add team members to projects
- ✅ **Responsive Design** - Works on all devices

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Multer for file uploads
- Cloudinary for file storage (optional)

### Frontend
- React 18
- Vite
- React Router v6
- Tailwind CSS
- @dnd-kit for drag-and-drop
- Axios for API calls
- React Hook Form
- date-fns for date formatting
- React Icons
- React Hot Toast for notifications

## Project Structure

```
taskflow/
├── server/              # Backend
│   ├── config/         # Database and Cloudinary config
│   ├── models/         # Mongoose models
│   ├── controllers/    # Route controllers
│   ├── routes/         # API routes
│   ├── middleware/     # Auth and error handling
│   └── server.js       # Entry point
│
├── client/             # Frontend
│   ├── public/
│   └── src/
│       ├── components/ # React components
│       ├── pages/      # Page components
│       ├── context/    # React context
│       ├── hooks/      # Custom hooks
│       ├── services/   # API services
│       ├── utils/      # Utilities
│       └── App.jsx     # Main app component
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the repository
```bash
cd taskflow
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the server directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development

# Optional - For file uploads
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:
```bash
npm run dev
```

The server will run on http://localhost:5000

### 3. Frontend Setup

Open a new terminal:
```bash
cd client
npm install
```

Start the frontend development server:
```bash
npm run dev
```

The client will run on http://localhost:3000

## Usage

1. **Register a new account** at http://localhost:3000/register
2. **Login** with your credentials
3. **Create a new project** from the dashboard
4. **Add tasks** to different columns (To Do, In Progress, Review, Done)
5. **Drag and drop tasks** between columns
6. **Click on a task** to view details, add comments, attachments, etc.
7. **Track time** on tasks and manage priorities

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user

### Projects
- GET `/api/projects` - Get all user projects
- POST `/api/projects` - Create new project
- GET `/api/projects/:id` - Get single project
- PUT `/api/projects/:id` - Update project
- DELETE `/api/projects/:id` - Delete project
- POST `/api/projects/:id/members` - Add member to project

### Tasks
- GET `/api/tasks?project=:projectId` - Get all tasks for a project
- POST `/api/tasks` - Create new task
- GET `/api/tasks/:id` - Get single task
- PUT `/api/tasks/:id` - Update task
- DELETE `/api/tasks/:id` - Delete task
- PATCH `/api/tasks/:id/move` - Move task between columns
- POST `/api/tasks/:id/attachments` - Add attachment
- POST `/api/tasks/:id/time-track` - Track time

### Comments
- GET `/api/comments?task=:taskId` - Get all comments for a task
- POST `/api/comments` - Create comment
- PUT `/api/comments/:id` - Update comment
- DELETE `/api/comments/:id` - Delete comment

### Activities
- GET `/api/activities?project=:projectId` - Get project activities

## Features in Detail

### Drag and Drop
- Uses @dnd-kit library for smooth drag-and-drop experience
- Move tasks between columns
- Reorder tasks within columns

### Real-time Updates
- Activities are logged for all actions
- View recent activity in the sidebar

### File Management
- Upload files to tasks
- Support for images and documents
- Optional Cloudinary integration

### Time Tracking
- Track time sessions on tasks
- View total time spent
- Estimate vs actual time comparison

## Deployment

### Backend Deployment (Railway/Render/Heroku)
1. Push code to GitHub
2. Connect repository to hosting service
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Connect repository to hosting service
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Author

Your Name

## Acknowledgments

- Built with MERN stack
- UI inspired by modern project management tools
- Icons from React Icons
- Drag-and-drop powered by @dnd-kit
