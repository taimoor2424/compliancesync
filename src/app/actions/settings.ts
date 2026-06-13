"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { userSettingsSchema } from "@/lib/validations/user";
import type { UserSettingsValues } from "@/lib/validations/user";

export async function updateUserSettings(data: UserSettingsValues) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { error: "Unauthorized" };

  const parsed = userSettingsSchema.safeParse(data);
  if (!parsed.success) {
    return { error: "Invalid data" };
  }

  await prisma.user.update({
    where: { id: (session.user as { id: string }).id },
    data: {
      bankName: parsed.data.bankName || null,
      forexEmail: parsed.data.forexEmail || null,
      branch: parsed.data.branch || null,
      defaultPurposeCode: parsed.data.defaultPurposeCode || null,
    },
  });

  revalidatePath("/settings");
  return { success: true };
}
