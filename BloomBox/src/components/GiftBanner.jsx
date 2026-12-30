
function GiftBanner() {
  return (
    <section id="gifts" className="gift-banner-section">

      <div className="gift-banner-overlay"></div>

      <div className="gift-banner-content">

        <span className="gift-eyebrow">
          ✦ MADE WITH LOVE, WRAPPED WITH CARE ✦
        </span>

        <h2>
          Curated
          <br />
          <em>Gift Hampers</em>
        </h2>

        <p>
          A perfect blend of beautiful flowers,
          premium gifts and delightful surprises
          for your loved ones.
        </p>

        <a href="#personalize" className="gift-banner-button">
          Explore Hampers
          <span>→</span>
        </a>

        <div className="gift-banner-features">
          <span>✓ Premium Quality</span>
          <span>✓ Personalized Gifts</span>
        </div>

      </div>

      <div className="gift-banner-decoration">
        <span>✿</span>
        <span>✧</span>
        <span>❀</span>
      </div>

    </section>
  );
}

export default GiftBanner;
