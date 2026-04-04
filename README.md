# Full Stack Fitness Tracker

A modern, responsive MERN stack Fitness Tracker designed for managing daily workouts, tracking burned calories, and visualizing progress over time.

## Tech Stack
- **Frontend**: React.js (Vite), Tailwind CSS, Chart.js, React Router
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Authentication**: JWT, bcryptjs

## Features
- **User Authentication**: Secure Login & Registration.
- **Dashboard**: See total workouts, total calories burned, and duration.
- **Charts**: Visual weekly representations of calories and durations using Chart.js.
- **Workout Management**: Clean UI to Add, Edit, Delete, and list workout histories.
- **BMI Calculator**: Quick tool to evaluate Body Mass Index.
- **Dark/Light Mode**: Full theme customization built-in.

## Prerequisites
- Node.js installed
- MongoDB installed locally or access to MongoDB Atlas URI

## How to Run the Project

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` directory.
2. Run `npm install` to install dependencies.
3. In the `backend` folder, duplicate `.env.example` as `.env` and fill in your details (or simply use the existing `.env`). Make sure `MONGODB_URI` points to a valid MongoDB database.
4. Run `npm run dev` to start the backend server on `http://localhost:5000`.

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory.
2. Run `npm install` to install all dependencies.
3. Run `npm run dev` to start the React development server.
4. Open your browser and navigate to `http://localhost:5173` (or the URL Vite provides).

Everything is now completely connected. Register a new user, log in, and start tracking your fitness goals!
