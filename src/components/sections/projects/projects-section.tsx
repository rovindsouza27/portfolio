"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/sections/projects/project-card";
import { ProjectModal } from "@/components/sections/projects/project-modal";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { projectsData } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <Section id="projects" className="border-b border-border/60">
      <Reveal>
        <SectionHeader
          eyebrow={projectsData.eyebrow}
          title={projectsData.title}
          description={projectsData.description}
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {projectsData.items.map((project, index) => (
          <Reveal key={project.id} delay={0.08 * index} className="h-full">
            <ProjectCard
              project={project}
              onSelect={(item) => setSelectedProject(item)}
            />
          </Reveal>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
}

