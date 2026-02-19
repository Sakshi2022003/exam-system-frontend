import React, { useState } from "react";
import axios from "axios";

const CreateExam = () => {
  const [examName, setExamName] = useState("");
  const [subjects, setSubjects] = useState([
    { subjectName: "", marks: "" }
  ]);

  const handleSubjectChange = (index, field, value) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[index][field] = value;
    setSubjects(updatedSubjects);
  };

  const addSubject = () => {
    setSubjects([...subjects, { subjectName: "", marks: "" }]);
  };

  const removeSubject = (index) => {
    const updatedSubjects = subjects.filter((_, i) => i !== index);
    setSubjects(updatedSubjects);
  };

  const saveExam = async () => {
    if (!examName.trim()) {
      alert("Please enter exam name");
      return;
    }

    for (let sub of subjects) {
      if (!sub.subjectName || !sub.marks) {
        alert("Please fill all subject fields");
        return;
      }
    }

    try {
      await axios.post("http://localhost:5000/create-exam", {
        examName,
        subjects: subjects.map((sub) => ({
          subject: sub.subjectName,
          marks: sub.marks
        }))
      });

      alert("✅ Exam Created Successfully!");
      setExamName("");
      setSubjects([{ subjectName: "", marks: "" }]);

    } catch (error) {
      console.error(error);
      alert("❌ Error creating exam");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create New Exam</h1>

        <input
          type="text"
          placeholder="Enter Exam Name"
          value={examName}
          onChange={(e) => setExamName(e.target.value)}
          style={styles.input}
        />

        {subjects.map((subject, index) => (
          <div key={index} style={styles.subjectRow}>
            <input
              type="text"
              placeholder="Subject Name"
              value={subject.subjectName}
              onChange={(e) =>
                handleSubjectChange(index, "subjectName", e.target.value)
              }
              style={styles.input}
            />

            <input
              type="number"
              placeholder="Marks"
              value={subject.marks}
              onChange={(e) =>
                handleSubjectChange(index, "marks", e.target.value)
              }
              style={styles.input}
            />

            {subjects.length > 1 && (
              <button
                style={styles.removeBtn}
                onClick={() => removeSubject(index)}
              >
                ✕
              </button>
            )}
          </div>
        ))}

        <div style={styles.buttonContainer}>
          <button style={styles.addBtn} onClick={addSubject}>
            + Add Subject
          </button>

          <button style={styles.saveBtn} onClick={saveExam}>
            Save Exam
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateExam;

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #4e73df, #9b59b6)",
  },

  card: {
    width: "500px",
    padding: "40px",
    borderRadius: "20px",
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(15px)",
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  title: {
    textAlign: "center",
    color: "#fff",
    marginBottom: "10px",
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "14px",
    width: "100%",
  },

  subjectRow: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },

  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },

  addBtn: {
    padding: "10px 20px",
    borderRadius: "25px",
    border: "none",
    cursor: "pointer",
    background: "#ffffff",
    fontWeight: "bold",
    transition: "0.3s",
  },

  saveBtn: {
    padding: "10px 25px",
    borderRadius: "25px",
    border: "none",
    cursor: "pointer",
    background: "#2ecc71",
    color: "#fff",
    fontWeight: "bold",
    transition: "0.3s",
  },

  removeBtn: {
    padding: "8px 12px",
    borderRadius: "50%",
    border: "none",
    cursor: "pointer",
    background: "#e74c3c",
    color: "#fff",
    fontWeight: "bold",
  },
};
