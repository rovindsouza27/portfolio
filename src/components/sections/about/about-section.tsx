import { Code2, Database, Layers, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { aboutData, type FocusArea } from "@/data/about";

const iconMap: Record<FocusArea["icon"], typeof Layers> = {
  layers: Layers,
  shield: ShieldCheck,
  database: Database,
  code: Code2,
};

export function AboutSection() {
  return (
    <Section id="about" className="border-b border-border/60">
      <Reveal>
        <SectionHeader
          eyebrow={aboutData.eyebrow}
          title={aboutData.title}
        />
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Background Narrative & Key Facts */}
        <div className="space-y-6 lg:col-span-6">
          <Reveal delay={0.05} className="space-y-4">
            {aboutData.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {aboutData.highlights.map((item) => (
                <Card key={item.label} className="bg-surface/60">
                  <CardHeader className="p-5 pb-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </span>
                    <CardTitle className="text-2xl font-semibold text-foreground">
                      {item.value}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 pt-0">
                    <p className="text-xs leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right: Engineering Focus Areas */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {aboutData.focusAreas.map((area, index) => {
            const Icon = iconMap[area.icon];
            return (
              <Reveal key={area.title} delay={0.06 * (index + 1)}>
                <Card interactive className="h-full">
                  <CardHeader className="p-5 pb-2">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent-blue">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-base">{area.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 pt-0">
                    <p className="text-sm leading-relaxed text-muted">
                      {area.description}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

