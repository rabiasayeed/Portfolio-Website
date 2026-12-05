import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <section className="contact section-space" id="contact">
      <div className="contact-head reveal">
        <span className="section-number">04</span>
        <p className="eyebrow">Have a project in mind?</p>
        <h2>Let&apos;s make it <em>move.</em></h2>
        <p>Have an idea, opportunity or collaboration? Send a message and let&apos;s start a conversation.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-details reveal">
          <a href="mailto:rabiasayeed03@gmail.com">
            <span>Email</span>
            rabiasayeed03@gmail.com ↗
          </a>
          <div>
            <span>Based in</span>
            India · Available remotely
          </div>
          <div>
            <span>Focus</span>
            MERN · React · UI
          </div>
        </div>

        <form className="contact-form reveal delay-1" onSubmit={handleSubmit}>
          <label>
            Your name
            <input required type="text" name="name" placeholder="Jane Doe" />
          </label>
          <label>
            Your email
            <input required type="email" name="email" placeholder="jane@example.com" />
          </label>
          <label>
            Tell me about it
            <textarea required name="message" placeholder="I have an idea for..." />
          </label>
          <button type="submit" className="primary-button">
            {sent ? "Message ready ✓" : "Send message ↗"}
          </button>
          {sent && <p className="form-note">Thanks! The demo form captured your message. Connect it to your email service to send it for real.</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
