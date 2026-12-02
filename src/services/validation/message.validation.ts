import {z} from "zod";

export const MessageSendSchema = z.object({   
  name: z.string().min(3,"Name is required"),
  email: z.string().min(3,"Email is required"),
  subject: z.string().min(1,"Subject is required"),
  message: z.string().min(1,"Please write somthing"),
})