const skills = [
  "JavaScript",
  "TypeScript",
  "Python",
  "C++",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "Firebase",
  "Tailwind CSS",
  "Git",
];

const Intro: React.FC = () => {
  return (
    <section className="intro">
      <h1>
        Hey, I'm <span className="accent">Izu</span>
      </h1>
      <p className="lede">I'm a software engineer who loves good music, chess and comedy.</p>

      <h2>What I work with</h2>
      <ul className="tags">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <p className="intro-links">
        <a href="#/work">See my work &rarr;</a>
        <a href="/Izuchukwu_Mba_resume.pdf" target="_blank" rel="noreferrer">
          Résumé (PDF)
        </a>
      </p>
    </section>
  );
};

export default Intro;
