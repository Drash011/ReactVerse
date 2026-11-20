
import { useState, useEffect } from "react";

function Slider() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => Math.floor((prev + 1) % 3));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  function nextSlide() {
    setSlide((prev) => Math.floor((prev + 1) % 3));
  }

  function previousSlide() {
    setSlide((prev) => Math.floor((prev - 1 + 3) % 3));
  }

  return (
    <section className="slider-section" id="home">

      <button
        className="slider-arrow slider-prev"
        onClick={previousSlide}
      >
        ‹
      </button>

      <div className="slider-container">

        <div className="slider-content">

          <div className="slider-tag">
            <span>&lt;/&gt;</span> FRONTEND DEVELOPER
          </div>

          {slide === 0 && (
            <div className="slide-text">
              <h1>
                Turning Ideas
                <br />
                Into Real &amp; Scalable
                <br />
                <span>Web Experiences.</span>
              </h1>

              <p>
                I design and build modern, responsive and
                user-friendly web applications with clean
                code and creative UI.
              </p>
            </div>
          )}

          {slide === 1 && (
            <div className="slide-text">
              <h1>
                Creativity Meets
                <br />
                Technology &
                <br />
                <span>Innovation.</span>
              </h1>

              <p>
                Transforming creative ideas into beautiful
                digital experiences through modern frontend
                technologies.
              </p>
            </div>
          )}

          {slide === 2 && (
            <div className="slide-text">
              <h1>
                Building The
                <br />
                Future Of
                <br />
                <span>Web Development.</span>
              </h1>

              <p>
                Passionate about creating interactive,
                scalable and responsive websites that
                make a difference.
              </p>
            </div>
          )}

          <div className="slider-buttons">
            <a href="#work" className="slider-primary-btn">
              View My Work ↗
            </a>

            <a href="#contact" className="slider-secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="slider-dots">

            <button
              className={slide === 0 ? "slider-dot active" : "slider-dot"}
              onClick={() => setSlide(0)}
            />

            <button
              className={slide === 1 ? "slider-dot active" : "slider-dot"}
              onClick={() => setSlide(1)}
            />

            <button
              className={slide === 2 ? "slider-dot active" : "slider-dot"}
              onClick={() => setSlide(2)}
            />

          </div>

        </div>

        <div className="slider-visual">

          <div className="glow-circle"></div>

          <div className="floating-tech react-tech">
            <span>⚛</span>
            <small>React</small>
          </div>

          <div className="floating-tech js-tech">
            <span>JS</span>
          </div>

          <div className="floating-tech angular-tech">
            <span>A</span>
            <small>Angular</small>
          </div>

          <div className="floating-tech ts-tech">
            <span>TS</span>
          </div>

          <div className="laptop">
            <div className="laptop-screen">

              <div className="laptop-topbar">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="code-editor">

                <div className="code-sidebar">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="code-lines">
                  <span className="code-purple"></span>
                  <span className="code-blue"></span>
                  <span className="code-green"></span>
                  <span className="code-yellow"></span>
                  <span className="code-purple"></span>
                  <span className="code-blue"></span>
                  <span className="code-green"></span>
                  <span className="code-yellow"></span>
                  <span className="code-purple"></span>
                  <span className="code-blue"></span>
                </div>

              </div>

            </div>

            <div className="laptop-base"></div>

          </div>

        </div>

      </div>

      <div className="slider-counter">
        0{slide + 1} <span>/ 03</span>
      </div>

      <button
        className="slider-arrow slider-next"
        onClick={nextSlide}
      >
        ›
      </button>

    </section>
  );
}

export default Slider;
