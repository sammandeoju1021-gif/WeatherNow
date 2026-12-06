
import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  }

  return (
    <div className="page-container">
      <section className="contact-section">
        <span className="section-label">GET IN TOUCH</span>

        <h1>
          Let's talk <span>weather.</span>
        </h1>

        <p>
          Have a question or suggestion? We'd love to hear from you.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="Write your message..."
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Send Message →
          </button>

          {submitted && (
            <p role="status" className="success-message">
              Thank you! Your message has been submitted.
            </p>
          )}
        </form>
      </section>
    </div>
  );
}

export default Contact;
