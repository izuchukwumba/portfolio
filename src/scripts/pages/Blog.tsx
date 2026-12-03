import posts, { formatDate } from "../../data/posts";

const Blog: React.FC = () => {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section>
      <h1>Blog</h1>
      {sorted.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <ul className="entry-list">
          {sorted.map((post) => (
            <li key={post.slug} className="entry">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <a href={`#/blog/${post.slug}`} className="entry-title">
                {post.title}
              </a>
              <p>{post.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Blog;
