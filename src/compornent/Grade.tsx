import React, { useState } from "react";

function GradeCalculator() {
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("A");
  const [subjects, setSubjects] = useState<{ subject: string; grade: string }[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  // Map of grades to GPA points with an index signature to satisfy TypeScript
  const gradePoints: { [key: string]: number | null } = {
    "A": 4.0,
    "B+": 3.5,
    "B": 3.0,
    "C+": 2.5,
    "C": 2.0,
    "D+": 1.5,
    "D": 1.0,
    "F": 0.0,
    "W": null, // 'W' grade does not count towards GPA calculation
  };

  const addSubject = () => {
    if (subject.trim() === "") return;
    setSubjects([...subjects, { subject, grade }]);
    setSubject("");
    setGrade("A");
    setGpa(null); // Reset GPA when a new subject is added
  };

  const deleteSubject = (index: number) => {
    const newSubjects = subjects.filter((_, i) => i !== index);
    setSubjects(newSubjects);
    setGpa(null); // Reset GPA when a subject is deleted
  };

  const calculateGPA = () => {
    // Filter out 'W' grades as they do not affect GPA
    const subjectsForGPA = subjects.filter(sub => sub.grade !== "W");

    if (subjectsForGPA.length === 0) {
      setGpa(null);
      return;
    }

    const totalPoints = subjectsForGPA.reduce((sum, { grade }) => {
      const points = gradePoints[grade];
      return sum + (points !== null ? points : 0);
    }, 0);

    const gpaValue = totalPoints / subjectsForGPA.length;
    setGpa(parseFloat(gpaValue.toFixed(2)));
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          .input-field:focus {
            outline: none;
            box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5); /* Blue-500 ring */
            border-color: transparent;
          }
          .btn-blue:hover {
            background-color: #2563eb;
          }
          .btn-green:hover {
            background-color: #16a34a;
          }
          .list-item:hover {
            background-color: #f3f4f6;
          }
          .delete-btn:hover {
            color: #ef4444;
          }
        `}
      </style>
      <div style={styles.card}>
        <h1 style={styles.heading}>เครื่องคำนวณเกรด (GPA)</h1>
        
        <div style={styles.inputGroup}>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="พิมพ์ชื่อวิชา..."
            style={styles.inputField}
          />
          <div style={styles.selectBtnGroup}>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              style={styles.selectField}
            >
              {Object.keys(gradePoints).map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <button
              onClick={addSubject}
              style={{ ...styles.button, ...styles.buttonBlue }}
              className="btn-blue"
            >
              เพิ่ม
            </button>
          </div>
        </div>

        {subjects.length > 0 && (
          <div style={styles.listContainer}>
            <ul style={styles.subjectList}>
              {subjects.map(({ subject, grade }, index) => (
                <li
                  key={index}
                  style={styles.listItem}
                  className="list-item"
                >
                  <span style={{ ...styles.subjectText, color: grade === "F" ? "#dc2626" : "#374151" }}>
                    {subject} - {grade}
                  </span>
                  <button
                    onClick={() => deleteSubject(index)}
                    style={styles.deleteButton}
                    className="delete-btn"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: "1.25rem", height: "1.25rem" }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>

            <button
              onClick={calculateGPA}
              style={{ ...styles.button, ...styles.buttonGreen, width: "100%" }}
              className="btn-green"
            >
              คำนวณ GPA
            </button>
          </div>
        )}

        {gpa !== null && (
          <div style={styles.gpaResult}>
            <h2 style={styles.gpaText}>
              GPA: {gpa}
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    width: "100vw",
    backgroundColor: "#f3f4f6",
    padding: "1rem",
    fontFamily: "sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "28rem",
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "1rem",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
    textAlign: "center",
  },
  heading: {
    fontSize: "1.875rem",
    fontWeight: "bold",
    color: "#1f2937",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  inputField: {
    flex: "1",
    padding: "0.75rem 1rem",
    border: "1px solid #d1d5db",
    borderRadius: "0.5rem",
    transition: "all 0.2s",
    color: "#374151",
  },
  selectBtnGroup: {
    display: "flex",
    gap: "0.5rem",
  },
  selectField: {
    flex: "1",
    padding: "0.75rem 1rem",
    border: "1px solid #d1d5db",
    borderRadius: "0.5rem",
    transition: "all 0.2s",
    backgroundColor: "white",
    color: "#374151",
  },
  button: {
    padding: "0.75rem 1.5rem",
    fontWeight: "600",
    borderRadius: "0.5rem",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    transition: "all 0.2s",
    cursor: "pointer",
    border: "none",
  },
  buttonBlue: {
    backgroundColor: "#3b82f6", // Updated blue color
    color: "white",
  },
  buttonGreen: {
    backgroundColor: "#22c55e", // Updated green color
    color: "white",
    fontWeight: "bold",
  },
  listContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  subjectList: {
    listStyleType: "none",
    textAlign: "left",
    backgroundColor: "#f9fafb",
    borderRadius: "0.5rem",
    padding: "1rem",
  },
  listItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.5rem 0.75rem",
    borderRadius: "0.5rem",
    transition: "background-color 0.2s",
  },
  subjectText: {
    fontSize: "1.125rem",
    fontWeight: "500",
  },
  deleteButton: {
    padding: "0.5rem",
    color: "#4b5563", // Updated delete button color
    transition: "color 0.2s",
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
  },
  gpaResult: {
    marginTop: "1.5rem",
    padding: "1rem",
    backgroundColor: "#dbeafe",
    borderRadius: "0.5rem",
  },
  gpaText: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#1e40af",
  },
};

export default GradeCalculator;
