interface PortfolioProject {
  id: number;
  name: string;
  description: string;
  tech_stack: string[];
  link: string;
}

const portfolio_projects: PortfolioProject[] = [
  {
    id: 2,
    name: "NG911 Triage Intelligence Platform",
    description:
      "A research platform that turns emergency-call narratives into structured, evidence-linked incident records with an advisory urgency assessment, a human in the loop, and an append-only audit trail.",
    tech_stack: ["python", "fastapi", "postgresql", "scikit-learn", "react", "typescript"],
    link: "https://github.com/izuchukwumba/ng911_triage_intelligence_platform",
  },
  {
    id: 1,
    name: "Luminate",
    description:
      "An AI-powered academic assistant that turns text prompts into quizzes and PowerPoint slides.",
    tech_stack: ["python", "typescript", "react", "node.js"],
    link: "https://github.com/izuchukwumba/Luminate",
  },
];

export default portfolio_projects;
