"use client";

import { useState } from "react";
import { CONTACT_EMAIL, PRODUCTS } from "@/lib/site-content";
import { OFFERINGS } from "@/lib/offerings";

export function ContactForm({
  initialProduct,
  initialMessage,
}: {
  initialProduct: string;
  initialMessage: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [product, setProduct] = useState(initialProduct);
  const [message, setMessage] = useState(initialMessage);
  const [feedback, setFeedback] = useState("");
  const productName =
    PRODUCTS.find((item) => item.slug === product)?.name ||
    OFFERINGS.find((item) => "offering:" + item.slug === product)?.name ||
    "General enquiry";
  const body = `Name: ${name}\nEmail: ${email}\nOrganisation: ${organisation || "Not specified"}\nInterest: ${productName}\n\n${message}`;
  const subject = `Vyoma Labs | ${productName}`;

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(
        `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`,
      );
      setFeedback(
        "Enquiry copied. Paste it into an email to hello@vyomalabs.ai.",
      );
    } catch {
      setFeedback(
        "Clipboard access is unavailable. You can email your enquiry directly to hello@vyomalabs.ai.",
      );
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setFeedback(
          "Your enquiry is ready for your email application. Review and send it there. If it does not open, use Copy enquiry.",
        );
      }}
    >
      <div className="form-grid">
        <label htmlFor="contact-name">
          Full name
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label htmlFor="contact-email">
          Email address
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
      </div>
      <label htmlFor="contact-organisation">
        Organisation{" "}
        <span className="font-normal text-muted-foreground">(optional)</span>
        <input
          id="contact-organisation"
          name="organisation"
          autoComplete="organization"
          maxLength={150}
          value={organisation}
          onChange={(e) => setOrganisation(e.target.value)}
        />
      </label>
      <label htmlFor="contact-product">
        Area of interest
        <select
          id="contact-product"
          name="product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        >
          <option value="">General enquiry</option>
          <optgroup label="Products">
            {PRODUCTS.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Project capabilities">
            {OFFERINGS.map((item) => (
              <option key={item.slug} value={"offering:" + item.slug}>
                {item.name}
              </option>
            ))}
          </optgroup>
        </select>
      </label>
      <label htmlFor="contact-message">
        Your requirements
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={3000}
          placeholder="Describe your workflow, the information involved, and the outcome you need."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <p className="text-sm leading-6 text-muted-foreground">
        Prepare an email to our team. You can review it in your email
        application before sending.
      </p>
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="button-primary">
          Prepare email
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={copyEnquiry}
        >
          Copy enquiry
        </button>
      </div>
      <p role="status" className="text-sm leading-6 text-brand">
        {feedback}
      </p>
    </form>
  );
}
