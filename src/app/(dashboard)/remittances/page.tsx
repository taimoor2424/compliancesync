import Link from "next/link";
import { Plus } from "lucide-react";
import { RemittanceTable } from "@/components/remittances/remittance-table";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
export default async function RemittancesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const remittances = await prisma.remittance.findMany({
    where: { userId: (session.user as { id: string }).id },
    orderBy: { transactionDate: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Remittances</h1>
          <p className="text-muted-foreground">
            Track your foreign inward remittances
          </p>
        </div>
        <Link href="/remittances/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add remittance
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All remittances</CardTitle>
          <CardDescription>
            Click a row to view details and generate request
          </CardDescription>
        </CardHeader>
        <CardContent>
          {remittances.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-muted-foreground">No remittances yet</p>
              <Link href="/remittances/new">
                <Button className="mt-4">Add your first remittance</Button>
              </Link>
            </div>
          ) : (
            <RemittanceTable remittances={remittances} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
