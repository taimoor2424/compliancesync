"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSettingsSchema } from "@/lib/validations/user";
import type { UserSettingsValues } from "@/lib/validations/user";
import { updateUserSettings } from "@/app/actions/settings";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PURPOSE_CODES } from "@/lib/validations/remittance";
import { useToast } from "@/hooks/use-toast";

interface SettingsFormProps {
  defaultValues: UserSettingsValues & { bankName?: string; forexEmail?: string; branch?: string; defaultPurposeCode?: string };
}

export function SettingsForm({ defaultValues }: SettingsFormProps) {
  const { toast } = useToast();
  const form = useForm<UserSettingsValues>({
    resolver: zodResolver(userSettingsSchema),
    defaultValues: {
      bankName: defaultValues.bankName ?? "",
      forexEmail: defaultValues.forexEmail ?? "",
      branch: defaultValues.branch ?? "",
      defaultPurposeCode: defaultValues.defaultPurposeCode ?? "",
    },
  });

  async function onSubmit(data: UserSettingsValues) {
    const result = await updateUserSettings(data);
    if (result?.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Settings saved",
        variant: "success",
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="bankName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bank name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. HDFC Bank" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="forexEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Forex team email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="forex@bank.com"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="branch"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Branch (optional)</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Main Branch" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="defaultPurposeCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Default purpose code</FormLabel>
              <Select
                onValueChange={field.onChange}
                value={field.value || undefined}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select default" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {PURPOSE_CODES.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Saving..." : "Save settings"}
        </Button>
      </form>
    </Form>
  );
}
