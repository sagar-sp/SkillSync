import z from "zod";

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid id format");

export const createBookingSchema = z.object({
    skill: objectId,
    student: objectId.optional(),
    scheduledFor: z.coerce
        .date()
        .refine((d) => d > new Date(), "Booking date must be in the future"),
});