import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState(["", "", ""]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function updateMark(index, value) {
    const updated = [...marks];
    updated[index] = value;
    setMarks(updated);
  }

  function addSubject() {
    setMarks([...marks, ""]);
  }

  function removeSubject(index) {
    if (marks.length === 1) return;
    setMarks(marks.filter((_, i) => i !== index));
  }

  async function calculate() {
    setError("");
    setResult(null);

    if (marks.some((m) => m.trim() === "")) {
      setError("Please fill in all the marks.");
      return;
    }

    try {
      const response = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, marks })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error);
        return;
      }

      setResult(data);
    } catch (err) {
      setError("Unable to connect to backend!");
    }
  }

  return (
    <div className="container">
      <h1>Student Grade Calculator</h1>
      <p>Enter the student's marks (out of 100) for each subject.</p>

      <input
        type="text"
        placeholder="Student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {marks.map((mark, index) => (
        <div className="mark-row" key={index}>
          <input
            type="number"
            min="0"
            max="100"
            placeholder={`Subject ${index + 1} marks`}
            value={mark}
            onChange={(e) => updateMark(index, e.target.value)}
          />
          <button
            className="remove"
            onClick={() => removeSubject(index)}
            disabled={marks.length === 1}
          >
            ✕
          </button>
        </div>
      ))}

      <div className="actions">
        <button className="secondary" onClick={addSubject}>
          + Add subject
        </button>
        <button onClick={calculate}>Calculate</button>
      </div>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="result">
          <h2>{result.name}</h2>
          <p>Subjects: {result.subjects}</p>
          <p>Total: {result.total} / {result.subjects * 100}</p>
          <p>Percentage: {result.percentage}%</p>
          <p>Grade: <strong>{result.grade}</strong></p>
          <p className={result.result === "Pass" ? "pass" : "fail"}>
            {result.result}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
