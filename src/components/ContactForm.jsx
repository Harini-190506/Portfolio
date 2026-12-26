import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { contact } from "../data/portfolio.js";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = `Portfolio enquiry from ${name}`;
    const body = `From: ${name}\nReply to: ${email}\n\n${message}`;
    const gmailUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      `&to=${encodeURIComponent(contact.email)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    const draftWindow = window.open(gmailUrl, "_blank", "noopener,noreferrer");
    if (!draftWindow) {
      window.location.assign(gmailUrl);
    }
    setStatus("Gmail should open with your message ready to review and send.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        <span>Your name</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        <span>Email address</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </label>
      <label>
        <span>Your message</span>
        <textarea name="message" rows="4" required />
      </label>
      <button className="button button-dark form-submit" type="submit">
        Send via email <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      <p className="form-note" role="status" aria-live="polite">
        {status ||
          "This opens Gmail with your message ready to review and send."}
      </p>
    </form>
  );
}
