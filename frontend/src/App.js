import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import ApproveStudents from "./components/admin/ApproveStudents";
import UploadMarks from "./components/admin/UploadMarks";
import MarksReport from "./components/admin/MarksReport";
import Profile from "./components/student/Profile";
import Marks from "./components/student/Marks";
import Result from "./components/student/Result";
import Subjects from "./components/student/Subjects";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./utils/PrivateRoute";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin Routes */}
          <Route element={<PrivateRoute role="admin" />}>
            <Route path="/admin/approve" element={<ApproveStudents />} />
            <Route path="/admin/upload-marks" element={<UploadMarks />} />
            <Route path="/admin/report" element={<MarksReport />} />
          </Route>

          {/* Student Routes */}
          <Route element={<PrivateRoute role="student" />}>
            <Route path="/student/profile" element={<Profile />} />
            <Route path="/student/marks" element={<Marks />} />
            <Route path="/student/result" element={<Result />} />
            <Route path="/student/subjects" element={<Subjects />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
