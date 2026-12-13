"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Wrench,
  CalendarClock,
  UserCheck,
} from "lucide-react";
import { Input } from "@src/components/ui/input";
import { Textarea } from "@src/components/ui/textarea";
import { Label } from "@src/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@src/components/ui/select";
import { toast } from "sonner";
import { cn } from "@src/lib/utils";

const SERVICES = [
  "Generator Services (20kVA – 1000kVA)",
  "Air-Conditioner & Chiller Services",
  "MP-X Motor & Fleet Services",
  "Full Facility Management & MEP",
];

const URGENCY_OPTIONS = [
  { id: "Scheduled PPM", label: "Scheduled Preventive Service" },
  { id: "Inspection / Quote", label: "Site Audit & Proposal" },
  { id: "Emergency 24/7", label: "Urgent / Emergency Dispatch" },
];

const STEPS = [
  { number: 1, title: "Service & Asset", icon: Wrench },
  { number: 2, title: "Schedule & Site", icon: CalendarClock },
  { number: 3, title: "Contact & Confirm", icon: UserCheck },
];

export default function BookingWizard({
  initialService,
}: {
  initialService?: string;
}) {
  const matchedService =
    SERVICES.find((s) =>
      initialService
        ? s.toLowerCase().includes(initialService.toLowerCase())
        : false
    ) ?? SERVICES[0];

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    service: matchedService,
    urgency: "Scheduled PPM",
    equipmentDetails: "",
    location: "Lagos",
    siteAddress: "",
    preferredDate: "",
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    phone: "",
    notes: "",
    _honey: "",
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step === 1 && !formData.service) {
      toast.error("Please select a service category.");
      return;
    }
    if (step === 2 && !formData.location) {
      toast.error("Please select your facility location.");
      return;
    }
    setStep((s) => Math.min(3, s + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      toast.error("Please complete all required contact fields.");
      return;
    }
    setSubmitting(true);
    try {
      const composedMessage = [
        `Urgency: ${formData.urgency}`,
        formData.equipmentDetails ? `Equipment/Asset: ${formData.equipmentDetails}` : null,
        formData.siteAddress ? `Site Address: ${formData.siteAddress}` : null,
        formData.notes ? `Notes: ${formData.notes}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          service: formData.service,
          location: formData.location,
          preferredDate: formData.preferredDate,
          message: composedMessage || "Multi-step service booking request",
          formTitle: "Book Service Wizard (Step 1-3)",
          _honey: formData._honey,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmittedId(data.data?.submissionId || "CONFIRMED");
        toast.success("Your service booking has been confirmed!");
      } else {
        toast.error(data.message || "Unable to submit booking. Please try again.");
      }
    } catch {
      toast.error("Network error. Please call our dispatch line directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="rounded-3xl border border-[#BFD1FF] bg-[#f3f7ff] p-10 text-center shadow-sm space-y-4">
        <div className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-[#0f57fb]/15 text-[#0f57fb]">
          <CheckCircle2 className="size-9" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#21252f]">
          Service Booking Confirmed
        </h3>
        <p className="mx-auto max-w-md text-sm text-[#484c50]">
          Reference ID:{" "}
          <span className="font-bold text-[#0f57fb]">{submittedId}</span>. Our
          Lagos/Abuja engineering coordinator will reach out shortly to confirm
          your dispatch window.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedId(null);
            setStep(1);
          }}
          className="mt-4 inline-flex items-center justify-center rounded-full bg-[#0f57fb] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0b46d4]"
        >
          Book Another Service
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#BFD1FF]/80 bg-white p-6 shadow-xl sm:p-10">
      {/* Stepper Header */}
      <div className="mb-8 grid grid-cols-3 gap-3 border-b border-[#BFD1FF]/50 pb-6">
        {STEPS.map((item) => {
          const Icon = item.icon;
          const isActive = step === item.number;
          const isCompleted = step > item.number;
          return (
            <button
              key={item.number}
              type="button"
              onClick={() => {
                if (item.number < step) setStep(item.number);
              }}
              className={cn(
                "flex items-center gap-3 rounded-2xl border p-3 text-left transition-all",
                isActive
                  ? "border-[#0f57fb] bg-[#f3f7ff] text-[#21252f]"
                  : isCompleted
                  ? "border-[#BFD1FF] bg-white text-[#0f57fb]"
                  : "border-transparent bg-slate-50 text-[#484c50] opacity-70"
              )}
            >
              <span
                className={cn(
                  "inline-flex size-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold",
                  isActive || isCompleted
                    ? "bg-[#0f57fb] text-white"
                    : "bg-slate-200 text-slate-600"
                )}
              >
                {isCompleted ? "✓" : item.number}
              </span>
              <div className="hidden sm:block">
                <span className="block text-[10px] font-semibold uppercase tracking-wider opacity-70">
                  Step 0{item.number}
                </span>
                <span className="text-xs font-bold flex items-center gap-1">
                  <Icon className="size-3.5" />
                  {item.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          value={formData._honey}
          onChange={(e) => updateField("_honey", e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <Label className="text-sm font-bold text-[#21252f]">
                1. Select Engineering Division *
              </Label>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SERVICES.map((svc) => (
                  <button
                    key={svc}
                    type="button"
                    onClick={() => updateField("service", svc)}
                    className={cn(
                      "rounded-2xl border p-4 text-left text-sm font-semibold transition-all",
                      formData.service === svc
                        ? "border-[#0f57fb] bg-[#f3f7ff] text-[#0f57fb] shadow-sm"
                        : "border-[#BFD1FF]/60 bg-white text-[#21252f] hover:border-[#0f57fb]/50"
                    )}
                  >
                    {svc}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-bold text-[#21252f]">
                2. Priority &amp; Engagement Type *
              </Label>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {URGENCY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateField("urgency", opt.id)}
                    className={cn(
                      "rounded-xl border px-4 py-3 text-xs font-semibold transition-all",
                      formData.urgency === opt.id
                        ? "border-[#0f57fb] bg-[#0f57fb] text-white"
                        : "border-[#BFD1FF]/60 bg-white text-[#484c50] hover:border-[#0f57fb]/50"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="equipmentDetails" className="text-sm font-bold text-[#21252f]">
                3. Equipment / Asset Specifications (Optional)
              </Label>
              <Input
                id="equipmentDetails"
                placeholder="e.g., 2x 500kVA Caterpillar Generators, 3x Rooftop Chillers, or 5 Fleet Vehicles"
                value={formData.equipmentDetails}
                onChange={(e) => updateField("equipmentDetails", e.target.value)}
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-full bg-[#0f57fb] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0b46d4]"
              >
                <span>Continue to Schedule</span>
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="location" className="text-sm font-bold text-[#21252f]">
                  Operating Region *
                </Label>
                <Select
                  value={formData.location}
                  onValueChange={(val) => updateField("location", val)}
                >
                  <SelectTrigger id="location" className="h-11 bg-white">
                    <SelectValue placeholder="Select operating region" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Lagos">Lagos (Lekki / VI / Mainland)</SelectItem>
                    <SelectItem value="Abuja">Abuja (FCT)</SelectItem>
                    <SelectItem value="Port Harcourt / South-South">
                      Port Harcourt / South-South
                    </SelectItem>
                    <SelectItem value="South-East / Northern Nigeria">
                      Other Nationwide Location
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferredDate" className="text-sm font-bold text-[#21252f]">
                  Preferred Inspection Date
                </Label>
                <Input
                  id="preferredDate"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => updateField("preferredDate", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="siteAddress" className="text-sm font-bold text-[#21252f]">
                Facility Street Address
              </Label>
              <Input
                id="siteAddress"
                placeholder="Enter building, estate, or industrial park address"
                value={formData.siteAddress}
                onChange={(e) => updateField("siteAddress", e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 rounded-full border border-[#BFD1FF] px-5 py-2.5 text-sm font-semibold text-[#21252f] hover:bg-[#f3f7ff]"
              >
                <ArrowLeft className="size-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-full bg-[#0f57fb] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0b46d4]"
              >
                <span>Continue to Contact</span>
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#BFD1FF]/60 bg-[#f3f7ff] p-4 text-xs text-[#21252f] space-y-1">
              <p className="font-bold uppercase tracking-wider text-[#0f57fb]">
                Booking Summary
              </p>
              <p>
                <span className="font-semibold">Service:</span> {formData.service} ({formData.urgency})
              </p>
              <p>
                <span className="font-semibold">Region:</span> {formData.location}
                {formData.preferredDate ? ` · Preferred Date: ${formData.preferredDate}` : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  required
                  value={formData.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  required
                  value={formData.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Work Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Organization / Company Name</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => updateField("company", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Additional Fault or Access Notes</Label>
              <Textarea
                id="notes"
                rows={3}
                placeholder="Describe any symptoms, gate access requirements, or SLA expectations..."
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-full border border-[#BFD1FF] px-5 py-2.5 text-sm font-semibold text-[#21252f] hover:bg-[#f3f7ff]"
              >
                <ArrowLeft className="size-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-[#0f57fb] px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0b46d4] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm &amp; Book Service</span>
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

