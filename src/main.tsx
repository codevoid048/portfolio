import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import "@fontsource-variable/outfit"
import "@fontsource-variable/jetbrains-mono"
import "./globals.css"
import Root from "./Root"

const container = document.getElementById("root")!
const app = (
  <StrictMode>
    <Root />
  </StrictMode>
)

// Production HTML is prerendered (scripts/prerender.mjs); dev serves an empty root.
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
