Online Quiz Application

A full-stack quiz application built with Node.js, Express.js, SQLite, React, and TailwindCSS.
Users log in with their name, take a timed quiz, and view their score with a detailed review of correct and wrong answers.

1. Brief Description

Frontend (React) → Handles login, quiz navigation (Next/Previous), timer, progress bar, and result page.

Backend (Node.js + Express + SQLite) → Stores quiz questions, exposes APIs to fetch questions and evaluate answers.

Features:

-Login with First + Last name

-Quiz navigation with state management

-Timer with auto-submit

-Progress bar (“Question X of N”)

-Result page with Full Name + Score + Review (color-coded)

-Logout button to return to login

2. Setup & Run Locally
Clone the Repository
git clone https://github.com/your-username/online-quiz-application.git
cd online-quiz-application

-Backend Setup
cd backend
npm install
npx nodemon server.js
Server will run at → http://localhost:5000

-Frontend Setup
Open a new terminal:
cd frontend
npm install
npm start
React app will run at → http://localhost:3000

3. Running Test Cases
I used Postman to test APIs.
Import Postman Collection
Open Postman.

-Import the file → quiz-api.postman_collection.json (included in repo).
-Run the saved requests:
-Get Quiz Questions (GET /quiz/questions) → fetches quiz questions.
-Submit Quiz Answers (POST /quiz/submit) → sends answers, returns score and review.

Expected:
-A list of questions (without correct answers).
-A JSON response with { score, total, review }.

4. Assumptions & Design Choices
-Database: Used SQLite (in-memory) for quick setup. Each time the server restarts, the quiz data is reloaded. Can be switched to a file-based DB if persistence is needed.

-Authentication: Simplified → only First & Last Name required. No password system, since focus is on quiz flow.

-Quiz Questions: Hardcoded into DB at server startup (3 sample questions). Easily extendable.

-Frontend State Management:
useState for tracking answers, current question index, timer.

useEffect for fetching data and timer countdown.

-API Design:

GET /quiz/questions → returns quiz data without correct answers.

POST /quiz/submit → accepts user answers, calculates score, returns detailed review.

This prevents answer leakage and keeps API clean.