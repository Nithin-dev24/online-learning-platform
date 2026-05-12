# LearnHub - Online Learning Platform

This repository contains a full-stack online learning platform built with Java Spring Boot for the backend and HTML/CSS/JavaScript for the frontend.

## Features

- Homepage with featured courses
- Course directory with search + filter
- Individual course detail pages
- Enrollment system saved in `localStorage`
- "My Courses" dashboard with progress tracking
- Lesson completion simulation and percentage progress
- Responsive design for desktop and mobile
- Spring Boot API serving course metadata

## Run Backend

1. Open a terminal in `backend/`.
2. Run:
   ```powershell
   mvn clean package
   mvn spring-boot:run
   ```
3. The backend will start on `http://localhost:8080`.

## Run Frontend

Open the `frontend/` HTML files in a browser, or serve the folder with a simple local server.

## Notes

- The frontend tries to load courses from the backend API, and falls back to local mock data if the backend is unavailable.
- Enrollment progress is stored in browser `localStorage`.
- You can browse courses, enroll, track lessons, and continue learning from the dashboard.
