import React from "react";
import ProtectedRoute from "../components/ProtectedRoute";
import StudentDashboard from "../components/Dashboard/StudentDashboard";

const StudentPage = () => {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <StudentDashboard />
    </ProtectedRoute>
  );
};

export default StudentPage;
