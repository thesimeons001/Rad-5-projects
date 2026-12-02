import { Router } from "express";
import {
    studentSchema,
    updateStudentSchema
} from "../schemas/studentSchema.js";

import { validateStudent } from "../middleware/validateStudent.js";
import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from "../Controllers/studentController.js";

const router = Router();
 
router.post("/", createStudent);
router.get("/", getStudents);
router.get("/:id", getStudentById);
router.patch("/:id", updateStudent);
router.delete("/:id", deleteStudent);
router.post("/", validateStudent(studentSchema), createStudent);

router.get("/", getStudents);

router.get("/:id", getStudentById);

router.patch("/:id", validateStudent(updateStudentSchema), updateStudent);

router.delete("/:id", deleteStudent);
export default router;