import { useState } from "react";

const CONTACT_EMAIL = "rabiasayeed03@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export default function ContactPage() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Unable to send your message.");
      }

      form.reset();
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  }

  const buttonText = {
    idle: "Send message ↗",
    sending: "Sending…",
    sent: "Message sent ✓",
    error: "Try again ↗",
  }[status];

  return (
    <section className="inner-page contact-page">
      <div className="page-intro reveal">
        <span className="eyebrow">CONTACT / 01</span>
        <h1>Have a good<br /><em>idea?</em></h1>
        <p>Tell me what you’re building, what you need and where you want to take it.</p>
      </div>

      <form className="contact-form reveal delay-1" onSubmit={handleSubmit}>
        <input type="hidden" name="_subject" value="New portfolio message for Rabiya Sayeed" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="true" />

        <label>
          Name
          <input required name="name" autoComplete="name" placeholder="Your name" />
        </label>

        <label>
          Email
          <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" />
        </label>

        <label>
          Project details
          <textarea required name="message" rows="6" placeholder="Tell me a little about your project..." />
        </label>

        <button type="submit" disabled={status === "sending"} className={status === "sent" ? "is-sent" : ""}>
          {buttonText}
        </button>

        {status === "sent" && (
          <p className="form-status success" role="status">
            Thanks! Your message has been sent. I’ll get back to you soon.
          </p>
        )}

        {status === "error" && (
          <p className="form-status error" role="alert">
            {error || "The message could not be sent. Please email me directly below."}
          </p>
        )}
      </form>

      <div className="contact-meta reveal delay-2">
        <span>EMAIL</span>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <span>LOCATION</span>
        <b>India · Remote</b>
        <span>RESPONSE</span>
        <b>Usually within 1–2 business days</b>
      </div>
    </section>
  );
}
