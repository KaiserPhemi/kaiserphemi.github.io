import { ArrowUpRight } from "lucide-react";
import type { Project } from "../types/content";
import { Link } from "react-router-dom";
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="project-card" to={`/projects/${project.slug}`}>
      <div className="project-card-top">
        <span className="eyebrow">
          {project.number} / {project.category}
        </span>
        <ArrowUpRight size={19} />
      </div>
      <div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </div>
      <div className="tag-list">
        {project.stack.map((item) => (
          <span className="tag" key={item}>
            {item}
          </span>
        ))}
      </div>
      <span className="text-link">
        Explore case study <ArrowUpRight size={14} />
      </span>
    </Link>
  );
}
