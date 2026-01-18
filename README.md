# AI Scrum & Meeting Assistant

## Prerequisites
- Java 11
- Node.js & npm
- MongoDB (running on localhost:27017)

## Setup

### Backend
1. Navigate to `backend` directory.
2. Run `mvn spring-boot:run`.
3. The server will start on `http://localhost:6060`.

### Frontend
1. Navigate to `frontend` directory.
2. Run `npm install` (if not already done).
3. Run `npm run dev`.
4. The app will be available at `http://localhost:5173`.

## Features
- User Authentication (Signup/Login)
- Dashboard (Placeholder)
- Audio Recording (Coming Soon)
- Transcription & AI Analysis (Coming Soon)

## Troubleshooting
- **Backend fails to start**: Ensure MongoDB is running. Check `application.properties` for configuration.
- **Frontend API errors**: Ensure backend is running and CORS is configured (currently allowing all origins).
