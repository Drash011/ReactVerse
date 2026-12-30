
const steps = [
  {
    icon: "🛒",
    title: "1. Choose",
    description: "Pick from our wide range of beautiful flowers and gifts."
  },
  {
    icon: "🎁",
    title: "2. Personalize",
    description: "Add a message, select wrapping and make it unique."
  },
  {
    icon: "🚚",
    title: "3. Deliver",
    description: "We deliver it fresh and on time to their doorstep."
  }
];

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai, India",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=85",
    rating: 5,
    message: "The flowers were fresh, beautifully wrapped and delivered right on time! Absolutely loved the service."
  },
  {
    id: 2,
    name: "Rohan Mehta",
    location: "Ahmedabad, India",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=85",
    rating: 5,
    message: "Amazing experience! The gift hamper was so premium and my partner loved it. Highly recommend BloomBox!"
  },
  {
    id: 3,
    name: "Aditi Desai",
    location: "Surat, India",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=85",
    rating: 5,
    message: "Such a beautiful collection and the customization options are just perfect. Will definitely order again!"
  }
];

const gallery = [
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=400&q=85",
  "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=400&q=85",
  "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=400&q=85",
  "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=400&q=85",
  "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=400&q=85",
  "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=400&q=85"
];

function Experience() {
  return (
    <section
      id="experience"
      className="experience-section"
    >

      {/* HOW BLOOMBOX WORKS */}

      <div className="experience-heading">

        <span>✧</span>

        <h2>
          How BloomBox <em>Works</em>
        </h2>

        <span>✧</span>

        <p>
          Gifting made simple, quick and joyful.
        </p>

      </div>

      <div className="steps-container">

        {steps.map((step, index) => (

          <div className="experience-step" key={step.title}>

            <div className="experience-step-icon">
              {step.icon}
            </div>

            <div className="experience-step-content">

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>

            {index !== steps.length - 1 && (
              <div className="experience-arrow">
                ⟶
              </div>
            )}

          </div>

        ))}

      </div>

      {/* CUSTOMER REVIEWS */}

      <div className="experience-heading reviews-title">

        <h2>
          What Our Customers <em>Say</em>
        </h2>

        <p>
          Real stories from our happy customers.
        </p>

      </div>

      <div className="reviews-container">

        {reviews.map((review) => (

          <div className="review-card" key={review.id}>

            <img
              src={review.image}
              alt={review.name}
            />

            <div className="review-content">

              <div className="review-rating">
                {"★".repeat(review.rating)}
              </div>

              <p>
                "{review.message}"
              </p>

              <h4>
                — {review.name}
              </h4>

              <small>{review.location}</small>

            </div>

          </div>

        ))}

      </div>

      {/* INSTAGRAM */}

      <div className="instagram-heading">

        <h3>
          ◎ Follow Us on Instagram
        </h3>

        <span>
          A little glimpse of our floral world
        </span>

        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          #BloomBox
        </a>

      </div>

      <div className="instagram-gallery">

        {gallery.map((image, index) => (

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="instagram-image"
            key={index}
          >

            <img
              src={image}
              alt={`BloomBox floral inspiration ${index + 1}`}
            />

            <div className="instagram-overlay">
              <span>♡</span>
            </div>

          </a>

        ))}

      </div>

    </section>
  );
}

export default Experience;
