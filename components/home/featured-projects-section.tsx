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
            <p className={styles.eyebrow}>Our Work</p>
            <h2 className={styles.heading} id="featured-projects-heading">
              Featured Projects
            </h2>
          </div>

          <p className={styles.description}>
            A glimpse of our latest work across web, software and mobile
            platforms.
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
