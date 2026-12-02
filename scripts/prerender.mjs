// Renders the app to HTML at build time and injects it into dist/index.html,
// so crawlers get the full page content without running JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("..", import.meta.url))
const indexPath = `${root}dist/index.html`

const { render } = await import(`${root}dist-ssr/entry-server.js`)
const template = await readFile(indexPath, "utf-8")

if (!template.includes("<!--app-html-->")) {
  throw new Error("dist/index.html is missing the <!--app-html--> placeholder")
}

await writeFile(indexPath, template.replace("<!--app-html-->", render()))
await rm(`${root}dist-ssr`, { recursive: true, force: true })

console.log("Prerendered dist/index.html")
