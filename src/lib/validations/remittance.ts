import { z } from "zod";

export const remittanceSchema = z.object({
  utr: z.string().min(1, "UTR is required"),
  transactionDate: z.date({ required_error: "Transaction date is required" }),
  amountFCY: z.coerce.number().positive("Amount must be positive"),
  amountINR: z.coerce.number().positive("INR amount must be positive"),
  currencyCode: z.string().min(1, "Currency is required"),
  purposeCode: z.string().min(1, "Purpose code is required"),
  senderName: z.string().min(1, "Sender name is required"),
  senderEmail: z.string().email().optional().or(z.literal("")),
  invoiceRef: z.string().optional(),
});

export type RemittanceFormValues = z.infer<typeof remittanceSchema>;

export const REMITTANCE_STATUS = {
  recorded: "recorded",
  request_sent: "request_sent",
  certificate_received: "certificate_received",
} as const;

export const PURPOSE_CODES = [
  { value: "P0802", label: "P0802 - Software consultancy" },
  { value: "P0803", label: "P0803 - IT consultancy" },
  { value: "P0804", label: "P0804 - Professional services" },
  { value: "P0010", label: "P0010 - Business services" },
  { value: "P0007", label: "P0007 - Freelance/Contract work" },
  { value: "OTHER", label: "Other (specify in invoice)" },
] as const;
