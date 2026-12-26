import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";
import { site, skills } from "../data/site";
import { projects } from "../data/projects";
import { posts } from "../lib/posts";
export default function Home() {
  return (
    <>
      <SEO
        title="Backend Software Engineer"
        description="Hanzo Phemi is a backend software engineer building scalable, reliable systems."
      />
      <Container>
        <section className="hero">
          <div className="hero-meta">
            <span className="status-dot" /> {site.availability}
            <span className="meta-divider">/</span>
            {site.location}
          </div>
          <p className="hero-kicker">BACKEND ENGINEERING · SYSTEMS THINKING</p>
          <h1>
            {site.headline.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                {i < 2 && <br />}
              </span>
            ))}
          </h1>
          <div className="hero-bottom">
            <p className="hero-intro">{site.intro}</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/projects">
                Explore my work <ArrowUpRight size={16} />
              </Link>
              <a className="button button-quiet" href={site.resume}>
                View résumé <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="hero-index">
            <span>01 — 05</span>
            <span>
              SCROLL TO EXPLORE <ArrowDown size={13} />
            </span>
          </div>
        </section>
        <section className="intro-strip">
          <p className="eyebrow">A LITTLE ABOUT MY WORK</p>
          <p className="intro-statement">
            I work at the intersection of <em>product thinking</em> and{" "}
            <em>backend engineering</em> — turning complex requirements into
            software that is dependable, maintainable and ready to grow.
          </p>
          <Link className="text-link" to="/about">
            More about me <ArrowUpRight size={15} />
          </Link>
        </section>
        <section className="section-block">
          <div className="section-topline">
            <SectionHeading
              eyebrow="SELECTED WORK / 01"
              title="A few things I’ve worked on."
              note="A selection of engineering problems, systems and ideas. Some case studies are placeholders awaiting publication."
            />
            <Link className="text-link desktop-only" to="/projects">
              All projects <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="project-grid">
            {projects
              .filter((p) => p.featured)
              .map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
          </div>
        </section>
        <section className="section-block skills-section">
          <SectionHeading
            eyebrow="CAPABILITIES / 02"
            title="Tools are only part of the craft."
            note="The technologies I use to reason about, build and operate software."
          />
          <div className="skills-grid">
            {skills.map((group) => (
              <div className="skill-group" key={group.group}>
                <h3>{group.group}</h3>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="section-block writing-section">
          <div className="section-topline">
            <SectionHeading
              eyebrow="NOTES & IDEAS / 03"
              title="Thinking out loud."
              note="Notes on backend engineering, systems design and the craft of building software."
            />
            <Link className="text-link desktop-only" to="/blog">
              All writing <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="post-list">
            {posts.slice(0, 3).map((post) => (
              <Link
                className="post-row"
                to={`/blog/${post.slug}`}
                key={post.slug}
              >
                <span className="post-date">{post.date}</span>
                <span className="post-title">{post.title}</span>
                <span className="post-read">{post.readingTime}</span>
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </div>
        </section>
        <section className="closing-cta">
          <p className="eyebrow">HAVE A GOOD PROBLEM?</p>
          <h2>
            Let’s build something
            <br />
            <em>that matters.</em>
          </h2>
          <Link className="button button-primary" to="/contact">
            Get in touch <ArrowUpRight size={16} />
          </Link>
        </section>
      </Container>
    </>
  );
}
