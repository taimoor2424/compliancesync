"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { REMITTANCE_STATUS } from "@/lib/validations/remittance";

export async function addCertificate(
  remittanceId: string,
  fileUrl: string,
  fileName?: string
) {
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
    prisma.certificate.create({
      data: {
        remittanceId,
        fileUrl,
        fileName: fileName ?? "Certificate",
      },
    }),
    prisma.remittance.update({
      where: { id: remittanceId },
      data: { status: REMITTANCE_STATUS.certificate_received },
    }),
  ]);

  revalidatePath("/dashboard");
  revalidatePath("/remittances");
  revalidatePath(`/remittances/${remittanceId}`);
  revalidatePath("/certificates");
  return { success: true };
}
