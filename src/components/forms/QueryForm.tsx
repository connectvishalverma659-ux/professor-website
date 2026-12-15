"use client";

import { useState } from "react";

interface QueryFormData {
  name: string;
  email: string;
  contactNumber: string;
  subject: string;
  query: string;
}

export default function QueryForm() {
  const [formData, setFormData] = useState<QueryFormData>({
    name: "",
    email: "",
    contactNumber: "",
    subject: "",
    query: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof QueryFormData, string>>
  >({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "contactNumber"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate form fields
  const validateForm = () => {
    const newErrors: Partial<Record<keyof QueryFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.contactNumber) {
      newErrors.contactNumber = "Contact number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.contactNumber)) {
      newErrors.contactNumber = "Enter a valid 10-digit mobile number";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.query.trim()) {
      newErrors.query = "Query is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit your query");
      }

      alert("Your query has been submitted successfully!");

      setFormData({
        name: "",
        email: "",
        contactNumber: "",
        subject: "",
        query: "",
      });

      setErrors({});

    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full px-3">

      {/* Heading */}
      <div className="mb-8">
        <h2 className="font-[var(--font-dm-serif)] text-3xl font-bold md:text-4xl">
          Send Your Query
        </h2>

        <p className="mt-3 text-gray-600">
          Have a question? Feel free to get in touch with us.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="p-6 overflow-hidden rounded-lg shadow-md hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#E6EFFB] backdrop-blur-sm"
      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Name */}
          <div className="mb-3">
            <label htmlFor="name" className="mb-2 block text-sm font-medium">
              Name <span className="text-red-500">*</span>
            </label>

            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full bg-white rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
              Email Address <span className="text-red-500">*</span>
            </label>

            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className="w-full bg-white rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          {/* Contact Number */}
          <div className="mb-3">
            <label htmlFor="contactNumber" className="mb-2 block text-sm font-medium">
              Contact Number <span className="text-red-500">*</span>
            </label>

            <input
              id="contactNumber"
              name="contactNumber"
              type="tel"
              required
              inputMode="numeric"
              maxLength={10}
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile number"
              className="w-full bg-white rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {errors.contactNumber && (
              <p className="mt-1 text-sm text-red-600">{errors.contactNumber}</p>
            )}
          </div>

          {/* Subject */}
          <div className="mb-3">
            <label htmlFor="subject" className="mb-2 block text-sm font-medium">
              Subject <span className="text-red-500">*</span>
            </label>

            <input
              id="subject"
              name="subject"
              type="text"
              required
              value={formData.subject}
              onChange={handleChange}
              placeholder="Enter subject"
              className="w-full bg-white rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {errors.subject && (
              <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
            )}
          </div>

        </div>

        {/* Query */}
        <div className="mb-6">
          <label htmlFor="query" className="mb-2 block text-sm font-medium">
            Query <span className="text-red-500">*</span>
          </label>

          <textarea
            id="query"
            name="query"
            required
            rows={5}
            value={formData.query}
            onChange={handleChange}
            placeholder="Enter your query..."
            className="w-full bg-white resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          {errors.query && (
            <p className="mt-1 text-sm text-red-600">{errors.query}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-w-28 h-9 px-4 flex items-center justify-center text-sm text-[#F7F8F9] overflow-hidden rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-all duration-300 bg-[#1A2E4A] hover:text-gray-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Sending..." : "Send Query"}
        </button>

      </form>
    </div>
  );
}