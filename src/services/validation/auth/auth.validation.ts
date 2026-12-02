import {z} from "zod";

export const LoginSchema = z.object({
    email: z.string().min(3,"Email is required"),
    password: z.string().min(6,"Please enter your password"),
})