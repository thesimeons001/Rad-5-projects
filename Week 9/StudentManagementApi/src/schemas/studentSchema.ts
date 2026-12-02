import { z } from "zod";

export const studentSchema = z.object({
    firstName: z.string().trim().min(2, "First name is required"),

    lastName: z.string().trim().min(2, "Last name is required"),

    email: z.string().trim().email("Enter a valid email"),

    age: z.number().int().min(1).max(100),

    gender: z.enum(["male", "female"]),

    course: z.string().trim().min(2, "Course is required"),

    registrationNumber: z.string().trim().min(2, "Registration number is required")
});

export const updateStudentSchema = studentSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    {
        message: "Provide at least one field to update"
    }
);