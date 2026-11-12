import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  Camera,
  Heart,
} from "lucide-react";

import styles from "./Footer.module.css";

function Footer() {
  const footerLinks = [
    { name: "Home", link: "#home" },
    { name: "Work", link: "#work" },
    { name: "Contact", link: "#contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      icon: Code2,
      link: "https://github.com/",
    },
    {
      name: "LinkedIn",
      icon: BriefcaseBusiness,
      link: "https://linkedin.com/",
    },
    {
      name: "Instagram",
      icon: Camera,
      link: "https://instagram.com/",
    },
  ];

  const currentYear = 2026;

  return (
    <footer className={styles.footer}>
      <div className="max-w-[1440px] mx-auto">
        <div className={styles.footerMain}>
          <div className={styles.footerBrand}>
            <a href="#home" className={styles.logo}>
              D<span>.</span>THUMMAR
            </a>

            <p>Turning ideas into meaningful digital experiences.</p>

            <div className={styles.availability}>
              <span />
              AVAILABLE FOR OPPORTUNITIES
            </div>
          </div>

          <div className={styles.footerNavigation}>
            <span className={styles.footerLabel}>EXPLORE</span>

            {footerLinks.map((item) => (
              <a key={item.name} href={item.link}>
                {item.name}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>

          <div className={styles.footerSocial}>
            <span className={styles.footerLabel}>CONNECT</span>

            <div className={styles.socialLinks}>
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>

            <a href="mailto:hello@example.com" className={styles.emailLink}>
              hello@example.com
              <ArrowUpRight size={16} />
            </a>
          </div>

          <a href="#home" className={styles.backToTop}>
            <ArrowUp size={21} />
            <span>BACK TO TOP</span>
          </a>
        </div>

        <div className={styles.footerDivider} />

        <div className={styles.footerBottom}>
          <p>© {currentYear} D. THUMMAR. ALL RIGHTS RESERVED.</p>

          <p className={styles.madeWith}>
            MADE WITH <Heart size={13} /> AND CREATIVITY
          </p>

          <span>DESIGNED TO STAND OUT.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
