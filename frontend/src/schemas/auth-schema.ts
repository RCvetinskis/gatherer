import { z } from "zod";

export const signupSchema = z.object({
  email: z.email("Invalid email"),
  username: z.string().min(3, "Username too short"),
  password: z.string().min(8, "Password must be 8 characters"),
});

export type SignupForm = z.infer<typeof signupSchema>;

export const signInSchema = z.object({
  email: z.email("Invalid email"),
  password: z.string().min(8, "Password must be 8 characters"),
});

export type SignInForm = z.infer<typeof signInSchema>;
