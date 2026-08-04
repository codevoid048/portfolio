import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

type Experience = {
  role: string
  company: string
  period: string
  type: "Full-time" | "Internship" | "Part-time" | "Freelance"
  highlights: string[]
}

const experiences: Experience[] = [
  {
    role: "SDE I",
    company: "CoComply AI",
    period: "Jun 2026 - Present",
    type: "Full-time",
    highlights: [
      "Design and deliver enterprise compliance and governance solutions for international banking clients.",
      "Develop AI-powered compliance automation through document analysis, classification, and workflow automation.",
      "Lead development of the Data Quality Engine (DQE) for in-cloud data validation and governance.",
    ],
  },
  {
    role: "SDE Intern",
    company: "CoComply AI",
    period: "Nov 2025 - Jun 2026",
    type: "Internship",
    highlights: [
      "Built compliance workflows across 2 banking clients using Django, Next.js, and LLM-powered features.",
      "Delivered internal dashboards that reduced manual compliance review time for banking operations.",
      "Collaborated with cross-functional teams across time zones under tight regulatory requirements.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "LabFox.Studio",
    period: "Jul 2025 - Nov 2025",
    type: "Internship",
    highlights: [
      "Contributed to backend architecture with FastAPI, Kafka, and LangGraph for RAG features.",
      "Built FastAPI services integrating REST, GraphQL, and DataHub SDKs, improving response times by 30–40%.",
      "Implemented scalable dataset processing pipelines with strategic chunking and optimized retrieval.",
    ],
  },
  {
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    period: "Jul 2025 - Present",
    type: "Freelance",
    highlights: [
      "Delivered 3+ production applications for startups across e-commerce, SaaS, and business platforms.",
    ],
  },
]

export default function WorkExperience({ className }: { className?: string }) {
  return (
    <section className={cn("space-y-8", className)}>
      <SectionHeading id="experience">Experience</SectionHeading>
      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <div key={idx} className="group relative border-l border-border/50 pl-6 pb-2">
            <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border border-border bg-background group-hover:border-foreground transition-colors" />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <h3 className="font-medium text-foreground">{exp.role}</h3>
              <span className="text-xs text-muted-foreground font-mono">{exp.period}</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <p className="text-sm font-medium text-muted-foreground">{exp.company}</p>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground font-medium uppercase tracking-wider">
                {exp.type}
              </span>
            </div>
            <ul className="list-disc pl-4 space-y-1.5 text-sm text-muted-foreground leading-relaxed max-w-prose">
              {exp.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
