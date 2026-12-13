"use client";

import React, { useState } from "react";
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

export default function CareerApplicationForm({
  jobTitle,
  location,
}: {
  jobTitle: string;
  location: string;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    experience: "3–5 Years",
    portfolioUrl: "",
    coverNote: "",
    _honey: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          service: `Job Application: ${jobTitle}`,
          location,
          message: `Experience: ${form.experience} | Portfolio/CV Link: ${
            form.portfolioUrl || "N/A"
          } | Cover Note: ${form.coverNote}`,
          formTitle: `Job Application — ${jobTitle}`,
          _honey: form._honey,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmittedId(data.data?.submissionId || "RECEIVED");
        toast.success("Application submitted successfully!");
      } else {
        toast.error(data.message || "Unable to submit application.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="rounded-3xl border border-[#BFD1FF] bg-[#f3f7ff] p-8 text-center space-y-3">
        <div className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-[#0f57fb]/15 text-[#0f57fb]">
          <CheckCircle2 className="size-6" />
        </div>
        <h3 className="font-display text-xl font-bold text-[#21252f]">
          Application Received
        </h3>
        <p className="text-xs text-[#484c50]">
          Reference ID: <span className="font-bold text-[#0f57fb]">{submittedId}</span>. Our
          HR &amp; Engineering Recruitment team will review your profile and contact
          shortlisted candidates.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#BFD1FF]/80 bg-white p-7 shadow-lg space-y-4"
    >
      <input
        type="text"
        value={form._honey}
        onChange={(e) => setForm({ ...form, _honey: e.target.value })}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />
      <div className="space-y-1">
        <span className="eyebrow">Apply Now</span>
        <h3 className="font-display text-xl font-bold text-[#21252f]">
          Apply for {jobTitle}
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="app-firstName">First Name *</Label>
          <Input
            id="app-firstName"
            required
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="app-lastName">Last Name *</Label>
          <Input
            id="app-lastName"
            required
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="app-email">Email Address *</Label>
        <Input
          id="app-email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="app-phone">Phone Number *</Label>
        <Input
          id="app-phone"
          type="tel"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="app-exp">Years of Experience *</Label>
        <Select
          value={form.experience}
          onValueChange={(val) => setForm({ ...form, experience: val })}
        >
          <SelectTrigger id="app-exp" className="bg-white">
            <SelectValue placeholder="Select years of experience" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1–2 Years">1–2 Years</SelectItem>
            <SelectItem value="3–5 Years">3–5 Years</SelectItem>
            <SelectItem value="5–10 Years">5–10 Years</SelectItem>
            <SelectItem value="10+ Years">10+ Years</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="app-portfolio">LinkedIn / Google Drive CV Link</Label>
        <Input
          id="app-portfolio"
          type="url"
          placeholder="https://..."
          value={form.portfolioUrl}
          onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="app-cover">Why are you a strong fit? *</Label>
        <Textarea
          id="app-cover"
          rows={4}
          required
          placeholder="Briefly summarize your relevant generator, HVAC, MEP, or automotive experience..."
          value={form.coverNote}
          onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0f57fb] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0b46d4] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            <span>Submitting Application...</span>
          </>
        ) : (
          <>
            <Send className="size-4" />
            <span>Submit Application</span>
          </>
        )}
      </button>
    </form>
  );
}

