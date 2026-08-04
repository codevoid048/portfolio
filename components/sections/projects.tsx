import { ArrowUpRight, Github } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

type FeaturedProject = {
  title: string
  period: string
  summary: string
  stack: string
  github?: string
  link?: string
}

type OtherProject = {
  title: string
  summary: string
  link: string
}

const featuredProjects: FeaturedProject[] = [
  {
    title: "Rydvu",
    period: "Dec 2025 - Present",
    summary:
      "Production ride-hailing platform as a NestJS microservices monorepo on AWS EKS, with RabbitMQ event-driven communication, H3-based driver matching, Stripe Connect payouts, and a real-time WebSocket gateway.",
    stack: "NestJS, Golang, PostgreSQL, RabbitMQ, Redis, EKS, Helm, ArgoCD, Terraform",
    link: "https://rydvu.com",
  },
  {
    title: "The Raja Cycle Stores",
    period: "July 2025 - Dec 2025",
    summary:
      "Delivered end-to-end e-commerce solution for a local business, managing the full project lifecycle from requirements gathering to deployment. Built scalable cloud infrastructure with AWS Lambda/S3 and optimized performance using Redis caching and Cloudflare CDN",
    stack: "React, TypeScript, AWS Lambda, S3, Redis, Cloudflare",
    link: "https://www.therajacyclestores.com",
  },
  {
    title: "Kriha Ethnics",
    period: "Feb 2026 - May 2026",
    summary: "Full-stack e-commerce platform for women's ethnic wear, built with Django and Next.js, featuring Razorpay payments and Shiprocket-integrated order fulfillment.",
    stack: "Nextjs, Django",
    link: "https://krihaethnics.com"
  },
]

const otherProjects: OtherProject[] = [
  {
    title: "AI Yoga Assistant",
    summary: "Real-time pose detection and feedback using MoveNet.",
    link: "https://aiyogatutor.netlify.app/",
  },
  {
    title: "CodeQuest",
    summary: "Online competitive programming platform with automated code evaluation, online judge, and real-time collaboration features.",
    link: "https://codequest.srkrcodingclub.in",
  },
]

export default function Projects({ className }: { className?: string }) {
  return (
    <section className={cn("space-y-8", className)}>
      <SectionHeading id="projects">Projects</SectionHeading>

      <div className="space-y-8">
        {featuredProjects.map((project) => (
          <article key={project.title} className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-foreground">{project.title}</h3>
                {(project.github || project.link) && (
                  <div className="flex gap-2 text-muted-foreground">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="hover:text-foreground transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live site`}
                        className="hover:text-foreground transition-colors"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
              <span className="text-xs text-muted-foreground font-mono shrink-0">
                {project.period}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-prose">
              {project.summary}
            </p>
            <p className="text-xs text-muted-foreground/80 font-mono">{project.stack}</p>
          </article>
        ))}
      </div>

      <div className="space-y-3 pt-2">
        <h3 className="text-sm font-medium text-muted-foreground">Other work</h3>
        <ul className="space-y-2">
          {otherProjects.map((project) => (
            <li key={project.title} className="text-sm">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:underline underline-offset-4"
              >
                {project.title}
              </a>
              <span className="text-muted-foreground"> — {project.summary}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
