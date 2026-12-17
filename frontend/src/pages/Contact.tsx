
"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { useSettings, usePeople } from "@/lib/useContent";
import { contentApi } from "@/lib/api";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const settings = useSettings();
  const people = usePeople();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.subject.trim()) newErrors.subject = "Subject is required";

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 20) {
      newErrors.message = "Message must be at least 20 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setFormStatus("submitting");

    try {
      await contentApi.submitContact({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });
      setFormStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch {
      setFormStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const pi = people.find(
    (p) => p.category === "Principal Investigator"
  );

  return (
    <>
      {/* Page Header */}
      <section
        className="py-16 lg:py-24 bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]"
        aria-labelledby="page-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">
              Contact
            </p>

            <h1
              id="page-title"
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
            >
              Get in Touch
            </h1>

            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              We welcome inquiries about research collaborations, student
              positions, visiting opportunities, and general questions about
              our laboratory.
            </p>
          </motion.div>
        </div>
      </section>

      <section
        className="py-20 lg:py-28"
        aria-labelledby="contact-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16"
          >
            {/* Contact Info */}
            <div className="space-y-10">
              <h2
                id="contact-title"
                className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-6"
              >
                Contact Information
              </h2>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4 p-6 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-[var(--accent-primary)]" />
                  </div>

                  <div>
                    <h3 className="font-medium text-[var(--text-primary)] mb-1">
                      Laboratory Email
                    </h3>

                    <a
                      href={`mailto:${settings.email}`}
                      className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                    >
                      {settings.email}
                    </a>

                    <p className="text-sm text-[var(--text-tertiary)] mt-1">
                      General inquiries, collaborations, and administrative
                      matters
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 p-6 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-[var(--accent-primary)]" />
                  </div>

                  <div>
                    <h3 className="font-medium text-[var(--text-primary)] mb-1">
                      Phone
                    </h3>

                    <a
                      href={`tel:${settings.phone}`}
                      className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                    >
                      {settings.phone}
                    </a>

                    <p className="text-sm text-[var(--text-tertiary)] mt-1">
                      Office hours: Mon–Fri, 9:00–17:00 (BST)
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 p-6 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-[var(--accent-primary)]" />
                  </div>

                  <div>
                    <h3 className="font-medium text-[var(--text-primary)] mb-1">
                      Address
                    </h3>

                    <address className="text-[var(--text-secondary)] not-italic">
                      {settings.address}
                    </address>

                    <p className="text-sm text-[var(--text-tertiary)] mt-1">
                      Room 301, EEE Building, Islamic University, Kushtia
                    </p>
                  </div>
                </div>
              </div>

              {/* Principal Investigator Contact */}
              {pi && (
                <div className="bg-[var(--accent-primary)]/5 border border-[var(--accent-primary)]/10 rounded-2xl p-6">
                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <Mail className="w-5 h-5 text-[var(--accent-primary)]" />
                    Direct Contact: Principal Investigator
                  </h3>

                  <p className="text-[var(--text-secondary)] mb-4">
                    For research-specific inquiries, thesis supervision requests,
                    and academic collaborations, you may contact Dr. Md. Jalal
                    Uddin directly.
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm">
                    {pi.email && (
                      <a
                        href={`mailto:${pi.email}`}
                        className="flex items-center gap-1 text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80"
                      >
                        <Mail className="w-4 h-4" />
                        {pi.email}
                      </a>
                    )}

                    {pi.googleScholar && (
                      <a
                        href={pi.googleScholar}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80"
                      >
                        <FaGraduationCapFallback />
                        Google Scholar
                      </a>
                    )}

                    {pi.linkedin && (
                      <a
                        href={pi.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80"
                      >
                        <FaLinkedin className="w-4 h-4" />
                        LinkedIn
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Social Links */}
              <div>
                <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-4">
                  Follow Us
                </h3>

                <div className="flex gap-4">
                  <a
                    href="https://github.com/smart-lab-iu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all"
                    aria-label="GitHub"
                  >
                    <FaGithub className="w-5 h-5 text-[var(--text-secondary)]" />
                  </a>

                  <a
                    href="https://linkedin.com/company/smart-lab-iu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin className="w-5 h-5 text-[var(--text-secondary)]" />
                  </a>

                  <a
                    href="https://twitter.com/smart_lab_iu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all"
                    aria-label="X (Twitter)"
                  >
                    <FaXTwitter className="w-5 h-5 text-[var(--text-secondary)]" />
                  </a>

                  <a
                    href="https://youtube.com/@smartlab_iu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all"
                    aria-label="YouTube"
                  >
                    <FaYoutube className="w-5 h-5 text-[var(--text-secondary)]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 md:p-8 sticky top-24">
              <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">
                Send Us a Message
              </h2>

              <motion.div
                key={formStatus}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {formStatus === "success" ? (
                  <div className="text-center py-12">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                      }}
                      className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center"
                    >
                      <CheckCircle className="w-8 h-8 text-[var(--accent-primary)]" />
                    </motion.div>

                    <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-2">
                      Message Sent Successfully!
                    </h3>

                    <p className="text-[var(--text-secondary)] mb-6">
                      Thank you for reaching out. We'll get back to you within
                      2–3 business days.
                    </p>

                    <p className="text-sm text-[var(--text-tertiary)] bg-[var(--bg-tertiary)] rounded-lg p-3">
                      <strong>Note:</strong> This is a demo form. No actual
                      email is sent. In a production environment, this would
                      connect to a backend service.
                    </p>

                    <button
                      type="button"
                      onClick={() => setFormStatus("idle")}
                      className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : formStatus === "error" ? (
                  <div className="text-center py-12">
                    <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-500" />

                    <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-2">
                      Something Went Wrong
                    </h3>

                    <p className="text-[var(--text-secondary)] mb-6">
                      Please try again later or contact us directly via email.
                    </p>

                    <button
                      type="button"
                      onClick={() => setFormStatus("idle")}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200"
                    >
                      Try Again
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[var(--text-secondary)] mb-1"
                      >
                        Name *
                      </label>

                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-[var(--bg-secondary)] border rounded-xl text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all ${
                          errors.name
                            ? "border-red-500"
                            : "border-[var(--border-primary)]"
                        }`}
                        placeholder="Dr. Jane Smith"
                        aria-invalid={errors.name ? "true" : "false"}
                        aria-describedby={
                          errors.name ? "name-error" : undefined
                        }
                        disabled={formStatus === "submitting"}
                      />

                      {errors.name && (
                        <p
                          id="name-error"
                          className="mt-1 text-sm text-red-500"
                          role="alert"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[var(--text-secondary)] mb-1"
                      >
                        Email *
                      </label>

                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-[var(--bg-secondary)] border rounded-xl text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all ${
                          errors.email
                            ? "border-red-500"
                            : "border-[var(--border-primary)]"
                        }`}
                        placeholder="jane.smith@university.edu"
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        disabled={formStatus === "submitting"}
                      />

                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1 text-sm text-red-500"
                          role="alert"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Subject */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-[var(--text-secondary)] mb-1"
                      >
                        Subject *
                      </label>

                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-[var(--bg-secondary)] border rounded-xl text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all ${
                          errors.subject
                            ? "border-red-500"
                            : "border-[var(--border-primary)]"
                        }`}
                        aria-invalid={errors.subject ? "true" : "false"}
                        aria-describedby={
                          errors.subject ? "subject-error" : undefined
                        }
                        disabled={formStatus === "submitting"}
                      >
                        <option value="">Select a subject</option>
                        <option value="research-collaboration">
                          Research Collaboration
                        </option>
                        <option value="phd-inquiry">
                          M.Sc. / Hons Position Inquiry
                        </option>
                        <option value="masters-inquiry">
                          Master's Project Inquiry
                        </option>
                        <option value="undergrad-research">
                          Undergraduate Research
                        </option>
                        <option value="visiting-researcher">
                          Visiting Researcher
                        </option>
                        <option value="media-inquiry">
                          Media / Press Inquiry
                        </option>
                        <option value="industry-partnership">
                          Industry Partnership
                        </option>
                        <option value="general">General Inquiry</option>
                        <option value="other">Other</option>
                      </select>

                      {errors.subject && (
                        <p
                          id="subject-error"
                          className="mt-1 text-sm text-red-500"
                          role="alert"
                        >
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-[var(--text-secondary)] mb-1"
                      >
                        Message *
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className={`w-full px-4 py-3 bg-[var(--bg-secondary)] border rounded-xl text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all resize-none ${
                          errors.message
                            ? "border-red-500"
                            : "border-[var(--border-primary)]"
                        }`}
                        placeholder="Please describe your inquiry in detail (minimum 20 characters)..."
                        aria-invalid={errors.message ? "true" : "false"}
                        aria-describedby={
                          errors.message
                            ? "message-error"
                            : "message-hint"
                        }
                        disabled={formStatus === "submitting"}
                      />

                      {errors.message ? (
                        <p
                          id="message-error"
                          className="mt-1 text-sm text-red-500"
                          role="alert"
                        >
                          {errors.message}
                        </p>
                      ) : (
                        <p
                          id="message-hint"
                          className="mt-1 text-sm text-[var(--text-tertiary)]"
                        >
                          Minimum 20 characters
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="w-full py-3 bg-[var(--accent-primary)] text-white font-semibold rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {formStatus === "submitting" ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>

                    <p className="text-xs text-[var(--text-tertiary)] text-center">
                      By submitting this form, you agree to our{" "}
                      <a
                        href="/privacy"
                        className="hover:text-[var(--accent-primary)] underline"
                      >
                        Privacy Policy
                      </a>
                      . This is a demo form — no real messages are sent.
                    </p>
                  </form>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section
        className="py-20 lg:py-28 bg-[var(--bg-secondary)]"
        aria-labelledby="map-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="text-center"
          >
            <h2
              id="map-title"
              className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
            >
              Find Us
            </h2>

            <p className="text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
              Our laboratory is located at the Department of Electrical and
              Electronic Engineering, Islamic University, Kushtia. The
              interactive map below shows our exact location.
            </p>

            <div className="aspect-video max-w-4xl mx-auto bg-[var(--bg-tertiary)] rounded-2xl border border-[var(--border-primary)] relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-[var(--accent-primary)]/30" />

                  <p className="text-[var(--text-tertiary)] text-lg">
                    Interactive Map Placeholder
                  </p>

                  <p className="text-sm text-[var(--text-tertiary)] mt-2">
                    In production, this would embed Google Maps or Mapbox
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

function FaGraduationCapFallback() {
  return <span className="text-sm font-bold">GS</span>;
}
