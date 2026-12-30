
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      message: ""
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="contact-section">

      <div className="contact-container">

        {/* CONTACT INTRO */}

        <div className="contact-intro">

          <span className="contact-eyebrow">
            WE'RE HERE FOR YOU
          </span>

          <h2>
            Get in <em>Touch</em>
          </h2>

          <p>
            Have a question, special request or need
            help with your order? We're always happy
            to help you make someone's day special.
          </p>

        </div>

        {/* CONTACT DETAILS */}

        <div className="contact-details">

          <div className="contact-detail-item">
            <span>☎</span>
            <div>
              <h4>Call Us</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-detail-item">
            <span>✉</span>
            <div>
              <h4>Email Us</h4>
              <p>hello@bloombox.in</p>
            </div>
          </div>

          <div className="contact-detail-item">
            <span>⌖</span>
            <div>
              <h4>Visit Us</h4>
              <p>Ahmedabad, Gujarat, India</p>
            </div>
          </div>

        </div>

        {/* CONTACT FORM */}

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <div className="contact-form-row">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

          </div>

          <textarea
            name="message"
            placeholder="Write your message..."
            rows="3"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="contact-submit-button"
          >
            Send Message <span>➤</span>
          </button>

          {submitted && (
            <p className="contact-success">
              ✓ Thank you! Your message has been received.
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;
