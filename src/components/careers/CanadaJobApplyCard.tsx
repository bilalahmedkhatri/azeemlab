"use client";

import React, { useState } from 'react';
import { CheckCircle2, Send, AlertCircle, Mail } from 'lucide-react';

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
          : 'Unable to submit right now. Please email contact@azeemlab.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="apply"
      className="bg-white border border-slate-200/70 rounded-xl p-6 md:p-8 shadow-[12px_18px_38px_-12px_rgba(15,23,42,0.14),0_4px_12px_rgba(15,23,42,0.05)]"
    >
      <div className="flex items-start gap-3 mb-6">
        <span className="w-1 h-7 bg-sky-600 rounded-full shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h2 className="font-heading text-xl font-bold text-slate-900">
            Apply for {cityLabel}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Submit your details below or email{' '}
            <a
              href="mailto:contact@azeemlab.com"
              className="text-sky-600 hover:underline font-medium"
            >
              contact@azeemlab.com
            </a>
            .
          </p>
        </div>
      </div>

      {submitSuccess ? (
        <div
          role="status"
          className="border border-emerald-200 bg-emerald-50 rounded-lg p-6 text-slate-900"
        >
          <div className="flex items-center gap-2.5 text-emerald-700 font-semibold mb-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Application Received</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Thank you for applying for the {cityLabel} B2B Sales Representative role. Our team will review your background and follow up via email.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 border border-rose-200 bg-rose-50 text-rose-800 rounded-lg p-3.5 text-sm"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Full Name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Alex Tremblay"
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Phone Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (403) 555-0199"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="experience" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                B2B Sales Experience *
              </label>
              <input
                id="experience"
                name="experience"
                type="text"
                required
                value={formData.experience}
                onChange={handleChange}
                placeholder="e.g., 3 years B2B / agency sales"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label htmlFor="availability" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Availability *
              </label>
              <select
                id="availability"
                name="availability"
                required
                value={formData.availability}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
              >
                <option value="Immediate">Immediate</option>
                <option value="Within 2 weeks">Within 2 weeks</option>
                <option value="Part-time / Flexible">Part-time / Flexible</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="linkedIn" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              LinkedIn Profile URL
            </label>
            <input
              id="linkedIn"
              name="linkedIn"
              type="url"
              value={formData.linkedIn}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/yourprofile"
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label htmlFor="whyJoin" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Sales Background & Local Network *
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
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Submitting...' : 'Submit Application'}</span>
          </button>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              Direct email: contact@azeemlab.com
            </span>
            <span>50% Uncapped Commission</span>
          </div>
        </form>
      )}
    </div>
  );
}
