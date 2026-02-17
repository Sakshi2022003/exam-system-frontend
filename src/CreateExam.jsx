import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [examName, setExamName] = useState("");
  const [subjects, setSubjects] = useState([
    { subject: "", marks: "" }
  ]);
  const [loading, setLoading] = useState(false); // ✅ Step 12

  const handleSubjectChange = (index, event) => {
    const values = [...subjects];
    values[index][event.target.name] = event.target.value;
    setSubjects(values);
  };

  const addSubject = () => {
    setSubjects([...subjects, { subject: "", marks: "" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true); // ✅ Start loading

    try {
      const response = await fetch("http://localhost:5000/create-exam", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ examName, subjects }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message || "Exam created successfully!");
        setExamName("");
        setSubjects([{ subject: "", marks: "" }]);
      } else {
        toast.error(data.message || "Failed to create exam!");
      }

    } catch (error) {
      toast.error("Server not responding!");
      console.error("Error:", error);
    } finally {
      setLoading(false); // ✅ Stop loading
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Create Exam
        </h2>

        {/* Exam Name */}
        <input
          type="text"
          placeholder="Exam Name"
          value={examName}
          onChange={(e) => setExamName(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          required
        />

        {/* Subjects */}
        {subjects.map((sub, index) => (
          <div key={index} className="mb-4">
            <input
              type="text"
              name="subject"
              placeholder="Subject Name"
              value={sub.subject}
              onChange={(e) => handleSubjectChange(index, e)}
              className="w-full p-2 border rounded mb-2"
              required
            />

            <input
              type="number"
              name="marks"
              placeholder="Marks"
              value={sub.marks}
              onChange={(e) => handleSubjectChange(index, e)}
              className="w-full p-2 border rounded"
              required
            />
          </div>
        ))}

        {/* Add Subject */}
        <button
          type="button"
          onClick={addSubject}
          className="w-full bg-blue-500 text-white py-2 rounded mb-3"
          disabled={loading}
        >
          Add Subject
        </button>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-500"
          }`}
        >
          {loading ? "Saving..." : "Save Exam"}
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default CreateExam;

