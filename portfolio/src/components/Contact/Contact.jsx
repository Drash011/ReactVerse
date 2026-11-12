import { useState } from "react";

import {
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  Camera,
  Mail,
  Send,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import styles from "./Contact.module.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: Code2,
      url: "https://github.com/",
    },
    {
      name: "LinkedIn",
      icon: BriefcaseBusiness,
      url: "https://linkedin.com/",
    },
    {
      name: "Instagram",
      icon: Camera,
      url: "https://instagram.com/",
    },
  ];

  return (
    <section id="contact" className={styles.contactSection}>
      <div className="max-w-[1440px] mx-auto">
        <div className={styles.sectionLabel}>
          <MessageCircle size={16} />
          LET'S CONNECT
        </div>

        <div className={styles.contactGrid}>
          <div className={styles.contactLeft}>
            <span className={styles.eyebrow}>HAVE A PROJECT IN MIND?</span>

            <h2>
              Let's make
              <br />
              something
              <br />
              <span>amazing.</span>
            </h2>

            <p className={styles.contactDescription}>
              Have an exciting idea or looking for a developer to bring your
              vision to life? I'd love to hear about your next project.
            </p>

            <a href="mailto:hello@example.com" className={styles.emailLink}>
              <span className={styles.emailIcon}>
                <Mail size={19} />
              </span>

              <span>
                <small>EMAIL ME AT</small>
                hello@example.com
              </span>

              <ArrowUpRight size={20} />
            </a>

            <div className={styles.socialSection}>
              <span>FOLLOW MY JOURNEY</span>

              <div className={styles.socialLinks}>
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={styles.formWrapper}>
            <div className={styles.formHeading}>
              <div>
                <span>START A CONVERSATION</span>
                <h3>Send me a message.</h3>
              </div>

              <Send size={23} />
            </div>

            <form className={styles.contactForm} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <label htmlFor="contact-name">YOUR NAME</label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="contact-email">EMAIL ADDRESS</label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="contact-message">YOUR MESSAGE</label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your project..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className={styles.submitButton}>
                Send Message
                <ArrowUpRight size={19} />
              </button>

              {success && (
                <div className={styles.successMessage}>
                  <CheckCircle2 size={19} />
                  Your message has been submitted successfully!
                </div>
              )}
            </form>

            <div className={styles.formFooter}>
              <span>© AVAILABLE FOR NEW OPPORTUNITIES</span>
              <span className={styles.onlineStatus}>
                <span />
                AVAILABLE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
