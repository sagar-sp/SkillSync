import z from "zod";

export const skillSchema = z.object({
    name: z.string().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
    description: z.string().optional(),
    level: z.enum(["beginner", "intermediate", "advanced"], {
        errorMap: () => ({ message: "level is required" })
    }),
})