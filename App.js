 import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import UsersTable from "./components/UserTable";
function App() {
  return (
    <Router>
      <Routes>
        {/* Login Page */}
        <Route path="/" element={<LoginPage />} />

        {/* Register Page (also used for Edit User form) */}
        <Route path="/register" element={<RegisterPage />} />

        {/* Dashboard Page */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Users Table Page */}
        <Route path="/users" element={<UsersTable />} />
      </Routes>
    </Router>
  );
}

export default App;
