
import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit() {
    if (name === "" || email === "" || message === "") {
      return;
    }

    setSuccess(true);

    setName("");
    setEmail("");
    setMessage("");

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  }

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        <div className="contact-content">

          <div className="contact-tag">
            GET IN TOUCH
          </div>

          <h2>
            Let's Work
            <span> Together.</span>
          </h2>

          <p className="contact-description">
            Have a project in mind? I'd love to hear
            about it. Let's build something amazing
            together.
          </p>

          <div className="contact-info">

            <div className="contact-info-item">
              <span className="contact-icon">✉</span>
              <p>Email Me</p>
            </div>

            <div className="contact-info-item">
              <span className="contact-icon">☎</span>
              <p>Let's Connect</p>
            </div>

            <div className="contact-info-item">
              <span className="contact-icon">⌖</span>
              <p>India</p>
            </div>

          </div>

          <div className="contact-socials">
            <a href="https://github.com/" target="_blank">GitHub ↗</a>
            <a href="https://linkedin.com/" target="_blank">LinkedIn ↗</a>
            <a href="https://instagram.com/" target="_blank">Instagram ↗</a>
          </div>

        </div>

        <div className="contact-form-wrapper">

          <div className="contact-form">

            <div className="contact-input-row">

              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>

            <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button
              type="button"
              className="contact-submit"
              onClick={handleSubmit}
            >
              Send Message ↗
            </button>

            {success && (
              <div className="contact-success">
                ✓ Message submitted successfully!
              </div>
            )}

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
