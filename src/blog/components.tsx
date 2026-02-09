interface PostFrontmatter {
  title: string;
  date: string;
  description: string;
}

interface PostSummary {
  slug: string;
  frontmatter: PostFrontmatter;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap');

  :root {
    --paper: #faf8f5;
    --ink: #1a1a1a;
    --ink-light: #555;
    --ink-faded: #888;
    --rule: #ddd;
    --font-display: 'Playfair Display', Georgia, serif;
    --font-body: 'Lora', Georgia, serif;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: var(--paper);
    color: var(--ink);
    font-family: var(--font-body);
    line-height: 1.7;
    min-height: 100vh;
  }

  .page {
    max-width: 720px;
    margin: 0 auto;
    padding: 3rem 1.5rem;
  }

  .header {
    text-align: center;
    margin-bottom: 3rem;
  }

  .header-rule {
    height: 1px;
    background: var(--ink);
  }

  .site-title {
    font-family: var(--font-display);
    font-size: 2rem;
    font-weight: 400;
    letter-spacing: 0.02em;
    margin: 1.5rem 0;
  }

  .site-title a {
    color: var(--ink);
    text-decoration: none;
  }

  .nav {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
  }

  .nav a {
    color: var(--ink-light);
    text-decoration: none;
    transition: color 0.2s;
  }

  .nav a:hover {
    color: var(--ink);
  }

  .page-title {
    font-family: var(--font-display);
    font-size: 1rem;
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    text-align: center;
    margin-bottom: 2.5rem;
    color: var(--ink-faded);
  }

  .posts-list {
    list-style: none;
  }

  .post-item {
    padding: 1.5rem 0;
    border-bottom: 1px solid var(--rule);
  }

  .post-item:first-child {
    padding-top: 0;
  }

  .post-item:last-child {
    border-bottom: none;
  }

  .post-link {
    text-decoration: none;
    display: block;
  }

  .post-title {
    font-family: var(--font-display);
    font-size: 1.35rem;
    font-weight: 400;
    color: var(--ink);
    margin-bottom: 0.35rem;
    transition: color 0.2s;
  }

  .post-link:hover .post-title {
    color: var(--ink-light);
  }

  .post-date {
    font-size: 0.85rem;
    color: var(--ink-faded);
    margin-bottom: 0.5rem;
  }

  .post-desc {
    font-size: 0.95rem;
    color: var(--ink-light);
    line-height: 1.6;
  }

  .divider {
    width: 40px;
    height: 1px;
    background: var(--ink);
    margin: 2rem auto;
  }

  /* Article Styles */
  .article-header {
    text-align: center;
    margin-bottom: 2.5rem;
  }

  .article-date {
    font-size: 0.85rem;
    color: var(--ink-faded);
    margin-bottom: 1rem;
  }

  .article-title {
    font-family: var(--font-display);
    font-size: 2rem;
    font-weight: 400;
    line-height: 1.3;
  }

  .article-content {
    font-size: 1rem;
    line-height: 1.8;
  }

  .article-content h1 {
    font-family: var(--font-display);
    font-size: 1.75rem;
    font-weight: 400;
    margin: 2.5rem 0 1rem;
  }

  .article-content h2 {
    font-family: var(--font-display);
    font-size: 1.35rem;
    font-weight: 400;
    margin: 2rem 0 0.75rem;
  }

  .article-content h3 {
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-weight: 600;
    margin: 1.5rem 0 0.5rem;
  }

  .article-content p {
    margin-bottom: 1.25rem;
    color: var(--ink-light);
  }

  .article-content ul,
  .article-content ol {
    margin-bottom: 1.25rem;
    padding-left: 1.5rem;
    color: var(--ink-light);
  }

  .article-content li {
    margin-bottom: 0.35rem;
  }

  .article-content ul {
    list-style-type: disc;
  }

  .article-content ol {
    list-style-type: decimal;
  }

  .article-content a {
    color: var(--ink);
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  .article-content a:hover {
    color: var(--ink-light);
  }

  .article-content strong {
    font-weight: 600;
    color: var(--ink);
  }

  .article-content code {
    font-family: 'SF Mono', Menlo, monospace;
    font-size: 0.875em;
    background: #f0ebe3;
    padding: 0.15rem 0.35rem;
    border-radius: 3px;
  }

  .article-content pre {
    background: #f0ebe3;
    padding: 1.25rem;
    overflow-x: auto;
    margin-bottom: 1.25rem;
    border-radius: 3px;
    font-size: 0.9rem;
  }

  .article-content pre code {
    background: transparent;
    padding: 0;
  }

  .article-content img {
    max-width: 100%;
    height: auto;
  }

  .article-content blockquote {
    border-left: 2px solid var(--ink);
    padding-left: 1.25rem;
    margin: 1.5rem 0;
    font-style: italic;
    color: var(--ink-light);
  }

  .footer {
    margin-top: 4rem;
    text-align: center;
  }

  .footer-rule {
    height: 1px;
    background: var(--ink);
    margin-bottom: 1.5rem;
  }

  .footer p {
    font-size: 0.8rem;
    color: var(--ink-faded);
  }
`;

function Layout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{`${title} | Jacob Colling`}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <style dangerouslySetInnerHTML={{ __html: styles }} />
      </head>
      <body>
        <div className="page">
          <header className="header">
            <div className="header-rule" />
            <h1 className="site-title">
              <a href="/">Jacob Colling</a>
            </h1>
            <nav className="nav">
              <a href="/blog">Writings</a>
              <a href="https://firstloop.ai" target="_blank" rel="noopener noreferrer">
                Firstloop
              </a>
            </nav>
            <div className="header-rule" />
          </header>

          <main>{children}</main>

          <footer className="footer">
            <div className="footer-rule" />
            <p>© {new Date().getFullYear()} Jacob Colling</p>
          </footer>
        </div>
      </body>
    </html>
  );
}

export function BlogList({ posts }: { posts: PostSummary[] }) {
  return (
    <Layout title="Writings" description="Writings by Jacob Colling">
      <h2 className="page-title">Writings</h2>
      {posts.length > 0 ? (
        <ul className="posts-list">
          {posts.map((post) => (
            <li key={post.slug} className="post-item">
              <a href={`/blog/${post.slug}`} className="post-link">
                <h3 className="post-title">{post.frontmatter.title}</h3>
                <time className="post-date">
                  {formatDate(post.frontmatter.date)}
                </time>
                <p className="post-desc">{post.frontmatter.description}</p>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p>No posts yet.</p>
      )}
    </Layout>
  );
}

export function BlogPost({
  title,
  date,
  description,
  html,
}: {
  title: string;
  date: string;
  description: string;
  html: string;
}) {
  return (
    <Layout title={title} description={description}>
      <article>
        <header className="article-header">
          <time className="article-date">{formatDate(date)}</time>
          <h1 className="article-title">{title}</h1>
        </header>
        <div className="divider" />
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </Layout>
  );
}
