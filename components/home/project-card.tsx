import Image from "next/image";
import Link from "next/link";

import type { FeaturedProject } from "@/config/projects";

import styles from "./featured-projects-section.module.css";

type ProjectCardProps = {
  project: FeaturedProject;
};

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.arrowIcon}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="M4.167 10h11.666m-4.375-4.375L15.833 10l-4.375 4.375"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.75"
      />
    </svg>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className={styles.cardItem}>
      <Link className={styles.card} href={project.href}>
        <div className={styles.imageFrame}>
          <Image
            alt={project.imageAlt}
            className={styles.image}
            fill
            sizes="(max-width: 47.999rem) calc(100vw - 2.5rem), (max-width: 63.999rem) calc(50vw - 2.5rem), 33vw"
            src={project.image}
          />
        </div>

        <div className={styles.cardContent}>
          <div className={styles.cardCopy}>
            <h3 className={styles.cardTitle}>{project.title}</h3>
            <p className={styles.cardDescription}>{project.description}</p>
          </div>

          <span className={styles.arrowButton}>
            <ArrowRightIcon />
          </span>
        </div>
      </Link>
    </li>
  );
}
