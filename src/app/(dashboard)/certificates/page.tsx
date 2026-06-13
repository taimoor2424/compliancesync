import Link from "next/link";
import { FileCheck } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDate, formatCurrency } from "@/lib/utils";

export default async function CertificatesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const remittancesWithCerts = await prisma.remittance.findMany({
    where: {
      userId: (session.user as { id: string }).id,
      certificates: { some: {} },
    },
    include: { certificates: true },
    orderBy: { transactionDate: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Certificates</h1>
        <p className="text-muted-foreground">
          Your stored FIRC certificates
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All certificates</CardTitle>
          <CardDescription>
            Click to view or download
          </CardDescription>
        </CardHeader>
        <CardContent>
          {remittancesWithCerts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileCheck className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">No certificates yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Add certificates from remittance details after receiving FIRC
              </p>
              <Link href="/remittances">
                <Button className="mt-4">View remittances</Button>
              </Link>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>UTR</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Certificate</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {remittancesWithCerts.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{formatDate(r.transactionDate)}</TableCell>
                    <TableCell className="font-mono text-sm">{r.utr}</TableCell>
                    <TableCell>{formatCurrency(Number(r.amountINR))}</TableCell>
                    <TableCell>
                      {r.certificates.map((c) => (
                        <a
                          key={c.id}
                          href={c.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {c.fileName ?? "Certificate"}
                        </a>
                      ))}
                    </TableCell>
                    <TableCell>
                      <Link href={`/remittances/${r.id}`}>
                        <Button variant="ghost" size="sm">
                          View details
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
  );
}
