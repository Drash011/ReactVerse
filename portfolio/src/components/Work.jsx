function Work() {
  return (
    <section className="work-section" id="work">
      <div className="section-heading">
        <span className="section-subtitle">MY PORTFOLIO</span>
        <h2>Featured <span>Projects</span></h2>
        <p>Some of my recent work and creative projects.</p>
      </div>

      <div className="work-grid">
        <div className="work-card">
          <div className="work-image">
            <img src="src/assets/pr-1.png" alt="SmartMart project" />
            <div className="work-overlay">
              <a href="#contact">View Project</a>
            </div>
          </div>
          <div className="work-content">
            <span className="work-number">01</span>
            <h3>SmartMart</h3>
            <p>A modern e-commerce website with product browsing and shopping features.</p>
            <div className="work-tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>CSS</span>
            </div>
          </div>
        </div>

        <div className="work-card">
          <div className="work-image">
            <img src="src/assets/pr-2.png" alt="Theme Change App" />
            <div className="work-overlay">
              <a href="#contact">View Project</a>
            </div>
          </div>
          <div className="work-content">
            <span className="work-number">02</span>
            <h3>Theme Change App</h3>
            <p>A stylish theme-switching application with an interactive dark and light mode toggle.</p>
            <div className="work-tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>CSS</span>
            </div>
          </div>
        </div>

        <div className="work-card">
          <div className="work-image">
            <img src="src/assets/pr-3.png" alt="Stopwatch App" />
            <div className="work-overlay">
              <a href="#contact">View Project</a>
            </div>
          </div>
          <div className="work-content">
            <span className="work-number">03</span>
            <h3>Stopwatch App</h3>
            <p>A modern stopwatch with activity tracking, time controls and an activity log.</p>
            <div className="work-tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>CSS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Work;