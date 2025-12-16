import React from "react";
import ProtectedRoute from "../components/ProtectedRoute";
import AdminDashboard from "../components/Dashboard/AdminDashboard";

const AdminPage = () => {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminDashboard />
    </ProtectedRoute>
  );
};

export default AdminPage;
