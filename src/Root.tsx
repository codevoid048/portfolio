import { ThemeProvider } from "@/components/theme-provider"
import App from "./App"

export default function Root() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <App />
    </ThemeProvider>
  )
}
