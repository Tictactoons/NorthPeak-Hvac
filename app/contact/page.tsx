"use client";
import { useState } from "react";
import { companyInfo } from "@/data/company";
import { Mail, MapPin, Phone } from "lucide-react";


export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const initialFormData = {
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  };

  const initialTouched = {
    name: false,
    email: false,
    phone: false,
    service: false,
    message: false,
  };

  const [formData, setFormData] = useState(initialFormData);

  const [touched, setTouched] = useState(initialTouched);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setIsSubmitted(false);
  };

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !isNameValid ||
      !isEmailValid ||
      !isPhoneValid ||
      !isServiceSelected ||
      !isMessageValid
    ) {
      setTouched({
        name: true,
        email: true,
        phone: true,
        service: true,
        message: true,
      });

      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setIsSubmitted(false);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setFormData(initialFormData);
      setTouched(initialTouched);
      setIsSubmitted(true);
      setErrorMessage("");
    } catch (error) {
      console.error("Form submission error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isNameValid =
    formData.name.trim().length >= 3 && formData.name.trim().length <= 50;

  const isNameEmpty = formData.name.trim() === "";

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);

  const isEmailEmpty = formData.email.trim() === "";

  const isPhoneValid = /^[0-9+\-\s()]{7,20}$/.test(formData.phone);

  const isPhoneEmpty = formData.phone.trim() === "";

  const isServiceSelected = formData.service !== "";

  const isMessageValid =
    formData.message.trim().length >= 10 &&
    formData.message.trim().length <= 1000;

  const isMessageEmpty = formData.message.trim() === "";

  return (
    <main>
      {/* Contact Hero */}
      <section className="bg-muted py-20">
        <div className="mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Contact Us
          </p>

          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">
            Let&apos;s Get Your Comfort Back
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Have a question, need a repair, or ready to schedule a service? Get
            in touch with the NorthPeak team.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="rounded-lg border p-6">
            <Phone className="h-6 w-6 text-primary" />

            <h2 className="mt-4 text-xl font-semibold">Phone</h2>

            <p className="mt-2 text-muted-foreground">{companyInfo.phone}</p>
          </div>

          <div className="rounded-lg border p-6">
            <Mail className="h-6 w-6 text-primary" />

            <h2 className="mt-4 text-xl font-semibold">Email</h2>

            <p className="mt-2 text-muted-foreground">{companyInfo.email}</p>
          </div>

          <div className="rounded-lg border p-6">
            <MapPin className="h-6 w-6 text-primary" />

            <h2 className="mt-4 text-xl font-semibold">Address</h2>

            <p className="mt-2 text-muted-foreground">{companyInfo.address}</p>
          </div>
        </div>
      </section>

      <section className="bg-muted py-20">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Send Us a Message
            </p>

            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Tell Us How We Can Help
            </h2>

            <p className="mt-4 text-muted-foreground">
              Fill out the form below and our team will get back to you as soon
              as possible.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            {isSubmitted && (
              <div className="mb-6 rounded-md border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-700">
                Message sent successfully! We&apos;ll get back to you as soon as
                possible.
              </div>
            )}

            {errorMessage && (
              <div className="mb-6 rounded-md border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
                {errorMessage}
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  required
                  onChange={handleChange}
                  onBlur={() => handleBlur("name")}
                  placeholder="Your name"
                  maxLength={50}
                  className={`mt-2 w-full rounded-md border bg-background px-4 py-3 text-sm outline-none transition-colors ${
                    touched.name
                      ? isNameValid
                        ? "border-green-500 focus:ring-2 focus:ring-green-500"
                        : "border-destructive focus:ring-2 focus:ring-destructive"
                      : "focus:ring-2 focus:ring-primary"
                  }`}
                />

                {touched.name && isNameEmpty && (
                  <p className="mt-1 text-sm text-destructive">
                    Name is required.
                  </p>
                )}

                {touched.name && !isNameEmpty && !isNameValid && (
                  <p className="mt-1 text-sm text-destructive">
                    Name must be between 3 and 50 characters.
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={() => handleBlur("email")}
                  placeholder="you@example.com"
                  className={`mt-2 w-full rounded-md border bg-background px-4 py-3 text-sm outline-none transition-colors ${
                    touched.email
                      ? isEmailValid
                        ? "border-green-500 focus:ring-2 focus:ring-green-500"
                        : "border-destructive focus:ring-2 focus:ring-destructive"
                      : "focus:ring-2 focus:ring-primary"
                  }`}
                />

                {touched.email && isEmailEmpty && (
                  <p className="mt-1 text-sm text-destructive">
                    Email is required.
                  </p>
                )}

                {touched.email && !isEmailEmpty && !isEmailValid && (
                  <p className="mt-1 text-sm text-destructive">
                    Please enter a valid email address.
                  </p>
                )}
              </div>
            </div>

            <div>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                required
                onChange={(event) => {
                  const value = event.target.value;

                  if (/^[0-9+\-\s()]*$/.test(value)) {
                    setFormData((prev) => ({
                      ...prev,
                      phone: value,
                    }));
                  }
                }}
                onBlur={() => handleBlur("phone")}
                placeholder="Your phone number"
                maxLength={20}
                className={`mt-2 w-full rounded-md border bg-background px-4 py-3 text-sm outline-none transition-colors ${
                  touched.phone
                    ? isPhoneValid
                      ? "border-green-500 focus:ring-2 focus:ring-green-500"
                      : "border-destructive focus:ring-2 focus:ring-destructive"
                    : "focus:ring-2 focus:ring-primary"
                }`}
              />
              {touched.phone && isPhoneEmpty && (
                <p className="mt-1 text-sm text-destructive">
                  Phone number is required.
                </p>
              )}

              {touched.phone && !isPhoneEmpty && !isPhoneValid && (
                <p className="mt-1 text-sm text-destructive">
                  Please enter a valid phone number.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="service" className="text-sm font-medium">
                Service
              </label>

              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                onBlur={() => handleBlur("service")}
                required
                className="mt-2 w-full rounded-md border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select a service</option>
                <option value="air-conditioning">Air Conditioning</option>
                <option value="heating-systems">Heating Systems</option>
                <option value="hvac-repairs">HVAC Repairs</option>
                <option value="plumbing-installation">
                  Plumbing Installation
                </option>
                <option value="drain-cleaning">Drain Cleaning</option>
                <option value="consultation-and-maintenance">
                  Consultation & Maintenance
                </option>
              </select>

              {touched.service && !isServiceSelected && (
                <p className="mt-1 text-sm text-destructive">
                  Please select a service.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onBlur={() => handleBlur("message")}
                required
                rows={6}
                maxLength={1000}
                placeholder="Tell us about what you need help with..."
                className="mt-2 w-full resize-none rounded-md border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
              />

              {touched.message && isMessageEmpty && (
                <p className="mt-1 text-sm text-destructive">
                  Message is required.
                </p>
              )}

              {touched.message && !isMessageEmpty && !isMessageValid && (
                <p className="mt-1 text-sm text-destructive">
                  Message must be between 10 and 1000 characters.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
