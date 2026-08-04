import { Download, Mail } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

export default function Contact({ className }: { className?: string }) {
  return (
    <section className={cn("space-y-4", className)}>
      <SectionHeading id="contact">Contact</SectionHeading>
      <p className="text-muted-foreground leading-relaxed max-w-prose text-sm">
        Open to full-time roles, contract work, and interesting backend or
        full-stack projects. Reach out by email or grab my resume below.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 text-sm">
        <a
          href="mailto:williamkeri007@gmail.com"
          className="inline-flex items-center gap-2 text-foreground font-medium hover:underline underline-offset-4 transition-colors"
        >
          <Mail className="h-4 w-4" />
          <span>williamkeri007@gmail.com</span>
        </a>
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2 text-foreground font-medium hover:underline underline-offset-4 transition-colors"
        >
          <Download className="h-4 w-4" />
          <span>Download Resume</span>
        </a>
      </div>
    </section>
  )
}
