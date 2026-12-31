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
    period: "Mar 2026 - Present",
    type: "Full-time",
    highlights: [
      "Main developer of a Go data worker that runs data quality, catalog and lineage jobs inside the client's own environment and reports results over gRPC.",
      "Built its data quality engine: file checks with DuckDB on S3, Azure Blob, GCS and SMB shares, and SQL checks on SQL Server, PostgreSQL, BigQuery, Databricks and Microsoft Fabric.",
      "Built the workflow orchestration service in the Django and PostgreSQL backend, with versioned workflows, triggers and human approval steps.",
      "Designed the worker to keep its results through restarts and network loss, using an encrypted local queue, and packaged it for Linux, containers and Windows with signed updates.",
    ],
  },
  {
    role: "SDE Intern",
    company: "CoComply AI",
    period: "Nov 2025 - Mar 2026",
    type: "Internship",
    highlights: [
      "Built compliance features for banking clients with Django and Next.js: policy versioning, role-based permissions and internal review dashboards.",
      "Built global search across assets, policies and controls with Typesense.",
    ],
  },
  {
    role: "Founding Engineer",
    company: "Rydvu",
    period: "Dec 2025 - Present",
    type: "Freelance",
    highlights: [
      "Lead backend and infrastructure in a team of 3 building a ride-hailing platform.",
      "Run the full AWS setup: 18 services on EKS, staging and production in Terraform, deployments with Helm and ArgoCD, and monitoring with Prometheus and Grafana.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "LabFox.Studio",
    period: "Jul 2025 - Nov 2025",
    type: "Internship",
    highlights: [
      "Built FastAPI services integrating REST, GraphQL and DataHub SDKs.",
      "Built dataset chunking and retrieval pipelines for RAG on an existing Kafka and LangGraph backend.",
    ],
  },
  {
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    period: "Jul 2025 - Present",
    type: "Freelance",
    highlights: [
      "Delivered 2 online stores for small businesses, from requirements to launch, with payment and shipping integrations.",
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
