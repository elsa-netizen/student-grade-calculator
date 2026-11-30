const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

function getGrade(percentage) {
  if (percentage >= 90) return "S";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 50) return "D";
  if (percentage >= 40) return "E";
  return "F";
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/grade", (req, res) => {
  const { name, marks } = req.body;

  if (!Array.isArray(marks) || marks.length === 0) {
    return res.status(400).json({ error: "Please enter at least one mark." });
  }

  const numbers = marks.map(Number);
  if (numbers.some((m) => Number.isNaN(m) || m < 0 || m > 100)) {
    return res.status(400).json({ error: "Each mark must be a number from 0 to 100." });
  }

  const total = numbers.reduce((sum, m) => sum + m, 0);
  const percentage = Number((total / numbers.length).toFixed(2));
  const grade = getGrade(percentage);
  const result = numbers.some((m) => m < 40) ? "Fail" : "Pass";

  res.json({
    name: name || "Student",
    subjects: numbers.length,
    total,
    percentage,
    grade,
    result
  });
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Backend running on port 5000");
});
