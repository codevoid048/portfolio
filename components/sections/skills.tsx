import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

const skillCategories = [
  {
    name: "Languages",
    skills: "Go, Python, TypeScript, JavaScript, SQL, Java, C++",
  },
  {
    name: "Backend",
    skills: "Django, NestJS, FastAPI, Node.js, Express, REST APIs, gRPC, WebSockets, RabbitMQ",
  },
  {
    name: "Frontend and AI",
    skills: "React, Next.js, LangGraph, RAG",
  },
  {
    name: "Databases",
    skills: "PostgreSQL, Redis, MongoDB, DuckDB, SQLite, Typesense",
  },
  {
    name: "Cloud and DevOps",
    skills: "AWS (EKS, EC2, Lambda, S3), Kubernetes, Docker, Terraform, Helm, ArgoCD, Grafana, CI/CD",
  },
]

export default function Skills({ className }: { className?: string }) {
  return (
    <section className={cn("space-y-6", className)}>
      <SectionHeading id="stack">Stack</SectionHeading>
      <dl className="space-y-3 text-sm">
        {skillCategories.map((category) => (
          <div
            key={category.name}
            className="grid grid-cols-1 sm:grid-cols-[8.5rem_1fr] gap-1 sm:gap-4"
          >
            <dt className="font-medium text-foreground">{category.name}</dt>
            <dd className="text-muted-foreground leading-relaxed">{category.skills}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
