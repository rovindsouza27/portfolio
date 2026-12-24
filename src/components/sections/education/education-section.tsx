import { Award, Calendar, GraduationCap } from "lucide-react";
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
import { educationData } from "@/data/education";

export function EducationSection() {
  return (
    <Section id="education" className="border-b border-border/60">
      <Reveal>
        <SectionHeader
          eyebrow={educationData.eyebrow}
          title={educationData.title}
          description={educationData.description}
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {educationData.items.map((item, index) => (
          <Reveal key={item.degree} delay={0.08 * index} className="h-full">
            <Card interactive className="flex h-full flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent-violet">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge variant="default">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {item.period}
                  </Badge>
                </div>

                <div className="space-y-1">
                  <CardTitle className="text-xl">{item.degree}</CardTitle>
                  <CardDescription className="text-sm font-medium text-foreground/80">
                    {item.institution}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent>
                <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3.5 py-2">
                  <Award
                    className="h-4 w-4 text-accent-blue"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-sm font-medium text-foreground">
                    {item.score}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

