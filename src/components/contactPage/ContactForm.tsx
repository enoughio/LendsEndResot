"use client";

import React, { useState } from "react";
import { notifyError, notifySuccess } from "@/lib/client-notify";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || "Failed to send your message.");
      }

      setSubmitSuccess(true);
      notifySuccess("Message sent successfully", "We will contact you within 24 hours.");

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      const message = notifyError(error, "Unable to send your message right now.");
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* Right Column - Contact Form */
  if (submitSuccess) {
    return (
      <div className="space-y-4 rounded-lg border border-forest/20 bg-sand p-6">
        <h3 className="font-display text-2xl font-medium text-forest">
          Message sent successfully
        </h3>
        <p className="text-forest/85">
          Thanks for reaching out. We received your message and will contact you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitSuccess(false)}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-6 text-sm font-semibold text-cream transition-colors hover:bg-bark"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5">
        <h3 className="font-display text-3xl font-medium leading-tight text-forest">Send Us a Message</h3>
        <p className="mt-1 text-sm text-forest/75">Share your requirement and we will get back to you soon.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name, Email, Phone - Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Your Name *"
              value={formData.name}
              onChange={handleChange}
              className={`w-full rounded-lg border bg-cream px-4 py-3 text-forest transition-all placeholder:text-forest/45 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                errors.name ? "border-rust" : "border-forest/20"
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-rust">{errors.name}</p>
            )}
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Your Email *"
              value={formData.email}
              onChange={handleChange}
              className={`w-full rounded-lg border bg-cream px-4 py-3 text-forest transition-all placeholder:text-forest/45 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                errors.email ? "border-rust" : "border-forest/20"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-rust">{errors.email}</p>
            )}
          </div>
          <div>
            <input
              type="tel"
              name="phone"
              placeholder="Your Phone *"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full rounded-lg border bg-cream px-4 py-3 text-forest transition-all placeholder:text-forest/45 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                errors.phone ? "border-rust" : "border-forest/20"
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-rust">{errors.phone}</p>
            )}
          </div>
        </div>

        {/* Message Textarea */}
        <div>
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows={7}
            className={`w-full resize-none rounded-lg border bg-cream px-4 py-3 text-forest transition-all placeholder:text-forest/45 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 ${
              errors.message ? "border-rust" : "border-forest/20"
            }`}
          ></textarea>
          {errors.message && (
            <p className="mt-1 text-sm text-rust">{errors.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold px-10 text-sm font-semibold text-forest transition-colors hover:bg-wheat disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>

        {submitError && (
          <div className="rounded-lg border border-rust/40 bg-highlight px-4 py-3 text-rust">
            {submitError}
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
