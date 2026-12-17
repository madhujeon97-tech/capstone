# MedTime — Medicine Reminder (MERN Stack)

A learning-focused full-stack medicine reminder app built with MongoDB, Express, React and Node.js. It supports individual accounts, protected medicine records, and an in-app dashboard that labels reminders **Due Now**, **Upcoming**, **Missed** or **Taken**.

> **Important:** This is an educational project, not a medical product. It does not send email, SMS or push notifications. Reminder labels are calculated and displayed inside the application only. Do not use it to make treatment decisions.

## Features
- Register, log in and log out.
- Password hashing with bcrypt and JWT-based protected routes.
- Each user can access only their own medicine records.
- Add, view, edit and delete medicine reminders.
- Medicine fields: name, dosage, date, time, optional notes and Pending/Taken status.
- Mark a medicine as Taken.
- Dashboard summary and chronological reminder list.
- Responsive React interface, form validation and API error messages.

## Project structure
```text
medicine-reminder-mern/
├── client/                 # React + Vite frontend
│   ├── src/components/     # Layout and protected route
│   ├── src/context/        # Authentication context
│   ├── src/pages/          # Login, register, dashboard, medicine form
│   └── src/services/       # Axios API client
├── server/                 # Express REST API
│   └── src/
│       ├── config/         # MongoDB connection
│       ├── controllers/    # Auth and medicine logic
│       ├── middleware/     # JWT authentication
│       ├── models/         # User and Medicine schemas
│       └── routes/         # API routes
└── docs/                   # API and AI-use notes
```

## Requirements
- Node.js 18 or later and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- A modern browser

## Run locally (two terminals)

### 1. Start the backend
```bash
cd server
npm install
```
Copy `server/.env.example` to `server/.env`, then set your MongoDB connection string and a long random JWT secret. Example for local MongoDB:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/medicine_reminder
JWT_SECRET=use_a_long_random_secret_here
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```
Start the API:
```bash
npm run dev
```
The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health` for its health response.

### 2. Start the frontend
Open a second terminal:
```bash
cd client
npm install
```
Copy `client/.env.example` to `client/.env` (the default API URL is already suitable for local development), then run:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser. Register an account and add a medicine reminder.

## API endpoints
All request and response bodies use JSON. Except register/login/health, medicine routes require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Current authenticated user |
| GET | `/api/medicines` | List current user's medicines |
| POST | `/api/medicines` | Create medicine |
| PUT | `/api/medicines/:id` | Edit medicine details |
| PATCH | `/api/medicines/:id/taken` | Mark as Taken |
| DELETE | `/api/medicines/:id` | Delete a medicine |

Example medicine JSON:
```json
{
  "medicineName": "Vitamin tablet",
  "dosage": "1 tablet",
  "date": "2026-12-17",
  "time": "09:00",
  "notes": "After food"
}
```

## Reminder status logic
- **Taken:** the user has marked the medicine as taken.
- **Missed:** its scheduled date is before today's date and it is still Pending.
- **Upcoming:** its scheduled date is later than today, or its time has not arrived yet today.
- **Due Now:** it is scheduled for today, its time has arrived, and it is still Pending.

The dashboard recalculates labels while it is open. The app does not run a background notification service.

## Database design
**User:** `name`, `email` (unique), `password` (bcrypt hash), timestamps.

**Medicine:** `medicineName`, `dosage`, `date`, `time`, `notes`, `status` (`Pending` or `Taken`), `user` (reference to owning User), timestamps. A compound index supports user/date/time listing.

## Build for production
```bash
cd client
npm run build
```
The generated static site is in `client/dist`. Deploy the frontend and backend separately if using a free hosting platform. Set `VITE_API_URL` to the deployed backend's `/api` URL at frontend build time. On the backend, configure `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` and `NODE_ENV` in the hosting provider's environment settings. Never commit `.env` files or production secrets. Add your deployed frontend origin to `CLIENT_URL`.

## Security and testing checklist
- [ ] Register with a new email; verify duplicate email is rejected.
- [ ] Log in with correct and incorrect passwords.
- [ ] Verify password is stored as a hash, not plain text.
- [ ] Open dashboard while logged out; it should redirect to login.
- [ ] Create, edit, mark Taken and delete a medicine.
- [ ] Create two accounts and verify one account cannot see or modify the other's medicines.
- [ ] Check required fields and invalid date/time handling.
- [ ] Check dashboard status for past, future and due-today times.
- [ ] Test layout at desktop and mobile widths.

## AI-assisted development record
See [`docs/AI_USAGE.md`](docs/AI_USAGE.md) for sample prompts, the tasks AI can assist with, and a checklist for verifying generated output. Update this document with the actual prompts and tools used while completing your submission.
