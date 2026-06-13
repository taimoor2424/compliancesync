import Link from "next/link";
import { Plus, Wallet, FileCheck, Send } from "lucide-react";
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
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { REMITTANCE_STATUS } from "@/lib/validations/remittance";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const userId = (session.user as { id?: string }).id;
  if (!userId) return null;

  const [remittances, stats] = await Promise.all([
    prisma.remittance.findMany({
      where: { userId },
      orderBy: { transactionDate: "desc" },
      take: 5,
      include: { request: true },
    }),
    prisma.remittance.groupBy({
      by: ["status"],
      where: { userId },
      _count: true,
    }),
  ]);

  const pendingRequests =
    stats.find((s) => s.status === REMITTANCE_STATUS.recorded)?._count ?? 0;
  const certificatesThisMonth = await prisma.remittance.count({
    where: {
      userId,
      status: REMITTANCE_STATUS.certificate_received,
      updatedAt: {
        gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      },
    },
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Welcome back, {session.user.name?.split(" ")[0] ?? "there"}
          </h1>
          <p className="text-muted-foreground">
            Manage your FIRC requests and certificates
          </p>
        </div>
        <Link href="/remittances/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add remittance
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending requests
            </CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingRequests}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting bank request
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Certificates this month
            </CardTitle>
            <FileCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{certificatesThisMonth}</div>
            <p className="text-xs text-muted-foreground">Received this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total remittances</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{remittances.length}+</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent remittances</CardTitle>
          <CardDescription>Your latest remittance records</CardDescription>
        </CardHeader>
        <CardContent>
          {remittances.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Wallet className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">No remittances yet</p>
              <Link href="/remittances/new">
                <Button className="mt-4">Add your first remittance</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {remittances.map((r) => (
                <Link
                  key={r.id}
                  href={`/remittances/${r.id}`}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                >
                  <div>
                    <p className="font-medium">
                      {r.utr} • {r.senderName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(r.transactionDate)} •{" "}
                      {formatCurrency(Number(r.amountINR))}
                    </p>
                  </div>
                  <Badge
                    variant={
                      r.status === REMITTANCE_STATUS.certificate_received
                        ? "success"
                        : r.status === REMITTANCE_STATUS.request_sent
                          ? "warning"
                          : "secondary"
                    }
                  >
                    {r.status.replace("_", " ")}
                  </Badge>
                </Link>
              ))}
              <Link href="/remittances" className="block">
                <Button variant="outline" className="w-full">
                  View all remittances
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
