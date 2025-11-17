"use client";

import { FormEvent, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
type FormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function ContactUs() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResult("Sending...");
    try {
      setSubmitting(true);
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as
        | string
        | undefined;
      const formEl = e.currentTarget;
      const data = new FormData(formEl);
      if (accessKey) {
        data.append("access_key", accessKey);
      } else {
        console.warn("Missing VITE_WEB3FORMS_ACCESS_KEY env var");
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });

      const json = await response.json();
      if (json.success) {
        setResult("Form submitted successfully.");
        setForm(initialState);
        formEl.reset();
      } else {
        console.error("Web3Forms Error", json);
        setResult(json.message || "Submission failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setResult("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <Header />
      {/* Hero / Header Bar */}
      <div className="text-center pt-32 bg-background">
        <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
          Contact Us
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          Reach out to us.
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Have a question or want to work together? Get in touch with us.
        </p>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Form */}
          <Card className="lg:col-span-2 p-6 md:p-8 border-border/50">
            <h2 className="text-lg font-semibold text-foreground mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={onSubmit} className="space-y-6">
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-muted-foreground"
                  >
                    Full Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, name: e.target.value }))
                    }
                    className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-muted-foreground"
                  >
                    Email Address <span className="text-primary">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, email: e.target.value }))
                    }
                    className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-muted-foreground"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, phone: e.target.value }))
                    }
                    className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-muted-foreground"
                  >
                    Subject <span className="text-primary">*</span>
                  </label>
                  <div className="mt-1 relative">
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, subject: e.target.value }))
                      }
                      className="w-full appearance-none rounded-md border border-border bg-background px-3 py-2 pr-10 text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>
                      <option>General Inquiry</option>
                      <option>Partnership</option>
                      <option>Support</option>
                      <option>Feedback</option>
                    </select>
                    <svg
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-muted-foreground"
                >
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, message: e.target.value }))
                  }
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex justify-start">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="gap-2 font-semibold"
                >
                  {submitting ? "Sending..." : "Send Message"}
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
            {result ? (
              <p className="mt-4 text-sm text-muted-foreground">{result}</p>
            ) : null}
          </Card>

          {/* Right: Contact Info */}
          <div className="space-y-8">
            <Card className="p-6 md:p-8 border-border/50">
              <h3 className="text-lg font-semibold text-foreground mb-6">
                Contact Information
              </h3>

              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Head Office
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Balkhu, Ward no. 14
                      <br />
                      Kathmandu, Bagmati 44600
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Phone</p>
                    <a
                      href="tel:+9779851172721"
                      className="text-sm text-muted-foreground"
                    >
                      +977 9851172721
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Email</p>
                    <a
                      href="mailto:corporate.capitalgain@capitalgain.com.np"
                      className="text-sm text-muted-foreground"
                    >
                      corporate.capitalgain@gmail.com
                    </a>
                  </div>
                </li>{" "}
              </ul>

              {/* Socials */}
              <div className="mt-8">
                <p className="text-sm font-medium text-foreground mb-3">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {[
                    { Icon: Facebook, label: "Facebook" },
                    { Icon: Twitter, label: "Twitter" },
                    { Icon: Instagram, label: "Instagram" },
                    { Icon: Linkedin, label: "LinkedIn" },
                  ].map(({ Icon, label }, i) => (
                    <a
                      key={i}
                      href="#"
                      aria-label={label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </Card>

            {/* Business Hours Box */}
            <Card className="p-6 md:p-8 border-border/50">
              <h4 className="text-sm font-semibold text-foreground mb-4">
                Business Hours
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Monday – Friday</span>
                  <span className="font-medium text-foreground">
                    9:30 AM – 5:30 PM
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="font-medium text-foreground">Closed</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="font-medium text-foreground">Closed</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
}
