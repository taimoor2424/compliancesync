"use client";

import { useState } from "react";
import { Copy, Check, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { buildFIRCRequestEmail } from "@/lib/email-template";
import { markRequestSent } from "@/app/actions/request";
import { useToast } from "@/hooks/use-toast";
import { REMITTANCE_STATUS } from "@/lib/validations/remittance";
import type { Remittance, Request } from "@prisma/client";

interface RequestActionsProps {
  remittance: Remittance & { request: Request | null };
}

export function RequestActions({ remittance }: RequestActionsProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const { subject, body } = buildFIRCRequestEmail(remittance);
  const fullEmail = `Subject: ${subject}\n\n${body}`;
  const hasRequestBeenSent = remittance.request?.sentAt != null;

  async function handleCopy() {
    await navigator.clipboard.writeText(fullEmail);
    setCopied(true);
    toast({
      title: "Copied to clipboard",
      description: "Email template copied. Paste it in your email client.",
      variant: "success",
    });
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleMarkSent() {
    setLoading(true);
    const result = await markRequestSent(remittance.id);
    setLoading(false);
    if (result?.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Marked as sent",
        description: "Request status updated.",
        variant: "success",
      });
      setOpen(false);
    }
  }

  if (remittance.status === REMITTANCE_STATUS.certificate_received) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Request FIRC</CardTitle>
        <CardDescription>
          Generate an email template to send to your bank&apos;s forex team
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="w-full">
              <Send className="mr-2 h-4 w-4" />
              {hasRequestBeenSent ? "View email template" : "Generate request email"}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[80vh] max-w-2xl overflow-y-auto">
            <DialogHeader>
              <DialogTitle>FIRC Request Email</DialogTitle>
              <DialogDescription>
                Copy this email and send it to your bank&apos;s forex team
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <pre className="rounded-md border bg-muted p-4 text-sm whitespace-pre-wrap font-sans">
                {fullEmail}
              </pre>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleCopy}
                  className="flex-1"
                >
                  {copied ? (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy to clipboard
                    </>
                  )}
                </Button>
                {!hasRequestBeenSent && (
                  <Button
                    onClick={handleMarkSent}
                    disabled={loading}
                  >
                    Mark as sent
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
