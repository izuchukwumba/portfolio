import projects from "../../data/portfolio_projects";

const Work: React.FC = () => {
  return (
    <section>
      <h1>Work</h1>
      <ul className="entry-list">
        {projects.map((project) => (
          <li key={project.id} className="entry">
            <a href={project.link} target="_blank" rel="noreferrer" className="entry-title">
              {project.name} <span aria-hidden="true">&#8599;</span>
            </a>
            <p>{project.description}</p>
            <ul className="tags small">
              {project.tech_stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Work;
