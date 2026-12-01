import * as z from "zod";

export const loginUserSchema = z.object({
    email:z.email(),
    password:z.string().min(1,"Password is required").max(72,"Password must be at most 72 characters")
})