"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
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

const bookingSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  location: z.string().min(1, "Please select a location"),
  preferredDate: z.string().optional(),
  message: z.string().min(10, "Please describe your maintenance or booking need"),
  _honey: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  defaultService?: string;
  formTitle?: string;
}

export default function BookingForm({
  defaultService = "Generator Services (20kVA – 1000kVA)",
  formTitle = "Service Booking & Inquiry",
}: BookingFormProps) {
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    mode: "onTouched",
    defaultValues: {
      service: defaultService,
      location: "Lagos",
    },
  });

  const onSubmit = async (values: BookingFormData) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, formTitle }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmittedId(data.data?.submissionId || "CONFIRMED");
        toast.success(
          data.message || "Your booking request has been sent to MP Facilities Ltd."
        );
        reset();
      } else {
        toast.error(data.message || "Unable to send your request. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again or call our office directly.");
    }
  };

  if (submittedId) {
    return (
      <div className="rounded-3xl border border-[#BFD1FF] bg-[#f3f7ff] p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 inline-flex size-14 items-center justify-center rounded-full bg-[#0f57fb]/15 text-[#0f57fb]">
          <CheckCircle2 className="size-8" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#21252f]">
          Booking Request Received
        </h3>
        <p className="mt-2 text-sm text-[#484c50]">
          Reference ID: <span className="font-semibold text-[#0f57fb]">{submittedId}</span>. Our engineering dispatch team will contact you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedId(null)}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-[#0f57fb] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0b46d4]"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-3xl border border-[#BFD1FF]/70 bg-white p-6 shadow-xl sm:p-8"
    >
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("_honey")}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            placeholder="First name"
            autoComplete="given-name"
            aria-invalid={Boolean(errors.firstName)}
            {...register("firstName")}
          />
          {errors.firstName && (
            <p className="text-xs font-medium text-red-600">{errors.firstName.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            placeholder="Last name"
            autoComplete="family-name"
            aria-invalid={Boolean(errors.lastName)}
            {...register("lastName")}
          />
          {errors.lastName && (
            <p className="text-xs font-medium text-red-600">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs font-medium text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="0802 000 0000"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs font-medium text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="service">Service Required *</Label>
          <Select
            value={watch("service")}
            onValueChange={(val) =>
              setValue("service", val, { shouldValidate: true })
            }
          >
            <SelectTrigger id="service" className="h-11 border-[#D4E0F5] bg-white shadow-sm">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Generator Services (20kVA – 1000kVA)">
                Generator Services (20kVA – 1000kVA)
              </SelectItem>
              <SelectItem value="Air-Conditioner & Chiller Services">
                Air-Conditioner &amp; Chiller Services
              </SelectItem>
              <SelectItem value="MP-X Motor & Fleet Services">
                MP-X Motor &amp; Fleet Services
              </SelectItem>
              <SelectItem value="Facility Management & MEP">
                Facility Management &amp; MEP
              </SelectItem>
              <SelectItem value="Emergency Technical Support">
                Emergency Technical Support
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="location">Region / Office *</Label>
          <Select
            value={watch("location")}
            onValueChange={(val) =>
              setValue("location", val, { shouldValidate: true })
            }
          >
            <SelectTrigger id="location" className="h-11 border-[#D4E0F5] bg-white shadow-sm">
              <SelectValue placeholder="Select a region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Lagos">Lagos (Lekki / Mainland)</SelectItem>
              <SelectItem value="Abuja">Abuja (FCT)</SelectItem>
              <SelectItem value="South-West">South-West Nigeria</SelectItem>
              <SelectItem value="South-South">South-South Nigeria</SelectItem>
              <SelectItem value="South-East">South-East Nigeria</SelectItem>
              <SelectItem value="Northern Nigeria">Northern Nigeria</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="company">Company / Organization</Label>
          <Input
            id="company"
            placeholder="Optional"
            autoComplete="organization"
            {...register("company")}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="preferredDate">Preferred Inspection Date</Label>
          <Input id="preferredDate" type="date" {...register("preferredDate")} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Comment or Message *</Label>
        <Textarea
          id="message"
          placeholder="Tell us about your generator capacity, AC units, vehicle fleet, or maintenance request..."
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs font-medium text-red-600">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0f57fb] px-6 text-sm font-semibold text-white shadow-md shadow-[#0f57fb]/25 transition-all hover:bg-[#0b46d4] hover:shadow-lg active:scale-[0.99] disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            <span>Sending Request...</span>
          </>
        ) : (
          <>
            <Send className="size-4" />
            <span>Send Message &amp; Book Service</span>
          </>
        )}
      </button>
    </form>
  );
}

