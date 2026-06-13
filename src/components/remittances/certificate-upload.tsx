"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addCertificate } from "@/app/actions/certificate";
import { useToast } from "@/hooks/use-toast";

interface CertificateUploadProps {
  remittanceId: string;
}

export function CertificateUpload({ remittanceId }: CertificateUploadProps) {
  const [url, setUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    const result = await addCertificate(remittanceId, url.trim(), fileName.trim() || undefined);
    setLoading(false);
    if (result?.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Certificate added",
        description: "FIRC certificate has been linked.",
        variant: "success",
      });
      setUrl("");
      setFileName("");
      router.refresh();
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add certificate</CardTitle>
        <CardDescription>
          Link your FIRC certificate (paste URL from Google Drive, Dropbox, etc.)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">Certificate URL</Label>
            <Input
              id="url"
              type="url"
              placeholder="https://..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fileName">File name (optional)</Label>
            <Input
              id="fileName"
              placeholder="FIRC-UTR-xxx.pdf"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={loading || !url.trim()}>
            <Upload className="mr-2 h-4 w-4" />
            Add certificate
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
