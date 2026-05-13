"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { z } from "zod";
import { businessSchema } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from "@/components/ui/select";

type FormData = z.infer<typeof businessSchema>;

const STEPS = [
  { title: "Company", fields: ["companyName", "businessType", "annualTurnover"] as const },
  { title: "Compliance", fields: ["gstNumber", "panNumber"] as const },
  { title: "Address & contact", fields: ["addressLine", "city", "state", "pincode", "contactPhone"] as const },
];

export function BusinessForm({ defaultValues }: { defaultValues?: Partial<FormData> }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const form = useForm<FormData>({
    resolver: zodResolver(businessSchema),
    defaultValues: defaultValues as FormData,
  });
  const { register, handleSubmit, trigger, formState: { errors }, setValue, watch } = form;

  async function next() {
    const ok = await trigger(STEPS[step].fields as any);
    if (ok) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  async function onSubmit(data: FormData) {
    setSaving(true);
    const res = await fetch("/api/businesses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaving(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      toast.error(j.error ?? "Failed to save");
      return;
    }
    toast.success("Business profile saved");
    router.push("/dashboard");
    router.refresh();
  }

  const progress = ((step + 1) / STEPS.length) * 100;
  const businessType = watch("businessType");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Business profile</CardTitle>
        <CardDescription>Step {step + 1} of {STEPS.length} — {STEPS[step].title}</CardDescription>
        <div className="pt-2"><Progress value={progress} /></div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {step === 0 && (
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Company name" error={errors.companyName?.message}>
                <Input {...register("companyName")} />
              </Field>
              <Field label="Business type" error={errors.businessType?.message}>
                <Select
                  value={businessType}
                  onValueChange={(v) => setValue("businessType", v as any, { shouldValidate: true })}
                >
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PROPRIETORSHIP">Proprietorship</SelectItem>
                    <SelectItem value="PARTNERSHIP">Partnership</SelectItem>
                    <SelectItem value="LLP">LLP</SelectItem>
                    <SelectItem value="PRIVATE_LIMITED">Private Limited</SelectItem>
                    <SelectItem value="PUBLIC_LIMITED">Public Limited</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Annual turnover (INR)" error={errors.annualTurnover?.message}>
                <Input type="number" {...register("annualTurnover")} />
              </Field>
            </div>
          )}
          {step === 1 && (
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="GST number" error={errors.gstNumber?.message}>
                <Input {...register("gstNumber")} placeholder="22AAAAA0000A1Z5" />
              </Field>
              <Field label="PAN number" error={errors.panNumber?.message}>
                <Input {...register("panNumber")} placeholder="AAAAA0000A" />
              </Field>
            </div>
          )}
          {step === 2 && (
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Address line" error={errors.addressLine?.message} className="md:col-span-2">
                <Input {...register("addressLine")} />
              </Field>
              <Field label="City" error={errors.city?.message}>
                <Input {...register("city")} />
              </Field>
              <Field label="State" error={errors.state?.message}>
                <Input {...register("state")} />
              </Field>
              <Field label="Pincode" error={errors.pincode?.message}>
                <Input {...register("pincode")} />
              </Field>
              <Field label="Contact phone" error={errors.contactPhone?.message}>
                <Input {...register("contactPhone")} placeholder="9876543210" />
              </Field>
            </div>
          )}

          <div className="flex justify-between pt-2">
            <Button type="button" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              Back
            </Button>
            {step < STEPS.length - 1 ? (
              <Button type="button" onClick={next}>Continue</Button>
            ) : (
              <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save profile"}</Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function Field({
  label, error, children, className,
}: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`space-y-2 ${className ?? ""}`}>
      <Label>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
