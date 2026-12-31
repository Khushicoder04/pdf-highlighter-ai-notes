
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";
import Reader from "./pages/Reader";
import AINotes from "./pages/AINotes";
import AIChat from "./pages/AIChat";
import Flashcards from "./pages/Flashcards";
import Highlights from "./pages/Highlights";
import Bookmarks from "./pages/Bookmarks";
import History from "./pages/History";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/*" element={
        <div className="app-shell">
          <Sidebar />
          <div className="main-area">
            <Navbar />
            <main className="page-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/documents" element={<Documents />} />
                <Route path="/reader/:id" element={<Reader />} />
                <Route path="/notes" element={<AINotes />} />
                <Route path="/chat" element={<AIChat />} />
                <Route path="/flashcards" element={<Flashcards />} />
                <Route path="/highlights" element={<Highlights />} />
                <Route path="/bookmarks" element={<Bookmarks />} />
                <Route path="/history" element={<History />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      } />
    </Routes>
  );
}

export default App;
