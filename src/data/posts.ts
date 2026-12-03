export interface Post {
  slug: string; // used in the URL: #/blog/<slug>
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  body: string[]; // one string per paragraph
}

// To add a post, append an entry here. Newest posts are shown first automatically.
const posts: Post[] = [
  {
    slug: "hello-world",
    title: "Hello, world",
    date: "2026-11-14",
    summary: "A placeholder first post. Replace it with your own.",
    body: [
      "This is a placeholder post so the blog has something to show.",
      "Edit src/data/posts.ts to replace it with your first real post.",
    ],
  },
];

export const formatDate = (date: string): string =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export default posts;
