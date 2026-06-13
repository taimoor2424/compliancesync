"use client";

import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { REMITTANCE_STATUS } from "@/lib/validations/remittance";
import type { Remittance } from "@prisma/client";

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

export function RemittanceTable({
  remittances,
}: {
  remittances: Remittance[];
}) {
  const router = useRouter();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead>UTR</TableHead>
          <TableHead>Sender</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Purpose</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {remittances.map((r) => (
          <TableRow
            key={r.id}
            className="cursor-pointer"
            onClick={() => router.push(`/remittances/${r.id}`)}
          >
            <TableCell>{formatDate(r.transactionDate)}</TableCell>
            <TableCell className="font-mono text-sm">{r.utr}</TableCell>
            <TableCell>{r.senderName}</TableCell>
            <TableCell>{formatCurrency(Number(r.amountINR))}</TableCell>
            <TableCell>{r.purposeCode}</TableCell>
            <TableCell>{statusBadge(r.status)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
