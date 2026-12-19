import { ProjectCard, ProjectCategory } from "@/@types/Projects";
import kompasianaScrapper from "../../data/projects/kompasiana-scrapper.json";
import miniQuiz from "../../data/projects/mini-quiz.json";
import developerPortfolioPlatform from "../../data/projects/developer-portfolio-platform.json";
import flowtooly from "../../data/projects/flowtooly.json";
import n8nAutomation from "../../data/projects/n8n-automation.json";
import internalOperatingSystem from "../../data/projects/internal-operating-system.json";
import studinesia from "../../data/projects/studinesia.json";
import cromachainPresale from "../../data/projects/cromachain-presale.json";
import retailku from "../../data/projects/retailku.json";
import financialApp from "../../data/projects/financial-app.json";
import ajakkita from "../../data/projects/ajakkita.json";
import studioBayangan from "../../data/projects/studio-bayangan.json";
import toolbelt from "../../data/projects/toolbelt.json";

const projectsData = [
  kompasianaScrapper,
  miniQuiz,
  developerPortfolioPlatform,
  flowtooly,
  n8nAutomation,
  internalOperatingSystem,
  studinesia,
  cromachainPresale,
  retailku,
  financialApp,
  ajakkita,
  studioBayangan,
  toolbelt,
];

export function getProjectsData(): ProjectCard[] {
  return projectsData as unknown as ProjectCard[];
}

export function getProjectCategories(): ProjectCategory[] {
  const all = projectsData.flatMap((p) => p.categories ?? []);
  return Array.from(new Set(all)).sort() as ProjectCategory[];
}

export function getProjectTechStack(): string[] {
  const all = projectsData.flatMap((p) => p.techStack ?? []);
  return Array.from(new Set(all)).sort();
}
