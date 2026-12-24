import { Database, Layout, Server, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { skillsData } from "@/data/skills";
import type { SkillGroup } from "@/types/portfolio";

const categoryIcons: Record<SkillGroup["category"], typeof Layout> = {
  Frontend: Layout,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
};

export function SkillsSection() {
  return (
    <Section id="skills" className="border-b border-border/60">
      <Reveal>
        <SectionHeader
          eyebrow={skillsData.eyebrow}
          title={skillsData.title}
          description={skillsData.description}
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {skillsData.groups.map((group, index) => {
          const Icon = categoryIcons[group.category];
          return (
            <Reveal key={group.category} delay={0.07 * index}>
              <Card interactive className="h-full">
                <CardHeader className="pb-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent-blue">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {group.items.length} technologies
                    </span>
                  </div>
                  <CardTitle>{group.category}</CardTitle>
                  <CardDescription>{group.subtitle}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="bg-background/50 px-3 py-1.5 text-xs font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-blue/60 hover:bg-accent-soft hover:shadow-sm"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

