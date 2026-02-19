import { Routes, Route, NavLink } from "react-router-dom";
import CreateExam from "./CreateExam";
import ViewExams from "./ViewExams";

function App() {
  return (
    <div style={styles.appContainer}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navLinks}>
          <NavLink
            to="/"
            style={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
          >
            Create Exam
          </NavLink>

          <NavLink
            to="/view"
            style={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
          >
            View Exams
          </NavLink>
        </div>
      </nav>

      {/* Page Content */}
      <div style={styles.content}>
        <Routes>
          <Route path="/" element={<CreateExam />} />
          <Route path="/view" element={<ViewExams />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

const styles = {
  appContainer: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #4e73df, #9b59b6)",
    display: "flex",
    flexDirection: "column"
  },

  navbar: {
    display: "flex",
    justifyContent: "center",
    padding: "20px 0"
  },

  navLinks: {
    display: "flex",
    gap: "40px",
    background: "rgba(255,255,255,0.15)",
    padding: "12px 40px",
    borderRadius: "50px",
    backdropFilter: "blur(10px)"
  },

  link: {
    textDecoration: "none",
    color: "white",
    fontSize: "18px",
    fontWeight: "600",
    padding: "8px 18px",
    borderRadius: "25px",
    transition: "0.3s ease"
  },

  activeLink: {
    textDecoration: "none",
    background: "white",
    color: "#4e73df",
    fontSize: "18px",
    fontWeight: "600",
    padding: "8px 18px",
    borderRadius: "25px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
  },

  content: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }
};
