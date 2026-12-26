import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "../data/site";
import Container from "./Container";

const nav = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Work" },
  { to: "/experience", label: "Experience" },
  { to: "/blog", label: "Writing" },
];
export default function SiteLayout() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <Container className="header-inner">
          <Link to="/" className="wordmark" onClick={() => setOpen(false)}>
            <span className="wordmark-mark">H.</span>
            <span>HANZO PHEMI</span>
          </Link>
          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? "nav nav-open" : "nav"}>
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              className="nav-contact"
              to="/contact"
              onClick={() => setOpen(false)}
            >
              Let’s talk <ArrowUpRight size={14} />
            </Link>
          </nav>
        </Container>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <Container className="footer-inner">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>Designed with intent. Built with care.</span>
          <div className="footer-links">
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${site.email}`}>Email</a>
          </div>
        </Container>
      </footer>
    </>
  );
}
