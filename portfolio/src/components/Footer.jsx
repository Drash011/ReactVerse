
function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-container">

        <div className="footer-brand">

          <a href="#home" className="footer-logo">
            Drashti<span>.</span>
          </a>

          <p>
            Creating digital experiences with
            passion and purpose.
          </p>

        </div>

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>

        </div>

        <div className="footer-social">

          <h3>Follow Me</h3>

          <div className="social-icons">

            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GH
            </a>

            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              in
            </a>

            <a href="https://instagram.com/" target="_blank" rel="noreferrer">
              IG
            </a>

            <a href="https://youtube.com/" target="_blank" rel="noreferrer">
              YT
            </a>

          </div>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 Drashti Thummar. All Rights Reserved.
        </p>

        <p>
          Built with React
        </p>

      </div>

    </footer>
  );
}

export default Footer;
