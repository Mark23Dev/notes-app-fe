import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/Login";
import NotesPage from "./pages/NotesPage";
import RegisterPage from "./pages/Register";
import useAuthStore from "./store/useAuthStore";

function App() {
  const { user } = useAuthStore();

  return (
    <Router>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <RegisterPage />} />
        <Route path="/" element={user ? <NotesPage /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
