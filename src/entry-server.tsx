import { StrictMode } from "react"
import { renderToString } from "react-dom/server"
import Root from "./Root"

export function render() {
  return renderToString(
    <StrictMode>
      <Root />
    </StrictMode>
  )
}
