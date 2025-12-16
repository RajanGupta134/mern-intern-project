
import User from "../models/User.js";
import Student from "../models/Student.js";

export const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    console.log("name", name);

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }
    console.log("existing", existing);

    const user = await User.create({
      name,
      email,
      password,
      role: role === "admin" ? "admin" : "student"
    });

    console.log("user", user);
    let studentProfile = null;
    if (user.role === "student") {
      studentProfile = await Student.create({
        user: user._id,
        name: user.name,
        email: user.email,
        course: "MERN Bootcamp"
      });
    }

      res.status(201).json({
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        student: studentProfile
      });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ email }).select("+password");
    console.log("password",password);
    
  console.log("user", user);
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user._id, user.role);

    res.json({
      user,
      token
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
export const getMe = async (req, res) => {
  res.json(req.user);
};
export const logout = async (req, res) => {
  try {
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ message: "Server error" });
  }
};