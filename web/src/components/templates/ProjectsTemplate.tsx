"use client";
import { ProjectCard } from "@/@types/Projects";
import { ProjectsCatalog } from "@/featured/Projects/catalog/ProjectsCatalog";

interface Props {
  projects: ProjectCard[];
  featuredOrder: string[];
}

export default function ProjectsTemplate({ projects, featuredOrder }: Props) {
  return <ProjectsCatalog projects={projects} featuredOrder={featuredOrder} />;
}
