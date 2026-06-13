import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { REMITTANCE_STATUS } from "@/lib/validations/remittance";
import { RequestActions } from "@/components/remittances/request-actions";
import { CertificateUpload } from "@/components/remittances/certificate-upload";

function statusBadge(status: string) {
  switch (status) {
    case REMITTANCE_STATUS.certificate_received:
      return <Badge variant="success">Certificate received</Badge>;
    case REMITTANCE_STATUS.request_sent:
      return <Badge variant="warning">Request sent</Badge>;
    default:
      return <Badge variant="secondary">Recorded</Badge>;
  }
}

export default async function RemittanceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const { id } = await params;

  const remittance = await prisma.remittance.findFirst({
    where: {
      id,
      userId: (session.user as { id: string }).id,
    },
    include: { request: true, certificates: true },
  });

  if (!remittance) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/remittances">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">
            {remittance.utr}
          </h1>
          <p className="text-muted-foreground">
            {formatDate(remittance.transactionDate)} • {remittance.senderName}
          </p>
        </div>
        {statusBadge(remittance.status)}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Remittance details</CardTitle>
            <CardDescription>Transaction information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <span className="text-sm text-muted-foreground">UTR</span>
              <p className="font-mono">{remittance.utr}</p>
            </div>
            <div className="grid gap-2">
              <span className="text-sm text-muted-foreground">Date</span>
              <p>{formatDate(remittance.transactionDate)}</p>
            </div>
            <div className="grid gap-2">
              <span className="text-sm text-muted-foreground">Amount</span>
              <p>
                {formatCurrency(Number(remittance.amountFCY), remittance.currencyCode)}{" "}
                = {formatCurrency(Number(remittance.amountINR))}
              </p>
            </div>
            <div className="grid gap-2">
              <span className="text-sm text-muted-foreground">Purpose code</span>
              <p>{remittance.purposeCode}</p>
            </div>
            <div className="grid gap-2">
              <span className="text-sm text-muted-foreground">Sender</span>
              <p>
                {remittance.senderName}
                {remittance.senderEmail && ` (${remittance.senderEmail})`}
              </p>
            </div>
            {remittance.invoiceRef && (
              <div className="grid gap-2">
                <span className="text-sm text-muted-foreground">Invoice ref</span>
                <p>{remittance.invoiceRef}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <RequestActions remittance={remittance} />
          {remittance.status !== REMITTANCE_STATUS.certificate_received && (
            <CertificateUpload remittanceId={remittance.id} />
          )}
        </div>
      </div>

      {remittance.certificates.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Certificates</CardTitle>
            <CardDescription>Stored FIRC documents</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {remittance.certificates.map((c) => (
                <li key={c.id}>
                  <a
                    href={c.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {c.fileName ?? "Certificate"}
                  </a>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
