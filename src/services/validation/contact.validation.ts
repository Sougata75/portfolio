import { z } from "zod";

export const ContactSchema = z.object({
  email: z.string(),
  contactNumber: z.string(),
  linkedin: z.string(),
  github: z.string(),
  twiter: z.string(),
  discord: z.string(),
});
