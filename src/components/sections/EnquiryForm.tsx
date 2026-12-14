"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Send, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/config/site-content";
import {
  ALLOWED_BUDGET_TIERS,
  ALLOWED_SERVICE_OPTIONS,
  enquiryPayloadSchema,
} from "@/lib/validation/enquiry";
import { cn } from "@/lib/utils";

interface FormState {
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  companyName: string;
  requiredService: string;
  estimatedBudget: string;
  projectDescription: string;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  fullName: "",
  businessEmail: "",
  phoneNumber: "",
  companyName: "",
  requiredService: ALLOWED_SERVICE_OPTIONS[0],
  estimatedBudget: ALLOWED_BUDGET_TIERS[1],
  projectDescription: "",
  website: "",
};

export function EnquiryForm() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const intentParam = searchParams.get("intent");

  const resolvedInitialService = useMemo(() => {
    if (!serviceParam) return ALLOWED_SERVICE_OPTIONS[0];
    const matched = SERVICES.find(
      (s) =>
        s.slug === serviceParam ||
        s.title.toLowerCase() === serviceParam.toLowerCase()
    );
    return matched ? matched.title : ALLOWED_SERVICE_OPTIONS[0];
  }, [serviceParam]);

  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    requiredService: resolvedInitialService,
  });
  const [formLoadedAt, setFormLoadedAt] = useState<number>(() => Date.now());
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    | { type: "idle" }
    | { type: "submitting" }
    | { type: "success"; message: string; referenceId: string }
    | { type: "error"; message: string }
  >({ type: "idle" });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      requiredService: resolvedInitialService,
    }));
  }, [resolvedInitialService]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.type === "submitting") return;

    const payload = {
      ...form,
      sourcePage: intentParam ? `${pathname}?intent=${intentParam}` : pathname,
      formLoadedAt,
    };

    const clientCheck = enquiryPayloadSchema.safeParse(payload);
    if (!clientCheck.success) {
      const errors: Record<string, string> = {};
      for (const issue of clientCheck.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !errors[key]) {
          errors[key] = issue.message;
        }
      }
      setFieldErrors(errors);
      setStatus({
        type: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setFieldErrors({});
    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        success?: boolean;
        referenceId?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setStatus({
          type: "error",
          message:
            result.error ||
            "Unable to submit your enquiry right now. Please try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        referenceId: result.referenceId || "IR-RECEIVED",
        message:
          result.message ||
          "Thank you. Your project enquiry has been securely recorded.",
      });
      setForm({
        ...INITIAL_STATE,
        requiredService: resolvedInitialService,
      });
      setFormLoadedAt(Date.now());
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while submitting your enquiry. Please check your connection and try again.",
      });
    }
  };

  const inputBaseClass =
    "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#081B45] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20";

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#DBEAFE] bg-white p-6 sm:p-9 shadow-[0_24px_60px_-24px_rgba(8,27,69,0.14)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] pb-5">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#081B45]">
            Start a Conversation
          </h3>
          <p className="mt-1 text-sm text-[#64748B]">
            Share your objectives and our team will prepare a tailored response.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F8FF] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#2563EB]">
          <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Protected Enquiry</span>
        </span>
      </div>

      {/* Honeypot anti-spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#081B45]"
          >
            Full Name <span className="text-[#2563EB]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Alex Morgan"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={cn(
              inputBaseClass,
              fieldErrors.fullName ? "border-red-400" : "border-[#DBEAFE]"
            )}
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label
            htmlFor="businessEmail"
            className="block text-xs font-semibold uppercase tracking-wider text-[#081B45]"
          >
            Business Email <span className="text-[#2563EB]">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="alex@company.com"
            value={form.businessEmail}
            onChange={(e) => updateField("businessEmail", e.target.value)}
            aria-invalid={Boolean(fieldErrors.businessEmail)}
            className={cn(
              inputBaseClass,
              fieldErrors.businessEmail ? "border-red-400" : "border-[#DBEAFE]"
            )}
          />
          {fieldErrors.businessEmail && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.businessEmail}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phoneNumber"
            className="block text-xs font-semibold uppercase tracking-wider text-[#081B45]"
          >
            Phone Number <span className="text-[#2563EB]">*</span>
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={form.phoneNumber}
            onChange={(e) => updateField("phoneNumber", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phoneNumber)}
            className={cn(
              inputBaseClass,
              fieldErrors.phoneNumber ? "border-red-400" : "border-[#DBEAFE]"
            )}
          />
          {fieldErrors.phoneNumber && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.phoneNumber}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#081B45]"
          >
            Company Name <span className="text-[#2563EB]">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            autoComplete="organization"
            placeholder="Organization or Venture Name"
            value={form.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.companyName)}
            className={cn(
              inputBaseClass,
              fieldErrors.companyName ? "border-red-400" : "border-[#DBEAFE]"
            )}
          />
          {fieldErrors.companyName && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.companyName}
            </p>
          )}
        </div>

        {/* Required Service */}
        <div>
          <label
            htmlFor="requiredService"
            className="block text-xs font-semibold uppercase tracking-wider text-[#081B45]"
          >
            Required Service <span className="text-[#2563EB]">*</span>
          </label>
          <select
            id="requiredService"
            name="requiredService"
            value={form.requiredService}
            onChange={(e) => updateField("requiredService", e.target.value)}
            aria-invalid={Boolean(fieldErrors.requiredService)}
            className={cn(
              inputBaseClass,
              fieldErrors.requiredService ? "border-red-400" : "border-[#DBEAFE]"
            )}
          >
            {ALLOWED_SERVICE_OPTIONS.map((serviceOption) => (
              <option key={serviceOption} value={serviceOption}>
                {serviceOption}
              </option>
            ))}
          </select>
          {fieldErrors.requiredService && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.requiredService}
            </p>
          )}
        </div>

        {/* Estimated Budget */}
        <div>
          <label
            htmlFor="estimatedBudget"
            className="block text-xs font-semibold uppercase tracking-wider text-[#081B45]"
          >
            Estimated Budget <span className="text-[#2563EB]">*</span>
          </label>
          <select
            id="estimatedBudget"
            name="estimatedBudget"
            value={form.estimatedBudget}
            onChange={(e) => updateField("estimatedBudget", e.target.value)}
            aria-invalid={Boolean(fieldErrors.estimatedBudget)}
            className={cn(
              inputBaseClass,
              fieldErrors.estimatedBudget ? "border-red-400" : "border-[#DBEAFE]"
            )}
          >
            {ALLOWED_BUDGET_TIERS.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
          {fieldErrors.estimatedBudget && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.estimatedBudget}
            </p>
          )}
        </div>
      </div>

      {/* Project Description */}
      <div className="mt-5">
        <label
          htmlFor="projectDescription"
          className="block text-xs font-semibold uppercase tracking-wider text-[#081B45]"
        >
          Project Description <span className="text-[#2563EB]">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={5}
          required
          placeholder="Describe your product vision, operational goals, target timeline, or technical requirements..."
          value={form.projectDescription}
          onChange={(e) => updateField("projectDescription", e.target.value)}
          aria-invalid={Boolean(fieldErrors.projectDescription)}
          className={cn(
            inputBaseClass,
            "resize-y",
            fieldErrors.projectDescription
              ? "border-red-400"
              : "border-[#DBEAFE]"
          )}
        />
        <div className="mt-1.5 flex items-center justify-between text-xs text-[#64748B]">
          <span>
            {fieldErrors.projectDescription ? (
              <span className="text-red-600">
                {fieldErrors.projectDescription}
              </span>
            ) : (
              "Minimum 20 characters"
            )}
          </span>
          <span className="font-mono">
            {form.projectDescription.length} / 3000
          </span>
        </div>
      </div>

      {/* Accessible Status Banner */}
      <div aria-live="polite" className="mt-5">
        {status.type === "success" && (
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
            />
            <div className="text-sm">
              <p className="font-semibold">{status.message}</p>
              <p className="mt-1 font-mono text-xs text-emerald-800">
                Reference ID: {status.referenceId}
              </p>
            </div>
          </div>
        )}

        {status.type === "error" && (
          <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-900">
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
            />
            <p className="text-sm font-medium">{status.message}</p>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#64748B]">
          Protected by server-side validation, spam screening, and rate limiting.
        </p>
        <button
          type="submit"
          disabled={status.type === "submitting"}
          className="btn-infinity-gradient inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-8 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(37,99,235,0.5)] disabled:opacity-60 cursor-pointer"
        >
          {status.type === "submitting" ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Send aria-hidden="true" className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
