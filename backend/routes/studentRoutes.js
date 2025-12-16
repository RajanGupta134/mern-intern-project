import express from "express";
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  getMyProfile,
  updateMyProfile
} from "../controllers/studentController.js";
import { authentication } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Admin dashboard APIs
router.get("/", authentication, authorize("admin"), getAllStudents);   // GET    /api/students
router.post("/", authentication, authorize("admin"), createStudent);   // POST   /api/students
router.put("/:id", authentication, authorize("admin"), updateStudent); // PUT    /api/students/:id
router.delete(
  "/:id",
  authentication,
  authorize("admin"),
  deleteStudent
); // DELETE /api/students/:id

// Student dashboard APIs (self profile)
router.get(
  "/me/profile",
  authentication,
  authorize("student"),
  getMyProfile
); // GET  /api/students/me/profile

router.put(
  "/me/profile",
  authentication,
  authorize("student"),
  updateMyProfile
); // PUT  /api/students/me/profile

export default router;
