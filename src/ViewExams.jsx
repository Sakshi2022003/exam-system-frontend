import { useEffect, useState } from "react";
import axios from "axios";

function ViewExams() {
  const [exams, setExams] = useState([]);

  // Fetch exams
  const fetchExams = async () => {
    try {
      const res = await axios.get("http://localhost:5000/get-exams");
      setExams(res.data);
    } catch (error) {
      console.error("Error fetching exams:", error);
    }
  };

  // Delete exam
  const deleteExam = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/delete-exam/${id}`);
      fetchExams(); // refresh list
    } catch (error) {
      console.error("Error deleting exam:", error);
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Exams</h2>

      {exams.length === 0 ? (
        <p>No exams found.</p>
      ) : (
        exams.map((exam) => (
          <div
            key={exam.id}
            className="border p-4 mb-4 rounded shadow-md"
          >
            <h3 className="text-xl font-semibold">
              {exam.exam_name}
            </h3>

            <ul className="mt-2">
              {exam.subjects.map((sub, index) => (
                <li key={index}>
                  {sub.subject} - {sub.marks} marks
                </li>
              ))}
            </ul>

            <button
              onClick={() => deleteExam(exam.id)}
              className="mt-3 bg-red-500 text-white px-4 py-2 rounded"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ViewExams;
