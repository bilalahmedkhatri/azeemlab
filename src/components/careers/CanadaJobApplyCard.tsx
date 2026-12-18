"use client";

import React, { useState } from 'react';
import { CheckCircle2, Send, AlertCircle, Mail } from 'lucide-react';
import pageStyles from '@/components/ui/ConversionPage.module.css';

interface CanadaJobApplyCardProps {
  jobTitle: string;
  department: string;
  cityLabel: string;
  frenchRequired: boolean;
}

export function CanadaJobApplyCard({
  jobTitle,
  department,
  cityLabel,
  frenchRequired,
}: CanadaJobApplyCardProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedIn: '',
    experience: '',
    availability: 'Immediate',
    whyJoin: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          portfolio: '',
          expectedSalary: '50% Commission (Uncapped)',
          resume: '',
          position: jobTitle,
          department,
        }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.details || err.error || 'Failed to submit application');
      }

      setSubmitSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        linkedIn: '',
        experience: '',
        availability: 'Immediate',
        whyJoin: '',
      });
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to submit right now. Please email merceralexrusskie@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="apply"
      className={`${pageStyles.formPanel} p-6`}
    >
      <div className="mb-5">
        <h2 className="font-heading text-base font-bold text-slate-900">
          Apply for this role
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {cityLabel} · or email{' '}
          <a
            href="mailto:merceralexrusskie@gmail.com"
            className="font-medium text-sky-700 hover:underline"
          >
            merceralexrusskie@gmail.com
          </a>
        </p>
      </div>

      {submitSuccess ? (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-slate-900"
        >
          <div className="mb-2 flex items-center gap-2.5 font-semibold text-emerald-700">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>Application received</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            Thank you for applying for the {cityLabel} role. Our team will review
            your background and follow up via email.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Full name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Alex Tremblay"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Email address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Phone number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (403) 555-0199"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div>
            <label
              htmlFor="experience"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              B2B sales experience *
            </label>
            <input
              id="experience"
              name="experience"
              type="text"
              required
              value={formData.experience}
              onChange={handleChange}
              placeholder="e.g., 3 years B2B / agency sales"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div>
            <label
              htmlFor="availability"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Availability *
            </label>
            <select
              id="availability"
              name="availability"
              required
              value={formData.availability}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            >
              <option value="Immediate">Immediate</option>
              <option value="Within 2 weeks">Within 2 weeks</option>
              <option value="Part-time / Flexible">Part-time / Flexible</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="linkedIn"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              LinkedIn profile URL
            </label>
            <input
              id="linkedIn"
              name="linkedIn"
              type="url"
              value={formData.linkedIn}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/yourprofile"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div>
            <label
              htmlFor="whyJoin"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Sales background &amp; local network *
            </label>
            <textarea
              id="whyJoin"
              name="whyJoin"
              required
              rows={4}
              value={formData.whyJoin}
              onChange={handleChange}
              placeholder={
                frenchRequired
                  ? `Share your B2B sales background, local connections in ${cityLabel}, and confirm your French & English fluency...`
                  : `Share your B2B sales background and why you're a strong fit for ${cityLabel}...`
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{isSubmitting ? 'Submitting...' : 'Submit application'}</span>
          </button>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              merceralexrusskie@gmail.com
            </span>
            <span>50% uncapped commission</span>
          </div>
        </form>
      )}
    </div>
  );
}
