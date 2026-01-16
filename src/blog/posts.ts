import matter from "gray-matter";
import { marked } from "marked";
import { resolve, basename } from "path";

const POSTS_DIR = resolve(import.meta.dir, "../../_posts");

interface PostFrontmatter {
  title: string;
  date: string;
  description: string;
}

interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  content: string;
  html: string;
}

interface PostSummary {
  slug: string;
  frontmatter: PostFrontmatter;
}

export async function getAllPosts(): Promise<PostSummary[]> {
  const glob = new Bun.Glob("*.md");
  const posts: PostSummary[] = [];

  for await (const file of glob.scan(POSTS_DIR)) {
    const slug = basename(file, ".md");
    const filePath = resolve(POSTS_DIR, file);
    const content = await Bun.file(filePath).text();
    const { data } = matter(content);

    posts.push({
      slug,
      frontmatter: data as PostFrontmatter,
    });
  }

  // Sort by date descending (newest first)
  posts.sort((a, b) => {
    const dateA = new Date(a.frontmatter.date);
    const dateB = new Date(b.frontmatter.date);
    return dateB.getTime() - dateA.getTime();
  });

  return posts;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const filePath = resolve(POSTS_DIR, `${slug}.md`);
  const file = Bun.file(filePath);

  if (!(await file.exists())) {
    return null;
  }

  const content = await file.text();
  const { data, content: markdownContent } = matter(content);
  const html = await marked(markdownContent);

  return {
    slug,
    frontmatter: data as PostFrontmatter,
    content: markdownContent,
    html,
  };
}
