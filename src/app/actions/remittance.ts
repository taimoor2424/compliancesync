"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { remittanceSchema, REMITTANCE_STATUS } from "@/lib/validations/remittance";
import type { RemittanceFormValues } from "@/lib/validations/remittance";

export async function createRemittance(data: RemittanceFormValues) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const parsed = remittanceSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  await prisma.remittance.create({
    data: {
      userId: (session.user as { id: string }).id,
      utr: parsed.data.utr,
      transactionDate: parsed.data.transactionDate,
      amountFCY: parsed.data.amountFCY,
      amountINR: parsed.data.amountINR,
      currencyCode: parsed.data.currencyCode,
      purposeCode: parsed.data.purposeCode,
      senderName: parsed.data.senderName,
      senderEmail: parsed.data.senderEmail || undefined,
      invoiceRef: parsed.data.invoiceRef || undefined,
      status: REMITTANCE_STATUS.recorded,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/remittances");
  redirect("/remittances");
}

export async function updateRemittanceStatus(
  id: string,
  status: (typeof REMITTANCE_STATUS)[keyof typeof REMITTANCE_STATUS]
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  await prisma.remittance.updateMany({
    where: {
      id,
      userId: (session.user as { id: string }).id,
    },
    data: { status },
  });

  revalidatePath("/dashboard");
  revalidatePath("/remittances");
  revalidatePath(`/remittances/${id}`);
  revalidatePath("/requests");
}
