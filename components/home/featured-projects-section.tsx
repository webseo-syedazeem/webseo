import { Container } from "@/components/ui";
import { featuredProjects } from "@/config/projects";

import { ProjectCard } from "./project-card";
import styles from "./featured-projects-section.module.css";

export function FeaturedProjectsSection() {
  return (
    <section
      aria-labelledby="featured-projects-heading"
      className={`${styles.section} theme-dark`}
      id="featured-projects"
    >
      <Container size="xl">
        <div className={styles.headingRow}>
          <div>
            <p className={styles.eyebrow}>What We Build</p>
            <h2 className={styles.heading} id="featured-projects-heading">
              Sample Solutions
            </h2>
          </div>

          <p className={styles.description}>
            Demonstration concepts showing the kind of web, software and
            mobile platforms we build.
          </p>
        </div>

        <ul className={styles.grid}>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
