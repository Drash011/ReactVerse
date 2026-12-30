
const benefits = [
  {
    icon: "🚚",
    title: "Same Day Delivery",
    subtitle: "In Selected Cities"
  },
  {
    icon: "🌿",
    title: "Fresh & Premium",
    subtitle: "Handpicked Flowers"
  },
  {
    icon: "🎁",
    title: "Custom Gifting",
    subtitle: "Personalized Hampers"
  },
  {
    icon: "🛡️",
    title: "Secure Payments",
    subtitle: "100% Safe & Trusted"
  }
];

function Benefits() {
  return (
    <section className="benefits-section">
      <div className="benefits-container">

        {benefits.map((item, index) => (
          <div className="benefit-card" key={index}>

            <div className="benefit-icon">
              {item.icon}
            </div>

            <div className="benefit-content">
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Benefits;
