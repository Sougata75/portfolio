import { file, z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const ProjectPayloadSchema = z.object({
  title: z.string().min(1, "Project title is required"),
  overview: z.string(),
  problem_statement: z.string(),
  decision: z.string(),
  key_features: z.string(),
  implements: z.string(),
  outcome: z.string(),
  git_url: z.string(),
  live_url: z.string(),
  stack: z.string(),
  preview: z
    .any()
    .refine((files) => !files || files?.[0]?.size <= MAX_FILE_SIZE, "Max size is 5MB"),
  isPublic: z.boolean(),
  isProduction: z.boolean(),
});
