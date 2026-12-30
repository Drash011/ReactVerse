
import { useState } from "react";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");

    setTimeout(() => {
      setSubscribed(false);
    }, 3500);
  };

  return (
    <footer className="footer">

      <div className="footer-main">

        {/* BRAND */}

        <div className="footer-brand">

          <a href="#home" className="footer-logo">
            <span>❀</span>

            <div>
              <h2>BloomBox</h2>
              <small>FLOWERS · GIFTS · HAPPINESS</small>
            </div>
          </a>

          <p>
            Spreading joy through fresh flowers,
            thoughtful gifts and personalized
            hampers for every special moment.
          </p>

          <div className="footer-social-icons">
            <a href="https://instagram.com/" target="_blank" rel="noreferrer">◎</a>
            <a href="https://facebook.com/" target="_blank" rel="noreferrer">f</a>
            <a href="https://pinterest.com/" target="_blank" rel="noreferrer">p</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">in</a>
          </div>

        </div>

        {/* QUICK LINKS */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#occasions">Collections</a>
          <a href="#gifts">Gifts</a>
          <a href="#occasions">Occasions</a>
          <a href="#experience">About Us</a>
          <a href="#contact">Contact</a>

        </div>

        {/* CUSTOMER CARE */}

        <div className="footer-column">

          <h3>Customer Care</h3>

          <a href="#contact">Help Center</a>
          <a href="#contact">Track Order</a>
          <a href="#contact">Returns & Refunds</a>
          <a href="#contact">Cancellation Policy</a>
          <a href="#contact">FAQs</a>
          <a href="#contact">Shipping Policy</a>

        </div>

        {/* NEWSLETTER */}

        <div className="footer-newsletter">

          <h3>Stay Connected</h3>

          <p>
            Subscribe to our newsletter and
            receive exclusive offers and updates.
          </p>

          <form onSubmit={handleSubscribe}>

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              required
            />

            <button type="submit">
              →
            </button>

          </form>

          {subscribed && (
            <small className="subscribe-success">
              ✓ Thank you for subscribing!
            </small>
          )}

          <div className="footer-contact-info">
            <p>✉ hello@bloombox.in</p>
            <p>☎ +91 98765 43210</p>
          </div>

        </div>

      </div>

      {/* BOTTOM FOOTER */}

      <div className="footer-bottom">

        <p>
          © 2026 BloomBox. All Rights Reserved.
        </p>

        <div className="footer-legal">
          <a href="#contact">Privacy Policy</a>
          <span>|</span>
          <a href="#contact">Terms & Conditions</a>
        </div>

        <div className="payment-methods">
          <span>VISA</span>
          <span>Mastercard</span>
          <span>UPI</span>
          <span>PayPal</span>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
