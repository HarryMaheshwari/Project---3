# TaskFlow Setup Guide

Follow these steps to get TaskFlow running on your local machine.

## Quick Start (5 minutes)

### Step 1: Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### Step 2: Setup MongoDB

**Option A: Local MongoDB**
- Install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service
- MongoDB will run on `mongodb://localhost:27017`

**Option B: MongoDB Atlas (Cloud)**
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string
4. Replace `MONGODB_URI` in `.env` file

### Step 3: Configure Environment Variables

Create `.env` file in the `server` directory:

```bash
cd server
cp .env.example .env
```

Edit the `.env` file with your values:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=mysupersecretjwtkey123456789
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important:** Change `JWT_SECRET` to a random secure string in production!

### Step 4: Run the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
You should see: `Server running in development mode on port 5000`

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
You should see: `Local: http://localhost:3000`

### Step 5: Open Your Browser

Navigate to: http://localhost:3000

🎉 **You're all set!**

## First Time Usage

1. Click **"Get Started"** or **"Sign Up"**
2. Register a new account with:
   - Name: Your Name
   - Email: your@email.com
   - Password: (minimum 6 characters)
3. After registration, you'll be logged in automatically
4. Click **"New Project"** to create your first project
5. Add tasks by clicking the **+** icon in any column
6. Drag and drop tasks between columns

## Optional: File Upload Setup (Cloudinary)

If you want to enable file uploads:

1. Create free account at https://cloudinary.com
2. Get your credentials from Dashboard
3. Add to `.env` file:
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Without Cloudinary, file upload will use placeholder URLs (still functional for testing).

## Troubleshooting

### Error: "Cannot connect to MongoDB"
- Make sure MongoDB is running
- Check your `MONGODB_URI` in `.env`
- For local MongoDB: `mongodb://localhost:27017/taskflow`
- For Atlas: Use the connection string from Atlas dashboard

### Error: "Port 5000 already in use"
- Change `PORT` in `.env` to another port (e.g., 5001)
- Update the Vite proxy in `client/vite.config.js` accordingly

### Error: "Cannot find module"
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

### Frontend not connecting to backend
- Make sure backend is running on port 5000
- Check browser console for errors
- Verify proxy settings in `client/vite.config.js`

### React Hot Toast not showing
- Clear browser cache
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

## Production Build

### Backend
```bash
cd server
npm start
```

### Frontend
```bash
cd client
npm run build
npm run preview
```

## Development Tips

### Reset Database
To start fresh, you can drop the database:
```javascript
// In MongoDB shell
use taskflow
db.dropDatabase()
```

### Test User Credentials
Create a test user:
- Email: test@test.com
- Password: test123

### VS Code Extensions (Recommended)
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- MongoDB for VS Code
- Thunder Client (API testing)

## API Testing

Use Thunder Client, Postman, or curl to test APIs:

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"test123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

## Common Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run production server
npm start

# Build for production
npm run build

# Clear cache
rm -rf node_modules package-lock.json
npm install
```

## Need Help?

- Check the main README.md for more details
- Review error messages in terminal
- Check browser console for frontend errors
- Make sure all dependencies are installed

Happy coding! 🚀
