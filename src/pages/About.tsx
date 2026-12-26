import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";
import { skills, site } from "../data/site";
export default function About() {
  return (
    <Container>
      <SEO
        title="About"
        description="About Hanzo Phemi, backend software engineer."
      />
      <div className="page-hero">
        <p className="eyebrow">ABOUT / 01</p>
        <h1>
          Engineer by craft.
          <br />
          <em>Problem-solver by instinct.</em>
        </h1>
        <p className="page-lede">
          I’m {site.name}, a backend software engineer based in {site.location}.
          I enjoy working on the systems behind useful products — the APIs, data
          models, integrations and infrastructure that make them work.
        </p>
      </div>
      <div className="about-columns">
        <div>
          <SectionHeading
            eyebrow="THE APPROACH"
            title="Good engineering is a series of good decisions."
          />
        </div>
        <div className="prose">
          <p>
            I care about building software that does more than work in the happy
            path. It should be understandable, observable, secure and resilient
            when real users and real-world conditions put it under pressure.
          </p>
          <p>
            My work has spanned backend application development, database-backed
            products, third-party integrations, reporting workflows and
            production operations. I’m especially interested in systems that
            create practical value in emerging markets.
          </p>
          <p>
            This site is a living record of what I’ve learned, what I’ve built
            and the engineering questions I’m exploring next.
          </p>
        </div>
      </div>
      <section className="section-block">
        <SectionHeading eyebrow="TOOLKIT" title="A practical toolkit." />
        <div className="skills-grid">
          {skills.map((g) => (
            <div className="skill-group" key={g.group}>
              <h3>{g.group}</h3>
              <div className="tag-list">
                {g.items.map((i) => (
                  <span className="tag" key={i}>
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="quote-block">
        <span className="quote-mark">“</span>
        <blockquote>
          Build highly scalable solutions that solve economic problems for the
          underserved and emerging markets.
        </blockquote>
        <span className="eyebrow">A PERSONAL ENGINEERING NORTH STAR</span>
      </section>
    </Container>
  );
}
