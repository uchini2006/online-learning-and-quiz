# Online Learning & Quiz Platform

## Stack
React + CSS frontend, Node.js + Express REST API backend, MySQL database.

## 1. Database setup
1. Open MySQL Workbench or phpMyAdmin.
2. Run `backend/schema.sql`.
   This creates the database, tables, sample courses and sample quiz questions.

## 2. Backend setup
1. Open a terminal in `backend`.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and enter your MySQL password.
4. Run `npm run dev` (or `npm start`).
5. API runs at http://localhost:5000.

## 3. Frontend setup
1. Open another terminal in `frontend`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite (usually http://localhost:5173).

## Included features
- Course listing loaded from MySQL through Express REST API.
- Quiz questions loaded for each course.
- Student selects answers and submits quiz.
- Backend checks answers and returns score.

## Important
This is a beginner project starter. It does not yet include student registration/login, course enrollment, video hosting, admin dashboard, or saved quiz-attempt history. Add those only after this version works. The sample questions and courses are starter data; replace or expand them for your own project.
