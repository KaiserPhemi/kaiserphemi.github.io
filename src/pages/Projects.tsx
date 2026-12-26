import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";
import { projects } from "../data/projects";
export default function Projects() {
  return (
    <Container>
      <SEO
        title="Selected work"
        description="Engineering projects and case studies by Hanzo Phemi."
      />
      <div className="page-hero">
        <p className="eyebrow">SELECTED WORK / 02</p>
        <h1>
          Problems worth
          <br />
          <em>solving well.</em>
        </h1>
        <p className="page-lede">
          A collection of systems, experiments and engineering case studies. I
          focus on the decisions behind the implementation, not just the
          technology list.
        </p>
      </div>
      <section className="section-block projects-page">
        <SectionHeading eyebrow="CASE STUDIES" title="Selected projects." />
        <div className="project-grid">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <p className="content-disclaimer">
          Some entries are starter case-study outlines. Replace them with
          verified, publishable project details before making the site public.
        </p>
      </section>
    </Container>
  );
}
