import z from "zod";

export const skillQuerySchema = z.object({
    page: z.coerce
        .number()
        .int("Page must be an Integer")
        .min(1, "Page must be at least 1")
        .default(1),
    limit: z.coerce
        .number()
        .int("Limit must be an integer")
        .min(1, "Limit must be at least 1")
        .max(100, "Limit cannot be exceed 100")
        .default(1),
    level: z.enum(["beginner", "intermediate", "advanced"]).optional(),
    search: z.string().trim().optional(),
    sort: z.enum(["name", "-name", "created", "-created"]).default("-created")
})