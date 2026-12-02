import { home, ids } from "../../../data/lang/es/home.js";
import SectionIntro from "../../ui/SectionIntro/SectionIntro.jsx";
import ProjectCard from "./ProjectCard/ProjectCard.jsx";
import styles from "./Projects.module.css";

export default function Projects() {
  const [firstProject, ...otherProjects] = home.projects.items;

  return (
    <section id={ids.projects} className={`${styles.projects} section`}>
      <div className={`container ${styles.container}`}>
        <SectionIntro
          eyebrow={home.projects.eyebrow}
          title={home.projects.title}
          description={home.projects.intro}
          light
        >
          <a
            className={`${styles.viewAllLink} text-link arrow-right`}
            href={`#${ids.projects}`}
          >
            {home.projects.viewAllAction}
          </a>
        </SectionIntro>
        <div>
          <ProjectCard {...firstProject} featured />
          <div className={styles.grid}>
            {otherProjects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
