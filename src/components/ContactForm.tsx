"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [whatsAppLink, setWhatsAppLink] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fields = [
      ["Name", formData.get("name")],
      ["Email or phone", formData.get("contact")],
      ["Project type", formData.get("projectType")],
      ["When", formData.get("timing") || "Flexible / not sure yet"],
      ["Project details", formData.get("message")],
    ];
    const message = fields.map(([label, value]) => `${label}: ${value}`).join("\n");
    const url = `https://wa.me/2348180095009?text=${encodeURIComponent(`New project enquiry\n\n${message}`)}`;

    setWhatsAppLink(url);
    setStatus("Your message is ready in WhatsApp. Review it there and press send to submit your enquiry.");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <p className="eyebrow">START A PROJECT</p>
        <p>Tell me a little about what you have in mind.</p>
      </div>
      <div className="contact-form-fields">
        <label className="contact-field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="contact-field">
          <span>Email or phone</span>
          <input name="contact" type="text" autoComplete="off" placeholder="you@example.com or +234…" required />
        </label>
        <label className="contact-field">
          <span>Project type</span>
          <select name="projectType" defaultValue="" required>
            <option value="" disabled>Select a project type</option>
            <option>Property film</option>
            <option>Event coverage</option>
            <option>Brand or commercial</option>
            <option>Creative collaboration</option>
            <option>Other</option>
          </select>
        </label>
        <label className="contact-field">
          <span>Timing <em>optional</em></span>
          <input name="timing" type="text" placeholder="e.g. March 2027" />
        </label>
        <label className="contact-field contact-field-wide">
          <span>Project details</span>
          <textarea name="message" rows={4} placeholder="Location, dates, and what you want to capture…" required />
        </label>
      </div>
      <div className="contact-form-submit-row">
        <button className="contact-form-submit" type="submit">CONTINUE TO WHATSAPP <span aria-hidden="true">↗</span></button>
        <p className="contact-form-privacy">Your details are included in a WhatsApp draft and sent only when you press send. This site doesn’t store form submissions.</p>
      </div>
      {status && (
        <p className="contact-form-status" role="status">
          {status} {whatsAppLink && <a href={whatsAppLink} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>}
        </p>
      )}
    </form>
  );
}
