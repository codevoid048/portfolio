import { useRef } from "react"
import { flushSync } from "react-dom"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

// The icons switch with CSS, so the prerendered HTML is right in both themes.
export function ThemeToggle() {
  const ref = useRef<HTMLButtonElement>(null)
  const { resolvedTheme, setTheme } = useTheme()

  function toggle() {
    const next = resolvedTheme === "dark" ? "light" : "dark"
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!ref.current || !document.startViewTransition || reducedMotion) {
      setTheme(next)
      return
    }

    // The new theme spreads out in a circle from the button.
    const box = ref.current.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next))
    })
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 500,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        )
      })
      // Skipped when the tab is hidden or the button is pressed again; the theme still changes.
      .catch(() => {})
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="-mr-3 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-foreground/10 hover:text-foreground active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Sun aria-hidden="true" className="hidden h-5 w-5 dark:block" />
      <Moon aria-hidden="true" className="h-5 w-5 dark:hidden" />
    </button>
  )
}
