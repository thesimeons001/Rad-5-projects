import { Router } from "express";

import {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../Controllers/studentController.js";

import {
    studentSchema,
    updateStudentSchema
} from "../schemas/studentSchema.js";

import { validateStudent } from "../middleware/validateStudent.js";
import { authenticate } from "../middleware/authenticate.js";
import { authorize } from "../middleware/authorize.role.js";

const router = Router();

// Create student
router.post(
    "/",
    authenticate,
    authorize("admin", "teacher"),
    validateStudent(studentSchema),
    createStudent
);

// Get all students
router.get(
    "/",
    authenticate,
    authorize("admin", "teacher"),
    getStudents
);

// Get student by ID
router.get(
    "/:id",
    authenticate,
    authorize("admin", "teacher"),
    getStudentById
);

// Update student
router.patch(
    "/:id",
    authenticate,
    authorize("admin", "teacher"),
    validateStudent(updateStudentSchema),
    updateStudent
);

// Delete student
router.delete(
    "/:id",
    authenticate,
    authorize("admin"),
    deleteStudent
);

export default router;