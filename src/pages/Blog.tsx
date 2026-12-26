import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Container from "../components/Container";
import SEO from "../components/SEO";
import SectionHeading from "../components/SectionHeading";
import { posts } from "../lib/posts";
export default function Blog() {
  return (
    <Container>
      <SEO
        title="Writing"
        description="Notes on backend engineering, systems design and software craftsmanship by Hanzo Phemi."
      />
      <div className="page-hero">
        <p className="eyebrow">WRITING / 04</p>
        <h1>
          Notes from the
          <br />
          <em>engineering desk.</em>
        </h1>
        <p className="page-lede">
          Ideas, field notes and lessons from building and operating software.
        </p>
      </div>
      <section className="section-block">
        <SectionHeading eyebrow="ARTICLES" title="Writing & thinking." />
        <div className="post-list blog-list">
          {posts.map((post) => (
            <Link
              className="post-row blog-post-row"
              to={`/blog/${post.slug}`}
              key={post.slug}
            >
              <span className="post-date">{post.date}</span>
              <span className="post-main">
                <span className="post-title">{post.title}</span>
                <span className="post-excerpt">{post.excerpt}</span>
                <span className="tag-list">
                  {post.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </span>
              </span>
              <span className="post-read">{post.readingTime}</span>
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
