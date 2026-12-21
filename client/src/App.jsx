import { Link, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { FileText, LogIn, LogOut, UploadCloud } from "lucide-react";
import { useAuth } from "./context/AuthContext.jsx";
import Home from "./pages/Home.jsx";
import Auth from "./pages/Auth.jsx";
import "./styles.css";

export default function App() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand"><FileText size={24} /> PDF Library</Link>
        <nav>
          {user ? (
            <>
              <span className="welcome">Hi, {user.name}</span>
              <button className="button button-light" onClick={handleLogout}><LogOut size={16}/> Sign out</button>
            </>
          ) : (
            <Link className="button button-light" to="/signin"><LogIn size={16}/> Sign in</Link>
          )}
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={user ? <Navigate to="/" /> : <Auth mode="signin" />} />
          <Route path="/signup" element={user ? <Navigate to="/" /> : <Auth mode="signup" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <footer>PDF Library · Browse, read and download documents</footer>
    </div>
  );
}
