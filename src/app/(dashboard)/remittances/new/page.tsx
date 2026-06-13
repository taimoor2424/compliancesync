import { RemittanceForm } from "@/components/remittances/remittance-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function NewRemittancePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Add remittance</h1>
        <p className="text-muted-foreground">
          Record a foreign inward remittance for FIRC request
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Remittance details</CardTitle>
          <CardDescription>
            Enter the transaction details. Request FIRC within 30 days of
            payment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RemittanceForm />
        </CardContent>
      </Card>
    </div>
  );
}
