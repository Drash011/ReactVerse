
const occasions = [
  {
    name: "Birthday",
    icon: "🎁",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=500&q=85"
  },
  {
    name: "Anniversary",
    icon: "♡",
    image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=500&q=85"
  },
  {
    name: "Get Well Soon",
    icon: "✿",
    image: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=500&q=85"
  },
  {
    name: "Romantic",
    icon: "♡",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=500&q=85"
  },
  {
    name: "Congratulations",
    icon: "☆",
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=500&q=85"
  },
  {
    name: "Corporate Gifting",
    icon: "▣",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=500&q=85"
  }
];

function Occasions() {
  return (
    <section id="occasions" className="section-wrap occasions-section">

      <div className="section-heading">
        <span className="heading-flourish">⌁</span>

        <h2>
          Shop by <em>Occasion</em>
        </h2>

        <span className="heading-flourish">⌁</span>

        <p>
          Find the perfect flowers and gifts for life's special occasions.
        </p>
      </div>

      <div className="occasion-grid">

        {occasions.map((item, index) => (

          <a
            href="#products"
            className="occasion-card"
            key={index}
          >

            <div
              className="occasion-photo"
              style={{
                backgroundImage: `url(${item.image})`
              }}
            />

            <div className="occasion-label">
              <span>{item.icon}</span>
              {item.name}
            </div>

          </a>

        ))}

      </div>

    </section>
  );
}

export default Occasions;
