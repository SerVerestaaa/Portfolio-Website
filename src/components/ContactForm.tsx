'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    inquiryType: 'Job Opportunity',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const validate = () => {
    const errs: { [key: string]: string } = {};

    if (!formData.name.trim()) errs.name = 'Full name is required.';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim()) errs.subject = 'Subject is required.';
    if (!formData.message.trim()) {
      errs.message = 'Message content is required.';
    } else if (formData.message.trim().length < 15) {
      errs.message = 'Message must be at least 15 characters long.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setServerMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setServerMessage(data.message || 'Message received! Thank you for getting in touch.');
        setFormData({
          name: '',
          email: '',
          organization: '',
          inquiryType: 'Job Opportunity',
          subject: '',
          message: '',
        });
      } else {
        setStatus('error');
        setServerMessage(data.error || data.message || 'Failed to send message. Please check configuration.');
      }
    } catch (err: unknown) {
      console.error(err);
      setStatus('error');
      setServerMessage('Network error occurred. You can also send an email directly to jccamacho119@gmail.com.');
    }
  };

  return (
    <div className="studio-card p-6 sm:p-10 rounded-3xl shadow-xl border border-[var(--border-main)]">
      <div className="mb-6 space-y-1">
        <h3 className="text-xl font-bold text-[var(--text-heading)] flex items-center gap-2">
          <Send className="w-5 h-5 text-[var(--accent-violet)]" />
          Send Engineering Inquiry
        </h3>
        <p className="text-xs text-[var(--text-body)]">
          Direct communication form for recruiters, clients, and technical collaborators.
        </p>
      </div>

      {status === 'success' && (
        <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs rounded-xl flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Message Transmitted Successfully!</p>
            <p className="text-[var(--text-heading)]">{serverMessage}</p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 text-[var(--accent-rose)] text-xs rounded-xl flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Submission Notice</p>
            <p className="text-[var(--text-heading)]">{serverMessage}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 text-xs" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="block font-semibold text-[var(--text-heading)]">
              Full Name <span className="text-[var(--accent-rose)]">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Jhosua Carl Camacho"
              className={`w-full px-4 py-2.5 bg-[var(--bg-card)] border ${
                errors.name ? 'border-rose-500' : 'border-[var(--border-main)] focus:border-[var(--accent-violet)]'
              } rounded-xl text-[var(--text-heading)] focus:outline-none`}
            />
            {errors.name && <p className="text-rose-500 text-[10px]">{errors.name}</p>}
          </div>

          <div className="space-y-1">
            <label className="block font-semibold text-[var(--text-heading)]">
              Email Address <span className="text-[var(--accent-rose)]">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. LigayaTechSolutions@gmail.com"
              className={`w-full px-4 py-2.5 bg-[var(--bg-card)] border ${
                errors.email ? 'border-rose-500' : 'border-[var(--border-main)] focus:border-[var(--accent-violet)]'
              } rounded-xl text-[var(--text-heading)] focus:outline-none`}
            />
            {errors.email && <p className="text-rose-500 text-[10px]">{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="block font-semibold text-[var(--text-body)]">
              Organization / Company <span className="text-[var(--text-muted)]">(Optional)</span>
            </label>
            <input
              type="text"
              value={formData.organization}
              onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
              placeholder="e.g. Ligaya Technology Solutions"
              className="w-full px-4 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] focus:border-[var(--accent-violet)] rounded-xl text-[var(--text-heading)] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="block font-semibold text-[var(--text-heading)]">
              Inquiry Type <span className="text-[var(--accent-rose)]">*</span>
            </label>
            <select
              value={formData.inquiryType}
              onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
              className="w-full px-4 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] focus:border-[var(--accent-violet)] rounded-xl text-[var(--text-heading)] focus:outline-none font-medium"
            >
              <option value="Job Opportunity">Job Opportunity (Full-Time / Contract)</option>
              <option value="Internship / Training">Internship / Specialized Role</option>
              <option value="Freelance Project">Freelance System / Web Project</option>
              <option value="Business Collaboration">Business / Enterprise Solution</option>
              <option value="Technical Consultation">Technical / Hardware Consultation</option>
              <option value="Project Inquiry">Project Case Study Inquiry</option>
              <option value="Other">Other Inquiry</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="block font-semibold text-[var(--text-heading)]">
            Subject <span className="text-[var(--accent-rose)]">*</span>
          </label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            placeholder="e.g. Computer Engineering Role Inquiry"
            className={`w-full px-4 py-2.5 bg-[var(--bg-card)] border ${
              errors.subject ? 'border-rose-500' : 'border-[var(--border-main)] focus:border-[var(--accent-violet)]'
            } rounded-xl text-[var(--text-heading)] focus:outline-none`}
          />
          {errors.subject && <p className="text-rose-500 text-[10px]">{errors.subject}</p>}
        </div>

        <div className="space-y-1">
          <label className="block font-semibold text-[var(--text-heading)]">
            Message <span className="text-[var(--accent-rose)]">*</span>
          </label>
          <textarea
            rows={5}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Describe your opportunity, project requirements, or technical inquiry..."
            className={`w-full px-4 py-2.5 bg-[var(--bg-card)] border ${
              errors.message ? 'border-rose-500' : 'border-[var(--border-main)] focus:border-[var(--accent-violet)]'
            } rounded-xl text-[var(--text-heading)] focus:outline-none resize-y`}
          />
          {errors.message && <p className="text-rose-500 text-[10px]">{errors.message}</p>}
        </div>

        <div className="pt-2 flex items-center justify-between">
          <p className="text-[11px] text-[var(--text-muted)] font-medium">
            <span className="text-[var(--accent-rose)]">*</span> Required fields
          </p>
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="px-6 py-3 bg-gradient-to-r from-violet-600 to-rose-500 hover:from-violet-500 hover:to-rose-400 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-all disabled:opacity-50 focus:outline-none shadow-md hover:scale-102"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Transmitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Message
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
