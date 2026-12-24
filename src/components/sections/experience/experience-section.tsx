import { Briefcase, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { experienceData } from "@/data/experience";

export function ExperienceSection() {
  return (
    <Section id="experience" className="border-b border-border/60">
      <Reveal>
        <SectionHeader
          eyebrow={experienceData.eyebrow}
          title={experienceData.title}
          description={experienceData.description}
        />
      </Reveal>

      <div className="relative space-y-6 before:absolute before:bottom-4 before:left-4 before:top-4 before:hidden before:w-px before:bg-border sm:before:block">
        {experienceData.items.map((item, index) => (
          <Reveal key={`${item.company}-${item.role}`} delay={0.08 * index}>
            <div className="relative sm:pl-12">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute left-2 top-6 hidden h-4 w-4 items-center justify-center rounded-full border-2 border-accent-blue bg-background sm:flex"
              >
                {index === 0 ? (
                  <span className="h-2 w-2 animate-ping rounded-full bg-accent-blue/75" />
                ) : null}
              </span>

              <Card interactive>
                <CardHeader className="gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-accent-blue">
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                      <span className="text-sm font-medium">
                        {item.company}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{item.role}</CardTitle>
                  </div>

                  <Badge variant={index === 0 ? "accent" : "default"}>
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {item.period}
                  </Badge>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 ? (
                    <ul className="space-y-2 border-t border-border/60 pt-4">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-violet"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </CardContent>
              </Card>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

