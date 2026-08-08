import * as z from 'zod';
import bcrypt from 'bcrypt';

export const createUserSchema = z.object({
    email: z.string()
        .email({ message: "Invalid email address" })
        .trim(),
    username: z.string()
        .min(2, { message: "Username must be at least 2 characters long" })
        .max(20, { message: "Username must be at most 20 characters long" })
        .trim(),
    password: z.string()
        .min(4, { message: "Password must be at least 4 characters long" }),
    rePassword: z.string()
}).refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
}).transform(async ({rePassword, ...data}) => {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    return {
        ...data,
        password: hashedPassword,
    }
})

export const loginUserSchema = z.object({
    email: z.string()
        .email({ message: "Invalid email address" })
        .trim(),
    password: z.string()
        .min(1, { message: "Password should not be empty" }),
})