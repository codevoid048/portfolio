import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

const skillCategories = [
  {
    name: "Languages",
    skills: "C, C++, Python, Java, JavaScript, TypeScript",
  },
  {
    name: "Frameworks",
    skills: "React, Next.js, shadcn/ui, Node.js, Express, FastAPI, Django, LangChain, LangGraph",
  },
  {
    name: "Databases",
    skills: "MongoDB, PostgreSQL, Redis",
  },
  {
    name: "Cloud & Tools",
    skills: "Docker, AWS, Cloudflare, RabbitMQ, Terraform, Helm",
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
            className="grid grid-cols-1 sm:grid-cols-[7.5rem_1fr] gap-1 sm:gap-4"
          >
            <dt className="font-medium text-foreground">{category.name}</dt>
            <dd className="text-muted-foreground leading-relaxed">{category.skills}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
