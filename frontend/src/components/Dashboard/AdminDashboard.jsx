import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    userId: "",
    name: "",
    email: "",
    course: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchStudents = async () => {
    try {
      const res = await api.get("/students");
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setForm({
      userId: student.user?._id || "",
      name: student.name,
      email: student.email,
      course: student.course
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({ userId: "", name: "", email: "", course: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingId) {
        await api.put(`/students/${editingId}`, form);
      } else {
        await api.post("/students", form);
      }
      await fetchStudents();
      handleCancelEdit();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await api.delete(`/students/${id}`);
      setStudents((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-blue-600 font-semibold text-sm">MB</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                MERN Bootcamp
              </p>
              <p className="text-xs text-slate-500">
                Admin dashboard · Students
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {user && (
              <div className="flex flex-col items-end">
                <span className="text-sm font-medium text-slate-900">
                  {user.name}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 capitalize">
                  {user.role}
                </span>
              </div>
            )}
            <button
              onClick={logout}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-slate-900">
            Admin Dashboard
          </h2>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
            Manage students
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Form */}
          <div className="bg-white rounded-xl shadow-sm p-5 border border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              {editingId ? "Edit student" : "Add new student"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label
                  className="block text-sm font-medium text-slate-700 mb-1"
                  htmlFor="userId"
                >
                  User ID (Mongo ObjectId)
                </label>
                <input
                  id="userId"
                  name="userId"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Optional if already linked"
                  value={form.userId}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-slate-700 mb-1"
                  htmlFor="name"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-slate-700 mb-1"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-slate-700 mb-1"
                  htmlFor="course"
                >
                  Course
                </label>
                <input
                  id="course"
                  name="course"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="MERN Bootcamp"
                  value={form.course}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
                  disabled={loading}
                >
                  {loading
                    ? "Saving..."
                    : editingId
                    ? "Update student"
                    : "Add student"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="w-full py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List */}
          <div className="bg-white rounded-xl shadow-sm p-5 border border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              Students
            </h3>
            <div className="space-y-2 max-h-[420px] overflow-y-auto">
              {students.length === 0 && (
                <p className="text-xs text-slate-500">
                  No students found. Add one using the form.
                </p>
              )}
              {students.map((s) => (
                <div
                  key={s._id}
                  className="flex items-start justify-between gap-3 border border-slate-100 rounded-lg px-3 py-2.5"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {s.name}
                    </p>
                    <p className="text-xs text-slate-500">{s.email}</p>
                    <p className="text-xs text-blue-700 mt-1">
                      {s.course}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      className="text-xs px-2 py-1 rounded-md bg-blue-50 text-blue-700"
                      onClick={() => handleEdit(s)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-xs px-2 py-1 rounded-md bg-red-50 text-red-600"
                      onClick={() => handleDelete(s._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
