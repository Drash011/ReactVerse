
function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        <div className="about-image-wrapper">

          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000"
            alt="Developer workspace with laptop"
            className="about-image"
          />

          <div className="about-image-overlay"></div>

          <div className="about-image-tag">
            <span>&lt;/&gt;</span>
            Creative Developer
          </div>

        </div>

        <div className="about-content">

          <div className="about-tag">
            ABOUT ME
          </div>

          <h2>
            Know More <span>About Me.</span>
          </h2>

          <p className="about-description">
            I'm Drashti Thummar, a passionate Full Stack
            Developer with a focus on frontend development.
            I love building creative, interactive and
            real-world web applications with modern
            technologies and beautiful user interfaces.
          </p>

          <div className="about-details">

            <div className="about-detail-card">
              <div className="about-detail-icon">
                <span>♙</span>
              </div>

              <div>
                <h3>Developer</h3>
                <p>Full Stack</p>
              </div>
            </div>

            <div className="about-detail-card">
              <div className="about-detail-icon">
                <span>⌘</span>
              </div>

              <div>
                <h3>Projects</h3>
                <p>Web Development</p>
              </div>
            </div>

            <div className="about-detail-card">
              <div className="about-detail-icon">
                <span>♡</span>
              </div>

              <div>
                <h3>Passionate</h3>
                <p>Creative & Innovative</p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
