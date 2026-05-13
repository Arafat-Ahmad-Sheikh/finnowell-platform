"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type { z } from "zod";
import { loanSchema } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type FormData = z.infer<typeof loanSchema>;

export function LoanForm() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(loanSchema),
    defaultValues: { tenureMonths: 12, purpose: "WORKING_CAPITAL" },
  });

  async function onSubmit(data: FormData) {
    setSaving(true);
    const res = await fetch("/api/loans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaving(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      toast.error(j.error ?? "Failed to submit");
      return;
    }
    const { loan } = await res.json();
    toast.success("Application created");
    router.push(`/dashboard/loans/${loan.id}`);
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>New loan application</CardTitle>
        <CardDescription>Tell us how much you need and what it's for.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-2xl">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Loan amount (INR)</Label>
              <Input type="number" {...register("amount")} placeholder="500000" />
              {errors.amount && <p className="text-xs text-destructive">{errors.amount.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Tenure (months)</Label>
              <Input type="number" {...register("tenureMonths")} />
              {errors.tenureMonths && <p className="text-xs text-destructive">{errors.tenureMonths.message}</p>}
            </div>
          </div>
          <div className="space-y-2">
            <Label>Purpose</Label>
            <Select
              value={watch("purpose")}
              onValueChange={(v) => setValue("purpose", v as any, { shouldValidate: true })}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="WORKING_CAPITAL">Working capital</SelectItem>
                <SelectItem value="EQUIPMENT">Equipment</SelectItem>
                <SelectItem value="EXPANSION">Expansion</SelectItem>
                <SelectItem value="INVENTORY">Inventory</SelectItem>
                <SelectItem value="OTHER">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Notes (optional)</Label>
            <Textarea rows={4} {...register("notes")} />
          </div>
          <div className="pt-2">
            <Button type="submit" disabled={saving}>{saving ? "Submitting…" : "Submit application"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
