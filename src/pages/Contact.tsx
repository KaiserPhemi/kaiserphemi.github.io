import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Container from "../components/Container";
import SEO from "../components/SEO";
import { site } from "../data/site";
export default function Contact() {
  return (
    <Container>
      <SEO
        title="Contact"
        description="Contact Hanzo Phemi about backend engineering and software opportunities."
      />
      <div className="contact-page">
        <p className="eyebrow">CONTACT / 05</p>
        <h1>
          Have something
          <br />
          <em>interesting in mind?</em>
        </h1>
        <p className="page-lede">
          I’m open to conversations about backend engineering, interesting
          technical challenges and opportunities to build useful things.
        </p>
        <a className="email-link" href={`mailto:${site.email}`}>
          {site.email}
          <ArrowUpRight size={22} />
        </a>
        <div className="contact-links">
          <a href={site.github} target="_blank" rel="noreferrer">
            <Github size={18} /> GitHub <ArrowUpRight size={14} />
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} />
          </a>
          <a href={`mailto:${site.email}`}>
            <Mail size={18} /> Email <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </Container>
  );
}
