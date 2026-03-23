import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import CreateResume from "./pages/CreateResume";
import ViewResume from "./pages/ViewResume";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import SelectType from "./pages/SelectType";
import Navbar from "./components/Navbar";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [resumeType, setResumeType] = useState(null);

  return (
    <BrowserRouter>
      <Navbar
        isAuthenticated={isAuthenticated}
        setIsAuthenticated={setIsAuthenticated}
        resumeType={resumeType}
      />

      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={!isAuthenticated ? <Login setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/select-type" />}
        />
        <Route
          path="/signup"
          element={!isAuthenticated ? <Signup /> : <Navigate to="/select-type" />}
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={isAuthenticated ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/select-type"
          element={isAuthenticated ? <SelectType setResumeType={setResumeType} /> : <Navigate to="/login" />}
        />
        <Route
          path="/create"
          element={isAuthenticated ? (resumeType ? <CreateResume resumeType={resumeType} /> : <Navigate to="/select-type" />) : <Navigate to="/login" />}
        />
        <Route
          path="/resume"
          element={isAuthenticated ? (resumeType ? <ViewResume /> : <Navigate to="/select-type" />) : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
