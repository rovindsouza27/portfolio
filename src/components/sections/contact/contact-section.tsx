"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Download, Mail, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { siteConfig } from "@/data/site";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

const inputBaseClass =
  "w-full rounded-lg border border-border bg-background/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent-blue focus:outline-none";

export function ContactSection() {
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    // Local validation & preview state; wire an email API (e.g. Resend/Formspree) when ready.
    setSubmittedData(values);
    reset();
  };

  return (
    <Section id="contact">
      <Reveal>
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          description="Have an opportunity, project idea, or question? Reach out directly or send a message using the form below."
        />
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Direct Contact Links & Resume */}
        <div className="space-y-4 lg:col-span-5">
          <Reveal delay={0.05}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Direct Channels</CardTitle>
                <CardDescription>
                  Update your live email, LinkedIn, and GitHub URLs in{" "}
                  <code className="font-mono text-xs text-foreground">
                    src/data/site.ts
                  </code>
                  .
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <a
                  href={`mailto:${siteConfig.emailPlaceholder}`}
                  className="flex items-center gap-3 rounded-lg border border-border bg-background/60 p-3.5 text-sm transition-colors hover:border-border-strong hover:bg-surface-elevated"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-blue">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Email
                    </p>
                    <p className="truncate font-medium text-foreground">
                      {siteConfig.emailPlaceholder}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.linkedinPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-border bg-background/60 p-3.5 text-sm transition-colors hover:border-border-strong hover:bg-surface-elevated"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-blue">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      LinkedIn
                    </p>
                    <p className="truncate font-medium text-foreground">
                      {siteConfig.linkedinPlaceholder}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.githubPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-border bg-background/60 p-3.5 text-sm transition-colors hover:border-border-strong hover:bg-surface-elevated"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-blue">
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      GitHub
                    </p>
                    <p className="truncate font-medium text-foreground">
                      {siteConfig.githubPlaceholder}
                    </p>
                  </div>
                </a>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Resume</CardTitle>
                <CardDescription>
                  Download a PDF copy of my resume for full details.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={siteConfig.resumePath}
                  download
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "md" }),
                    "w-full"
                  )}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume (PDF)
                </a>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        {/* Right: Validated Contact Form */}
        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Send a Message</CardTitle>
                <CardDescription>
                  Validated with React Hook Form and Zod.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submittedData ? (
                  <div
                    role="status"
                    className="space-y-4 rounded-xl border border-accent-blue/30 bg-accent-soft p-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-accent-blue"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <h3 className="text-base font-semibold text-foreground">
                          Message validated & ready
                        </h3>
                        <p className="text-sm leading-relaxed text-muted">
                          Thanks, {submittedData.name}! Your message regarding{" "}
                          <span className="font-medium text-foreground">
                            &ldquo;{submittedData.subject}&rdquo;
                          </span>{" "}
                          passed validation. (Note: connect an email delivery
                          service such as Resend or Formspree to send live emails.)
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSubmittedData(null)}
                    >
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="text-xs font-medium text-foreground"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          placeholder="Your name"
                          aria-invalid={Boolean(errors.name)}
                          className={cn(
                            inputBaseClass,
                            errors.name && "border-red-500/80"
                          )}
                          {...register("name")}
                        />
                        {errors.name ? (
                          <p className="text-xs text-red-400">
                            {errors.name.message}
                          </p>
                        ) : null}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="text-xs font-medium text-foreground"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className={cn(
                            inputBaseClass,
                            errors.email && "border-red-500/80"
                          )}
                          {...register("email")}
                        />
                        {errors.email ? (
                          <p className="text-xs text-red-400">
                            {errors.email.message}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="text-xs font-medium text-foreground"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        placeholder="Opportunity, collaboration, or inquiry"
                        aria-invalid={Boolean(errors.subject)}
                        className={cn(
                          inputBaseClass,
                          errors.subject && "border-red-500/80"
                        )}
                        {...register("subject")}
                      />
                      {errors.subject ? (
                        <p className="text-xs text-red-400">
                          {errors.subject.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="text-xs font-medium text-foreground"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Write your message here..."
                        aria-invalid={Boolean(errors.message)}
                        className={cn(
                          inputBaseClass,
                          "resize-y",
                          errors.message && "border-red-500/80"
                        )}
                        {...register("message")}
                      />
                      {errors.message ? (
                        <p className="text-xs text-red-400">
                          {errors.message.message}
                        </p>
                      ) : null}
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

