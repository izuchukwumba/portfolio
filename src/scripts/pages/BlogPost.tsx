import posts, { formatDate } from "../../data/posts";

const BlogPost: React.FC<{ slug: string }> = ({ slug }) => {
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section>
        <h1>Post not found</h1>
        <p>
          <a href="#/blog">&larr; Back to the blog</a>
        </p>
      </section>
    );
  }

  return (
    <article className="post">
      <a href="#/blog" className="back">
        &larr; All posts
      </a>
      <h1>{post.title}</h1>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      {post.body.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </article>
  );
};

export default BlogPost;
