import * as z from "zod";


export const SignUpUserSchema = z.object({
    email:z.email(),
    username:z.string().min(3,"Username must be at least 3 characters").max(30 , "Username must be at most 30 characters"),
    password:z.string().min(8,"Password must be at least 8 characters").max(72,"Password must be at most 72 characters")
})