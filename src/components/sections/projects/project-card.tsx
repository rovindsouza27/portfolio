"use client";

import { ArrowUpRight, ExternalLink, FolderGit2, Layers } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GitHubIcon } from "@/components/ui/social-icons";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Card interactive className="group flex h-full flex-col overflow-hidden">
      {/* Project Screenshot / Preview Slot */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-surface-elevated">
        {project.screenshot && !imgError ? (
          <Image
            src={project.screenshot}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-surface via-surface-elevated to-background p-6 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-accent-blue transition-transform duration-300 group-hover:scale-105">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Preview Slot · Add screenshot in data/projects.ts
            </p>
          </div>
        )}
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-xl transition-colors group-hover:text-accent-blue">
          {project.title}
        </CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="default" className="text-[11px]">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="justify-between border-t border-border/60 pt-4">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onSelect(project)}
        >
          Project Details
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>

        <div className="flex items-center gap-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          ) : (
            <span
              title="GitHub URL placeholder — add in src/data/projects.ts"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground/50"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            </span>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </CardFooter>
    </Card>
  );
}

