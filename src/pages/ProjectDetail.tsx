import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Container from "../components/Container";
import SEO from "../components/SEO";
import { projects } from "../data/projects";
export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project)
    return (
      <Container>
        <div className="not-found">
          <h1>Project not found.</h1>
          <Link className="text-link" to="/projects">
            Back to projects
          </Link>
        </div>
      </Container>
    );
  return (
    <Container>
      <SEO title={project.title} description={project.summary} />
      <div className="detail-page">
        <Link className="back-link" to="/projects">
          <ArrowLeft size={15} /> All projects
        </Link>
        <p className="eyebrow">
          {project.number} / {project.category}
        </p>
        <h1>{project.title}</h1>
        <p className="detail-lede">{project.summary}</p>
        <div className="detail-meta">
          <span>{project.status ?? "PROJECT"}</span>
          <span>{project.stack.join(" · ")}</span>
        </div>
        <div className="prose detail-prose">
          <h2>Overview</h2>
          <p>{project.description}</p>
          <h2>What to document</h2>
          <ul>
            <li>The problem, constraints and intended users.</li>
            <li>Your individual role, decisions and scope of ownership.</li>
            <li>Architecture, data flow and key trade-offs.</li>
            <li>
              Reliability, security, performance and operational considerations.
            </li>
            <li>Evidence-backed outcomes and what you would improve next.</li>
          </ul>
          <p>
            <strong>Publishing reminder:</strong> Replace this outline with
            accurate details you are permitted to share. Do not disclose
            proprietary company information.
          </p>
        </div>
        <Link className="text-link" to="/contact">
          Discuss a similar problem <ArrowUpRight size={15} />
        </Link>
      </div>
    </Container>
  );
}
