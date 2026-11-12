import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveDown } from "lucide-react";

import styles from "./Slider.module.css";

function Slider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      subtitle: "CREATIVE DEVELOPER",
      title: "Building Digital Experiences.",
      description:
        "I transform creative ideas into meaningful digital experiences through modern web technologies.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=2000",
      label: "01 / 03",
    },
    {
      id: 2,
      subtitle: "FULL STACK DEVELOPER",
      title: "Design Meets Technology.",
      description:
        "Creating beautiful, scalable and powerful applications with attention to every detail.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=2000",
      label: "02 / 03",
    },
    {
      id: 3,
      subtitle: "FRONTEND DEVELOPER",
      title: "Ideas Into Reality.",
      description:
        "Crafting modern interfaces that connect people, creativity and technology.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=2000",
      label: "03 / 03",
    },
  ];

  useEffect(() => {
    const sliderInterval = setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % slides.length);
    }, 4000);

    return () => clearInterval(sliderInterval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((previous) => (previous + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (previous) => (previous + slides.length - 1) % slides.length,
    );
  };

  const slide = slides[currentSlide];
  const progress = Math.floor(((currentSlide + 1) / slides.length) * 100);

  return (
    <section id="home" className={styles.sliderSection}>
      <div
        className={styles.background}
        style={{ backgroundImage: `url(${slide.image})` }}
      />

      <div className={styles.overlay} />

      <div className={`${styles.container} relative z-10`}>
        <div className={styles.topBar}>
          <span>PORTFOLIO / 2026</span>
          <span>INDEPENDENT DEVELOPER</span>
        </div>

        <div className={styles.heroContent} key={slide.id}>
          <div className={styles.subtitle}>
            <span />
            {slide.subtitle}
          </div>

          <h1 className={styles.title}>{slide.title}</h1>

          <p className={styles.description}>{slide.description}</p>

          <a href="#work" className={styles.heroButton}>
            Explore My Work
            <ArrowUpRight size={19} />
          </a>
        </div>

        <div className={styles.bottomBar}>
          <div className="flex items-center gap-3">
            <button
              onClick={previousSlide}
              className={styles.controlButton}
              aria-label="Previous slide"
            >
              <ArrowLeft size={19} />
            </button>

            <button
              onClick={nextSlide}
              className={styles.controlButton}
              aria-label="Next slide"
            >
              <ArrowRight size={19} />
            </button>
          </div>

          <div className={styles.progressContainer}>
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFill}
                style={{ width: `${progress}%` }}
              />
            </div>

            <span>{slide.label}</span>
          </div>

          <a href="#work" className={styles.scrollLink}>
            SCROLL TO EXPLORE
            <MoveDown size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Slider;
