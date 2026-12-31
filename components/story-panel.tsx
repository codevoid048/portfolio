import { useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowRight, X } from "lucide-react"

// From this width the page has room to move left and sit beside the panel.
// Keep in sync with the .story-panel rules in globals.css.
const SIDE_BY_SIDE = "(min-width: 1240px)"

type StoryPanelProps = {
  id: string
  title: string
  meta: string
  children: ReactNode
}

export function StoryPanel({ id, title, meta, children }: StoryPanelProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  function toggle() {
    const panel = ref.current
    if (!panel) return
    if (panel.open) return panel.close()

    document
      .querySelectorAll<HTMLDialogElement>("dialog.story-panel[open]")
      .forEach((other) => other.close())

    if (window.matchMedia(SIDE_BY_SIDE).matches) panel.show()
    else panel.showModal()
    panel.scrollTop = 0
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    const close = () => ref.current?.close()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
    }
    const media = window.matchMedia(SIDE_BY_SIDE)
    document.addEventListener("keydown", onKeyDown)
    media.addEventListener("change", close)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      media.removeEventListener("change", close)
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={id}
        className="group/more mt-2 inline-flex items-center gap-1.5 rounded py-2 text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {open ? "Close" : "Read more"}
        <span className="sr-only"> about {title}</span>
        <ArrowRight
          aria-hidden="true"
          className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${open ? "rotate-180" : "group-hover/more:translate-x-0.5"}`}
        />
      </button>

      <dialog
        ref={ref}
        id={id}
        aria-labelledby={`${id}-title`}
        className="story-panel"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) ref.current?.close()
        }}
      >
        <div className="min-h-full">
          <header className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-card px-6 pb-3 pt-5 sm:px-10 sm:pt-8">
            <div>
              <h3 id={`${id}-title`} className="font-medium text-foreground">{title}</h3>
              <p className="mt-1.5 font-mono text-xs text-muted-foreground">{meta}</p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label={`Close ${title}`}
              className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </header>
          <div className="space-y-6 px-6 pb-12 pt-4 sm:px-10">{children}</div>
        </div>
      </dialog>
    </>
  )
}
