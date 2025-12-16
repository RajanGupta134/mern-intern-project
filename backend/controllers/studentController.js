import Student from "../models/Student.js";

// Admin: GET /api/students
export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate("user", "name email role");
    res.json(students);
  } catch (error) {
    console.error("Get all students error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: POST /api/students
export const createStudent = async (req, res) => {
  try {
    const { userId, name, email, course, enrollmentDate } = req.body;

    if (!userId || !name || !email || !course) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const student = await Student.create({
      user: userId,
      name,
      email,
      course,
      enrollmentDate: enrollmentDate || Date.now()
    });

    res.status(201).json(student);
  } catch (error) {
    console.error("Create student error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: PUT /api/students/:id
export const updateStudent = async (req, res) => {
  try {
    const { name, email, course, enrollmentDate } = req.body;

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (name) student.name = name;
    if (email) student.email = email;
    if (course) student.course = course;
    if (enrollmentDate) student.enrollmentDate = enrollmentDate;

    const updated = await student.save();
    res.json(updated);
  } catch (error) {
    console.error("Update student error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: DELETE /api/students/:id
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    await student.deleteOne();
    res.json({ message: "Student removed" });
  } catch (error) {
    console.error("Delete student error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Student: GET /api/students/me/profile
export const getMyProfile = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id });
    if (!student) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.json(student);
  } catch (error) {
    console.error("Get my profile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Student: PUT /api/students/me/profile
export const updateMyProfile = async (req, res) => {
  try {
    const { name, email, course } = req.body;

    const student = await Student.findOne({ user: req.user._id });
    if (!student) {
      return res.status(404).json({ message: "Profile not found" });
    }

    if (name) student.name = name;
    if (email) student.email = email;
    if (course) student.course = course;

    const updated = await student.save();
    res.json(updated);
  } catch (error) {
    console.error("Update my profile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
