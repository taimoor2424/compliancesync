import type { Remittance } from "@prisma/client";
import { format } from "date-fns";

export function buildFIRCRequestEmail(
  remittance: Remittance,
  userForexEmail?: string | null
): { subject: string; body: string } {
  const subject = `FIRC Request - UTR ${remittance.utr}`;

  const body = `Dear Sir/Madam,

I request you to please issue a Foreign Inward Remittance Certificate (FIRC) for the following transaction:

Transaction Details:
- UTR Number: ${remittance.utr}
- Transaction Date: ${format(remittance.transactionDate, "dd MMM yyyy")}
- Amount (Foreign Currency): ${remittance.amountFCY} ${remittance.currencyCode}
- Amount (INR): ₹${Number(remittance.amountINR).toLocaleString("en-IN")}
- RBI Purpose Code: ${remittance.purposeCode}
- Remitter/Sender Name: ${remittance.senderName}
${remittance.senderEmail ? `- Remitter Email: ${remittance.senderEmail}` : ""}
${remittance.invoiceRef ? `- Invoice/Reference: ${remittance.invoiceRef}` : ""}

Please issue the e-FIRC/FIRC at your earliest convenience.

Thank you,
[Your Name]
[Your Account Number]`;

  return { subject, body };
}
