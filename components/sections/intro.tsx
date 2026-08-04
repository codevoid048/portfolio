import { ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/codevoid048" },
  { label: "LinkedIn", href: "https://linkedin.com/in/codevoid" },
  { label: "X", href: "https://x.com/code__void" },
  { label: "LeetCode", href: "https://leetcode.com/u/code__void" },
  { label: "Codeforces", href: "https://codeforces.com/profile/code__void" },
] as const

const PAGE_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
] as const

export default function Intro({ className }: { className?: string }) {
  return (
    <section className={cn("flex flex-col gap-6", className)}>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          William Keri
        </h1>
        <p className="text-sm font-medium text-muted-foreground">
          SDE I @ CoComply AI
        </p>
      </div>

      <p className="text-base text-muted-foreground leading-7 max-w-lg">
        SDE I at CoComply AI, building enterprise compliance and governance
        solutions for international banking clients. Architecting Rydvu, a production ride-hailing platform on AWS EKS. Full-stack background spanning React, Next.js, Node.js, and Python.
      </p>

      <nav
        aria-label="Page sections"
        className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm text-muted-foreground"
      >
        {PAGE_LINKS.map((link, index) => (
          <span key={link.href} className="inline-flex items-center">
            {index > 0 && <span className="mx-2 text-border">·</span>}
            <a
              href={link.href}
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
            >
              {link.label}
            </a>
          </span>
        ))}
      </nav>

      <div className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm text-muted-foreground">
        {SOCIAL_LINKS.map((link, index) => (
          <span key={link.href} className="inline-flex items-center">
            {index > 0 && <span className="mx-2 text-border">·</span>}
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-foreground hover:underline underline-offset-4 transition-colors"
            >
              {link.label}
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          </span>
        ))}
      </div>
    </section>
  )
}
