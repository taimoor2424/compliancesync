import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { REMITTANCE_STATUS } from "@/lib/validations/remittance";

export default async function RequestsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const remittances = await prisma.remittance.findMany({
    where: { userId: (session.user as { id: string }).id },
    include: { request: true },
    orderBy: { transactionDate: "desc" },
  });

  const pending = remittances.filter((r) => r.status === REMITTANCE_STATUS.recorded);
  const sent = remittances.filter((r) => r.status === REMITTANCE_STATUS.request_sent);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Requests</h1>
        <p className="text-muted-foreground">
          Track your FIRC request status
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pending</CardTitle>
            <CardDescription>
              Remittances awaiting bank request
            </CardDescription>
          </CardHeader>
          <CardContent>
            {pending.length === 0 ? (
              <p className="text-sm text-muted-foreground">No pending requests</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>UTR</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pending.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-mono text-sm">{r.utr}</TableCell>
                      <TableCell>{formatDate(r.transactionDate)}</TableCell>
                      <TableCell>
                        <Link href={`/remittances/${r.id}`}>
                          <Button variant="outline" size="sm">
                            Generate request
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sent</CardTitle>
            <CardDescription>
              Requests sent to bank
            </CardDescription>
          </CardHeader>
          <CardContent>
            {sent.length === 0 ? (
              <p className="text-sm text-muted-foreground">No requests sent yet</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>UTR</TableHead>
                    <TableHead>Sent at</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sent.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-mono text-sm">{r.utr}</TableCell>
                      <TableCell>
                        {r.request?.sentAt
                          ? formatDate(r.request.sentAt)
                          : "-"}
                      </TableCell>
                      <TableCell>
                        <Link href={`/remittances/${r.id}`}>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
