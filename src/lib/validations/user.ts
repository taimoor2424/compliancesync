import { z } from "zod";

export const userSettingsSchema = z.object({
  bankName: z.string().optional(),
  forexEmail: z.string().email("Invalid email").optional().or(z.literal("")),
  branch: z.string().optional(),
  defaultPurposeCode: z.string().optional(),
});

export type UserSettingsValues = z.infer<typeof userSettingsSchema>;
