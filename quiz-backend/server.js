const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const db = new sqlite3.Database(":memory:"); // in-memory DB for simplicity

db.serialize(() => {
  db.run("CREATE TABLE questions (id INTEGER PRIMARY KEY, text TEXT, optionA TEXT, optionB TEXT, optionC TEXT, optionD TEXT, correctOption TEXT)");

  const stmt = db.prepare("INSERT INTO questions (text, optionA, optionB, optionC, optionD, correctOption) VALUES (?, ?, ?, ?, ?, ?)");

  stmt.run("What is the capital of France?", "Paris", "London", "Berlin", "Rome", "Paris");
  stmt.run("Which language runs in a web browser?", "Java", "C", "Python", "JavaScript", "JavaScript");
  stmt.run("What does CSS stand for?", "Central Style Sheets", "Cascading Style Sheets", "Computer Style System", "Creative Style Syntax", "Cascading Style Sheets");
  stmt.run("What year was JavaScript launched?", "1996", "1995", "1994", "None of the above", "1995");
  stmt.run("What does HTML stand for?", "Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyperlinking Text Marking Language", "Hyper Text Markup Language");
  stmt.run("Which company developed the React library?", "Google", "Facebook", "Microsoft", "Apple", "Facebook");
  stmt.run("What is the main purpose of Node.js?", "Frontend Development", "Backend Development", "Database Management", "Designing Web Pages", "Backend Development");
  stmt.run("Which of the following is a JavaScript framework?", "Django", "Flask", "React", "Laravel", "React");
  stmt.run("Which symbol is used for comments in JavaScript?", "//", "/* */", "#", "<!-- -->", "//");
  stmt.run("What is the correct syntax to create a function in JavaScript?", "function myFunction()", "def myFunction()", "create myFunction()", "function:myFunction()", "function myFunction()");
  stmt.finalize();
});

// Routes
app.get("/quiz/questions", (req, res) => {
  db.all("SELECT id, text, optionA, optionB, optionC, optionD FROM questions", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.post("/quiz/submit", (req, res) => {
  const { answers } = req.body;
  let score = 0;

   db.all("SELECT id, text, optionA, optionB, optionC, optionD, correctOption FROM questions", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    const review = rows.map((q) => {
      const userAnswer = answers[q.id];
      const isCorrect = userAnswer === q.correctOption;
      if (isCorrect) score++;
      return {
        id: q.id,
        text: q.text,
        options: [q.optionA, q.optionB, q.optionC, q.optionD],
        correctAnswer: q.correctOption,
        userAnswer: userAnswer || "Not Answered",
        isCorrect
      };
    });

    res.json({ score, total: rows.length, review });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
