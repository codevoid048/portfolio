import { ArrowUpRight, Github } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { StoryPanel } from "@/components/story-panel"
import { cn } from "@/lib/utils"

type FeaturedProject = {
  title: string
  period: string
  summary: string
  preview: { src: string; alt: string }
  story: { heading: string; text: string }[]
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
      "Ride-hailing platform with rider and driver apps for iOS and Android, now in production testing before its public launch. I lead the backend and infrastructure.",
    preview: {
      src: "/projects/rydvu.webp",
      alt: "Rydvu website, with the headline Rides around Connecticut, priced up front",
    },
    story: [
      {
        heading: "Choosing simpler messaging",
        text: "The first version used Kafka to pass events between services. It was more to run than a team of 3 needed, so in March 2026 I moved everything to RabbitMQ. Services save an event in their own database before sending it, so a crash in between does not lose it.",
      },
      {
        heading: "Live location that survives a bad signal",
        text: "Trip updates first ran on Socket.IO in a NestJS service. I replaced that with a Go service and a small WebSocket protocol of our own. When a phone drops off the network and comes back, it picks up its old session and gets the recent updates it missed, even if it reconnects to a different server.",
      },
      {
        heading: "One driver, two rides",
        text: "Drivers are found by searching H3 map cells around the rider, a little wider each time. Before launch I traced what happens when many people book at once, and found that one driver could end up on two rides. Checking whether the driver is free is not enough, because two requests can pass that check at the same moment. Now accepting a ride also writes a record that PostgreSQL allows only once per driver, so the second one is refused.",
      },
      {
        heading: "Paying drivers once",
        text: "Payouts go through Stripe Connect, and a double-entry ledger records the money. The hard case is a payout that fails halfway, when you cannot tell if the money has left. So the system notes that a transfer is starting before it calls Stripe, and a retry reads that note first instead of sending the money again.",
      },
    ],
    stack: "Go, NestJS, PostgreSQL, RabbitMQ, Redis, gRPC, AWS EKS, Terraform, Helm, ArgoCD, Prometheus, Grafana",
    link: "https://rydvu.com",
  },
  {
    title: "DNSRex",
    period: "Dec 2026",
    summary:
      "Open-source terminal tool in Go. Finds a domain's subdomains from 8 passive sources, checks DNS, HTTP and TLS, and shows what changed between scans. Runs on Linux, macOS and Windows.",
    preview: {
      src: "/projects/dnsrex.webp",
      alt: "DNSRex in a terminal, listing the subdomains of a test domain with details of one host",
    },
    story: [
      {
        heading: "When the DNS server never says no",
        text: "One way to find subdomains is to try thousands of common names and see which exist. Some DNS setups time out on a missing name instead of saying it is missing, which makes almost every lookup fail. DNSRex tries a few random names first. If they time out, it skips that step and tells you why.",
      },
      {
        heading: "Not trusting what comes back",
        text: "A scanner reads data from servers it does not control. DNSRex checks every connection as it is made, so a redirect cannot lead it into a private network, and it cleans remote text before showing it in the terminal.",
      },
    ],
    stack: "Go, SQLite, Bubble Tea",
    github: "https://github.com/codevoid048/dnsrex",
  },
  {
    title: "Kriha Ethnics",
    period: "Feb 2026 - May 2026",
    summary:
      "Online store for women's ethnic wear, built with two other developers. Customers pay through Razorpay, and orders ship through Shiprocket. The site is currently offline.",
    preview: {
      src: "/projects/kriha.webp",
      alt: "Kriha Ethnics homepage, with the headline Stitched with dreams, draped in love",
    },
    story: [
      {
        heading: "Who built what",
        text: "Three of us built the store. I worked on payments, photo resizing and deployment. A teammate connected Shiprocket, which handles deliveries and returns.",
      },
      {
        heading: "Checking that a payment is real",
        text: "After a customer pays, their browser tells our server that the payment went through. A browser can be made to say anything, so the server checks Razorpay's signature first and only then confirms the order.",
      },
    ],
    stack: "Next.js, Django",
  },
  {
    title: "The Raja Cycle Stores",
    period: "Jul 2025 - Dec 2025",
    summary:
      "Online store for a local business, built from first requirements to launch. Runs on AWS Lambda and S3, with Redis caching and Cloudflare in front.",
    preview: {
      src: "/projects/raja.webp",
      alt: "The Raja Cycle Stores homepage, with cycles grouped by type of rider",
    },
    story: [
      {
        heading: "Getting the photos right",
        text: "A cycle store is mostly photos, and I changed how they are served several times. Today a small AWS Lambda function resizes each photo to the size the page needs, and CloudFront keeps the result so the work is not repeated.",
      },
      {
        heading: "Looking after it",
        text: "I still maintain the store. In December 2026 I moved its API setup to Terraform, and deployments no longer need stored AWS keys.",
      },
    ],
    stack: "React, TypeScript, AWS Lambda, S3, Redis, Cloudflare",
    link: "https://www.therajacyclestores.com",
  },
]

const otherProjects: OtherProject[] = [
  {
    title: "AI Yoga Assistant",
    summary: "Gives live feedback on yoga poses in the browser, using MoveNet pose detection.",
    link: "https://aiyogatutor.netlify.app/",
  },
  {
    title: "CodeQuest",
    summary: "Coding practice site built with a team, with daily challenges, a leaderboard and problems from LeetCode, GeeksforGeeks, CodeChef and Codeforces.",
    link: "https://codequest.srkrcodingclub.in",
  },
]

function ProjectCard({ project }: { project: FeaturedProject }) {
  const href = project.link ?? project.github
  const image = (
    <img
      src={project.preview.src}
      alt={project.preview.alt}
      width={1440}
      height={810}
      loading="lazy"
      decoding="async"
      className="aspect-video w-full object-cover object-top transition duration-500 ease-out dark:brightness-90 motion-safe:group-hover/preview:scale-[1.02] dark:group-hover/preview:brightness-100"
    />
  )
  const frame = "group/preview block overflow-hidden rounded-xl border border-border bg-muted"

  return (
    <article>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={project.link ? `Visit ${project.title}` : `${project.title} on GitHub`}
          className={cn(
            frame,
            "hover:border-muted-foreground/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          )}
        >
          {image}
        </a>
      ) : (
        <div className={frame}>{image}</div>
      )}

      <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
        <h3 className="font-medium text-foreground">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/title inline-flex items-center gap-2"
            >
              {project.title}
              {project.link ? (
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover/title:text-foreground transition-colors" />
              ) : (
                <Github className="h-4 w-4 text-muted-foreground group-hover/title:text-foreground transition-colors" />
              )}
            </a>
          ) : (
            project.title
          )}
        </h3>
        <span className="text-xs text-muted-foreground font-mono shrink-0">{project.period}</span>
      </div>

      <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-prose">{project.summary}</p>
      <p className="mt-3 text-xs text-muted-foreground/80 font-mono leading-relaxed">{project.stack}</p>

      <StoryPanel
        id={`story-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
        title={project.title}
        meta={project.period}
      >
        {project.story.map((part) => (
          <div key={part.heading} className="space-y-1.5">
            <h4 className="text-base font-medium tracking-normal text-foreground">{part.heading}</h4>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{part.text}</p>
          </div>
        ))}
      </StoryPanel>
    </article>
  )
}

export default function Projects({ className }: { className?: string }) {
  return (
    <section className={cn("space-y-8", className)}>
      <SectionHeading id="projects">Projects</SectionHeading>

      <div className="space-y-16">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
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
              <span className="text-muted-foreground">: {project.summary}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
