import { Routes, Route, Link } from "react-router-dom";
import CreateExam from "./CreateExam";
import ViewExams from "./ViewExams";

function App() {
  return (
    <div>
      <nav className="bg-blue-600 p-4 text-white flex justify-center gap-6">
        <Link to="/">Create Exam</Link>
        <Link to="/view">View Exams</Link>
      </nav>

      <Routes>
        <Route path="/" element={<CreateExam />} />
        <Route path="/view" element={<ViewExams />} />
      </Routes>
    </div>
  );
}

export default App;
