import { useState, useEffect } from "react";

function Hero() {

  const slides = [
    {
      title: "Thoughtful Gifts",
      second: "for Every",
      highlight: "Special Moment",
      description:
        "Fresh flowers, premium gifts and curated hampers to make every occasion unforgettable.",
      image:
        "https://images.openai.com/static-rsc-4/AZyDukrgytxrnxSVBEJfmMIe0Nc5K35xUSFS4bePL8hFZUVgxaP_UjwnOHSSkZNRuyJxZ7-DiygkwwXOShBwBki5eOuOWpt0aQdI6f41WYvttiy1VaWUVQtLgNyyIFmX9hMFS1HlI0dU_sBPNoQIHEcWzbcJNlnwQ0Oalrxv_qJYgDYlNiHOAPyoRees9odY?purpose=fullsize"
    },
    {
      title: "Make Their Day",
      second: "Bloom With",
      highlight: "Happiness",
      description:
        "Send a thoughtful surprise with handpicked blooms and beautiful finishing touches.",
      image:
        "https://i.pinimg.com/736x/7b/43/6c/7b436c437ccc50f7a77f6bda4f1db960.jpg"
    },
    {
      title: "Say It With",
      second: "Flowers &",
      highlight: "Love",
      description:
        "Celebrate life's beautiful moments with gifts made to be remembered.",
      image:
        "https://images.openai.com/static-rsc-4/wIabLRW4S4KMfnSlHvryxSTlw-FTAqIGpYE1BmKcVgfGNR3-Mabb7MDFR6BGLN5cM8ihoEF4SOidcEGGHIhDu5nliKKk2LeNYQCbkxkAB61W9_XFjkPljafKKz_YxQMNtZYhyQk_-v34SnLB3E2FO0RYjCNTVo9GRZY_R5U1-G4?purpose=inline"
    }
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {

      setActive((current) =>
        (current + 1) % slides.length
      );

    }, 5000);

    return () => clearInterval(timer);

  }, []);

  const nextSlide = () => {
    setActive((current) =>
      (current + 1) % slides.length
    );
  };

  const prevSlide = () => {
    setActive((current) =>
      (current - 1 + slides.length) % slides.length
    );
  };

  const currentSlide = slides[Math.floor(active) % slides.length];

  return (
    <section
      id="home"
      className="hero-section"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(0,35,25,.96),
            rgba(0,45,31,.75),
            rgba(0,30,20,.05)
          ),
          url(${currentSlide.image})
        `
      }}
    >

      <div className="hero-content" key={active}>

        <p className="eyebrow">
          FRESH FLOWERS · PREMIUM GIFTS · PERSONALIZED SURPRISES
        </p>

        <h1>
          {currentSlide.title}
          <br />
          {currentSlide.second}
          <br />
          <em>{currentSlide.highlight}</em>
        </h1>

        <p className="hero-description">
          {currentSlide.description}
        </p>

        <div className="hero-buttons">

          <a href="#products" className="gold-button">
            Shop Now →
          </a>

          <a href="#occasions" className="outline-button">
            Explore Collections
          </a>

        </div>

      </div>

      <button
        className="hero-arrow left"
        onClick={prevSlide}
      >
        ‹
      </button>

      <button
        className="hero-arrow right"
        onClick={nextSlide}
      >
        ›
      </button>

      <div className="hero-dots">

        {slides.map((slide, index) => (

          <button
            key={index}
            className={active === index ? "dot active-dot" : "dot"}
            onClick={() => setActive(index)}
          />

        ))}

      </div>

    </section>
  );
}

export default Hero;