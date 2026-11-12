import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers3
} from "lucide-react";

import styles from "./Work.module.css";

function Work() {
  const projects = [
    {
      id: "01",
      name: "NOIRÉ",
      category: "LUXURY E-COMMERCE",
      description:
        "An elegant jewelry shopping experience with a premium visual identity and modern interface.",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200",
      technologies: ["React", "JavaScript", "CSS Modules"],
      year: "2026",
      type: "E-Commerce"
    },
    {
      id: "02",
      name: "ANALYTICA",
      category: "BUSINESS INTELLIGENCE",
      description:
        "A powerful analytics dashboard designed to visualize business performance and insights.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",
      technologies: ["React", "Tailwind CSS", "Chart.js"],
      year: "2026",
      type: "Dashboard"
    },
    {
      id: "03",
      name: "SMARTMART",
      category: "DIGITAL COMMERCE",
      description:
        "A modern e-commerce platform focused on clean design and a seamless shopping experience.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200",
      technologies: ["React", "CSS Modules", "JavaScript"],
      year: "2026",
      type: "Web Application"
    }
  ];

  return (
    <section id="work" className={styles.workSection}>

      <div className="max-w-[1440px] mx-auto">

        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionLabel}>
              <Layers3 size={15} />
              SELECTED PROJECTS
            </span>

            <h2>
              My Creative <span>Work.</span>
            </h2>
          </div>

          <p>
            A collection of ideas, experiments and digital
            experiences brought to life through creativity
            and technology.
          </p>
        </div>

        <div className={styles.projectGrid}>

          {projects.map((project) => (
            <article
              className={styles.projectCard}
              key={project.id}
            >

              <div className={styles.projectImage}>

                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                />

                <span className={styles.projectNumber}>
                  {project.id}
                </span>

                <span className={styles.projectType}>
                  {project.type}
                </span>

                <a
                  href="#contact"
                  className={styles.projectArrow}
                  aria-label={`Discuss ${project.name} project`}
                >
                  <ArrowUpRight size={23} />
                </a>

              </div>

              <div className={styles.projectDetails}>

                <div className={styles.projectInfo}>
                  <div>
                    <span className={styles.projectCategory}>
                      {project.category}
                    </span>

                    <h3>{project.name}</h3>
                  </div>

                  <span className={styles.projectYear}>
                    {project.year}
                  </span>
                </div>

                <p className={styles.projectDescription}>
                  {project.description}
                </p>

                <div className={styles.projectFooter}>

                  <div className={styles.technologyList}>
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className={styles.projectLinks}>
                    <a href="#contact" aria-label="GitHub">
                      <Code2 size={17} />
                    </a>

                    <a href="#contact" aria-label="Project preview">
                      <ExternalLink size={17} />
                    </a>
                  </div>

                </div>

              </div>

            </article>
          ))}

        </div>

        <div className={styles.workBottom}>
          <span>MORE IDEAS. MORE POSSIBILITIES.</span>

          <a href="#contact">
            Have a project in mind?
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Work;
