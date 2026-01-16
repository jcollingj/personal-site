import { serve } from "bun";
import { renderToReadableStream } from "react-dom/server";
import index from "./index.html";
import { getAllPosts, getPostBySlug } from "./blog/posts";
import { BlogList, BlogPost } from "./blog/components";

const server = serve({
  port: 5555,
  routes: {
    "/onefour/:filename": async (req) => {
      const filename = req.params.filename;
      const file = Bun.file(`./public/onefour/${filename}`);
      if (await file.exists()) {
        return new Response(file);
      }
      return new Response("Not found", { status: 404 });
    },

    // Serve index.html for all unmatched routes.
    "/*": index,

    "/blog": async () => {
      const posts = await getAllPosts();
      const stream = await renderToReadableStream(<BlogList posts={posts} />);
      return new Response(stream, {
        headers: { "Content-Type": "text/html" },
      });
    },

    "/blog/:slug": async (req) => {
      const slug = req.params.slug;
      const post = await getPostBySlug(slug);

      if (!post) {
        return new Response("Post not found", { status: 404 });
      }

      const stream = await renderToReadableStream(
        <BlogPost
          title={post.frontmatter.title}
          date={post.frontmatter.date}
          description={post.frontmatter.description}
          html={post.html}
        />
      );

      return new Response(stream, {
        headers: { "Content-Type": "text/html" },
      });
    },

    "/api/hello": {
      async GET(req) {
        return Response.json({
          message: "Hello, world!",
          method: "GET",
        });
      },
      async PUT(req) {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      },
    },

    "/api/hello/:name": async req => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
