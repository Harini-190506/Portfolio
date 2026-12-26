import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";

export default function ProjectCaseStudy({ project, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Reveal
      className={`project-study project-study-${index + 1}`}
      delay={index * 0.04}
    >
      <div
        className={`project-art${project.image ? " has-image" : ""}`}
        role="img"
        aria-label={`${project.name} project screenshot`}
        style={{ "--project-image-ratio": project.imageRatio }}
      >
        {project.image && (
          <img
            className="project-art-image"
            src={`/${encodeURIComponent(project.image)}`}
            alt=""
          />
        )}
      </div>
      <div className="project-copy" id={`project-${project.id}`}>
        <div className="project-title-line">
          <span className="project-number">{project.number}</span>
          <span className="project-label">Selected project</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-summary">{project.summary}</p>
        <div className="project-tags" aria-label="Verified methods and technologies">
          {project.methods.map((method) => (
            <span key={method}>{method}</span>
          ))}
        </div>
        <div
          className="project-expanded"
          id={`project-${project.id}-details`}
          hidden={!expanded}
        >
            <p className="detail-label">Project overview</p>
            <p>{project.details.overview}</p>
            <p className="detail-label">How it works</p>
            <p>{project.details.approach}</p>
            <p className="detail-label">What it delivers</p>
            <p>{project.details.outcome}</p>
            <p className="detail-label">Repository</p>
            {project.github ? (
              <p>
                <a href={project.github} target="_blank" rel="noreferrer">
                  View the project repository
                </a>
              </p>
            ) : (
              <p>
                Project screenshots and a direct repository URL have not been
                provided.
              </p>
            )}
        </div>
        <div className="project-links">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View the live ${project.name} project`}
            >
              Live project <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            className="project-view-button"
            aria-expanded={expanded}
            aria-controls={`project-${project.id}-details`}
            onClick={() => setExpanded((open) => !open)}
          >
            {expanded ? "Close project details" : "View project"}
            <ArrowDownRight size={15} aria-hidden="true" />
          </button>
          <a
            href={project.github || "https://github.com/Harini-190506"}
            target="_blank"
            rel="noreferrer"
            aria-label={
              project.github
                ? `View the GitHub repository for ${project.name}`
                : `Browse Jayaharini's GitHub profile for ${project.name}`
            }
          >
            {project.github ? "View repository" : "GitHub profile"}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
