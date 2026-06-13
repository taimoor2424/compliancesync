"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { REMITTANCE_STATUS } from "@/lib/validations/remittance";

export async function markRequestSent(remittanceId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { error: "Unauthorized" };

  const remittance = await prisma.remittance.findFirst({
    where: {
      id: remittanceId,
      userId: (session.user as { id: string }).id,
    },
  });

  if (!remittance) return { error: "Remittance not found" };

  await prisma.$transaction([
    prisma.request.upsert({
      where: { remittanceId },
      create: {
        remittanceId,
        sentAt: new Date(),
      },
      update: { sentAt: new Date() },
    }),
    prisma.remittance.update({
      where: { id: remittanceId },
      data: { status: REMITTANCE_STATUS.request_sent },
    }),
  ]);

  revalidatePath("/dashboard");
  revalidatePath("/remittances");
  revalidatePath(`/remittances/${remittanceId}`);
  revalidatePath("/requests");
  return { success: true };
}
