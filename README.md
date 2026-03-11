# Finance Tracker Web Application (MERN Stack)

A fully functional, responsive Finance Tracker built using the MERN stack (MongoDB, Express.js, React.js, Node.js). 

## Features
- **User Authentication**: Secure Sign Up, Sign In using JWT and bcrypt.
- **OTP Verification**: Nodemailer setup for Email OTP verification during Sign Up and Forgot/Reset Password.
- **Transaction Dashboard**: Add `Income` or `Expense` transactions.
- **Advanced Filtering & Pagination**: Filter transactions by type, date range, or amount range. Sorting and Server-side pagination included.
- **Profile Management**: View account details and safely manage your login devices and password using OTP verification.
- **Responsive UI**: Built with Tailwind CSS and Lucide Icons for a clean, modern aesthetic across all devices.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, React Router DOM, Axios, Lucide React
- **Backend**: Node.js, Express.js, Mongoose (MongoDB), JWT (jsonwebtoken), bcryptjs, nodemailer

## Installation & Setup

### Prerequisites
Make sure you have Node.js and npm installed on your machine. You will also need a running MongoDB database. By default, the app uses a local MongoDB instance `mongodb://127.0.0.1:27017/finance-tracker`.

### 1. Clone & Setup Source Code
Clone this repository or extract the project folder.

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set your environment variables in `backend/.env` (This file is already included with default values, but you can change them). Note: By default, Nodemailer will use `smtp.ethereal.email` for testing. You can set `EMAIL_USER` and `EMAIL_PASS` generated from https://ethereal.email/create if you want actual inbox previews, otherwise check the backend console for the Ethereal testing link during an OTP request.
   
   Example `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/finance-tracker
   JWT_SECRET=supersecretjwtkey_replace_in_production
   EMAIL_USER=your_ethereal_email@ethereal.email
   EMAIL_PASS=your_ethereal_password
   ```
4. Start the server:
   ```bash
   node server.js
   ```
   *The server runs on http://localhost:5000*

### 3. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   *The client runs on http://localhost:5173*

## Usage Guide
1. **Signup**: Create an account. Check the backend console output for the `Preview URL` from Ethereal if you left `EMAIL_USER` empty, or sign into your Ethereal account to grab the 6-digit OTP code.
2. **Signin**: Use your credentials to sign into the system.
3. **Dashboard**: Navigate to the Home page to add new transactions, utilize robust filtering columns, and manage server paginations.
4. **Profile**: Navigate to the Profile page via the top right navigation bar to change your password via an OTP-driven workflow.
