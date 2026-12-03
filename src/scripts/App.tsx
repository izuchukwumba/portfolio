import React from "react";
import "../styles/App.css";
import useHashRoute from "./useHashRoute";
import Intro from "./pages/Intro";
import Work from "./pages/Work";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";

const links = [
  { href: "#/", label: "Intro", page: "" },
  { href: "#/work", label: "Work", page: "work" },
  { href: "#/blog", label: "Blog", page: "blog" },
];

const App: React.FC = () => {
  const [page = "", slug] = useHashRoute();

  let content: React.ReactNode;
  if (page === "work") content = <Work />;
  else if (page === "blog" && slug) content = <BlogPost slug={slug} />;
  else if (page === "blog") content = <Blog />;
  else content = <Intro />;

  return (
    <div className="site">
      <header className="site-header">
        <a href="#/" className="site-name accent">
          Izuchukwu Mba
        </a>
        <nav>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={page === link.page ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main>{content}</main>

      <footer className="site-footer">
        <span>&copy; {new Date().getFullYear()} Izuchukwu Mba</span>
        <span className="footer-links">
          <a href="mailto:izuchukwumba100@gmail.com">Email</a>
          <a href="https://github.com/izuchukwumba" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/bartholomew-mba" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </span>
      </footer>
    </div>
  );
};

export default App;
