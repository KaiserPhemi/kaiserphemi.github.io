import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";
import { experience } from "../data/site";
export default function Experience() {
  return (
    <Container>
      <SEO
        title="Experience"
        description="Professional experience and engineering background of Hanzo Phemi."
      />
      <div className="page-hero">
        <p className="eyebrow">EXPERIENCE / 03</p>
        <h1>
          Building, learning
          <br />
          <em>and getting better.</em>
        </h1>
        <p className="page-lede">
          A concise overview of my professional journey. The entries below are
          editable starter content — add exact employers, dates and outcomes.
        </p>
      </div>
      <section className="section-block">
        <SectionHeading
          eyebrow="CAREER HISTORY"
          title="Where I’ve contributed."
        />
        <div className="timeline">
          {experience.map((item, i) => (
            <article className="timeline-item" key={item.period + i}>
              <span className="timeline-period">{item.period}</span>
              <div>
                <h3>{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section-block">
        <SectionHeading eyebrow="HOW I WORK" title="The principles I value." />
        <div className="principles-grid">
          {[
            ["01", "Clarity", "Make systems and decisions understandable."],
            ["02", "Ownership", "Think beyond shipping code to operating it."],
            [
              "03",
              "Pragmatism",
              "Choose the simplest approach that meets the real constraints.",
            ],
            [
              "04",
              "Learning",
              "Stay curious, test assumptions and improve continuously.",
            ],
          ].map((x) => (
            <div className="principle" key={x[0]}>
              <span className="eyebrow">{x[0]}</span>
              <h3>{x[1]}</h3>
              <p>{x[2]}</p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
