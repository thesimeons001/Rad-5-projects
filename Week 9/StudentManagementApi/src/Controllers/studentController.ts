import type { Request, Response } from "express";
import Student from "../models/Student.js";

// CREATE STUDENT
export const createStudent = async (req: Request, res: Response) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      message: "Student registered successfully",
      student,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to register student",
      error,
    });
  }
};

// GET ALL STUDENTS
export const getStudents = async (_req: Request, res: Response) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      message: "Students retrieved successfully",
      count: students.length,
      students,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve students",
      error,
    });
  }
};

// GET ONE STUDENT
export const getStudentById = async (req: Request, res: Response) => {               
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      res.status(404).json({ message: "Student not found" });
      return;
    }

    res.status(200).json({ student });
  } catch (error) {
    res.status(400).json({ message: "Invalid student ID" });
  }
};

// UPDATE STUDENT
export const updateStudent = async (req: Request, res: Response) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      res.status(404).json({ message: "Student not found" });
      return;
    }

    res.status(200).json({
      message: "Student updated successfully",
      student,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update student",
      error,
    });
  }
};

// DELETE STUDENT
export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      res.status(404).json({ message: "Student not found" });
      return;
    }

    res.status(200).json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete student",
      error,
    });
  }
};