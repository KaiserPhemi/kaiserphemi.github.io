// react library imports
import { Link, useParams } from "react-router-dom";

// third-party libraries imports
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// container(s)
import Container from "../components/Container";
import SEO from "../components/SEO";

import { posts } from "../lib/posts";


export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post)
    return (
      <Container>
        <div className="not-found">
          <h1>Article not found.</h1>
          <Link className="text-link" to="/blog">
            Back to writing
          </Link>
        </div>
      </Container>
    );
  return (
    <Container>
      <SEO title={post.title} description={post.excerpt} />
      <article className="article">
        <Link className="back-link" to="/blog">
          <ArrowLeft size={15} /> All writing
        </Link>
        <header className="article-header">
          <p className="eyebrow">
            {post.date} <span className="meta-divider">/</span>{" "}
            {post.readingTime}
          </p>
          <h1>{post.title}</h1>
          <p className="detail-lede">{post.excerpt}</p>
          <div className="tag-list">
            {post.tags.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </header>
        <div className="prose article-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
    </Container>
  );
}
