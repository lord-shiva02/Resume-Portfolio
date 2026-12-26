import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  MessageSquare
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/Icons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submittedStatus, setSubmittedStatus] = useState(null);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Please enter a subject';
    if (!formData.message.trim()) {
      errs.message = 'Please enter your message';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Direct mailto fallback as required (no fake backend success message)
    const encodedSubject = encodeURIComponent(`[Portfolio Contact] ${formData.subject}`);
    const encodedBody = encodeURIComponent(
      `Hello Yuvaraj,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodedSubject}&body=${encodedBody}`;

    setSubmittedStatus({
      type: 'info',
      text: 'Opening your default email client with your message pre-filled for direct delivery to smyuvaraj5@gmail.com.',
      mailtoUrl: mailtoUrl
    });

    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0a0c] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="ambient-glow-amber top-1/3 left-0" />
      <div className="ambient-glow-gold bottom-10 right-10" />
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101010] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] uppercase tracking-widest mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-bold text-white mb-4"
          >
            LET'S BUILD SOMETHING <span className="gold-gradient-text">AMAZING TOGETHER.</span>
          </motion.h2>
          <p className="text-base sm:text-lg text-[#A0A0A0] max-w-2xl mx-auto">
            Have a project idea or an exciting opportunity? Let's connect and create something meaningful.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#F5A623] mx-auto rounded-full mt-4"
          />
        </div>

        {/* Two-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Info & Fast Action Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-3xl p-8 bg-[#101014] border border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.6)]">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-6">
                Direct Channels
              </h3>

              {/* Direct Info list */}
              <div className="space-y-4 mb-8">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#141418] border border-white/5 hover:border-[#D4AF37]/40 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-[#A0A0A0] block">Email Address</span>
                    <span className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors font-mono">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#141418] border border-white/5 hover:border-[#D4AF37]/40 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-[#A0A0A0] block">Phone / WhatsApp</span>
                    <span className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors font-mono">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </a>
              </div>

              {/* 4 Required Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-white/5">
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5DE7A] block mb-3">
                  Quick Connect:
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5A623] text-black font-semibold text-xs transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:opacity-95"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email Me</span>
                  </a>

                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1a1a22] border border-[#D4AF37]/40 text-[#D4AF37] font-semibold text-xs hover:bg-[#D4AF37] hover:text-black transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Me</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1a1a22] border border-white/10 text-white font-semibold text-xs hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1a1a22] border border-white/10 text-white font-semibold text-xs hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl p-8 sm:p-10 bg-[#101014] border border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.6)]">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-[#A0A0A0] mb-6">
                Fill in the details below. This will prepare a verified direct dispatch via your email client.
              </p>

              {submittedStatus && (
                <div className="mb-6 p-4 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div className="text-xs text-zinc-200">
                    <p className="font-semibold text-[#F5DE7A] mb-1">Direct Email Dispatch</p>
                    <p>{submittedStatus.text}</p>
                    <a
                      href={submittedStatus.mailtoUrl}
                      className="inline-flex items-center gap-1 text-[#D4AF37] underline mt-2 font-mono"
                    >
                      <span>Click here if email app didn't open automatically</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#141418] border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-500/70 focus:border-red-500'
                          : 'border-white/10 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400 mt-1.5 font-mono">{errors.name}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#141418] border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500/70 focus:border-red-500'
                          : 'border-white/10 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400 mt-1.5 font-mono">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity / Collaboration"
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#141418] border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                      errors.subject
                        ? 'border-red-500/70 focus:border-red-500'
                        : 'border-white/10 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-xs text-red-400 mt-1.5 font-mono">{errors.subject}</p>
                  )}
                </div>

                {/* Message field */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, timeline, or requirement..."
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#141418] border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors resize-none ${
                      errors.message
                        ? 'border-red-500/70 focus:border-red-500'
                        : 'border-white/10 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400 mt-1.5 font-mono">{errors.message}</p>
                  )}
                </div>

                {/* Send Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#D4AF37] via-[#F5A623] to-[#D4AF37] bg-[length:200%_auto] hover:bg-right text-black transition-all duration-500 shadow-[0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_0_35px_rgba(212,175,55,0.5)] flex items-center justify-center gap-2 group"
                >
                  <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
