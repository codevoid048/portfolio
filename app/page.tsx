import Skills from "@/components/sections/skills"
import Projects from "@/components/sections/projects"
import Contact from "@/components/sections/contact"
import Footer from "@/components/sections/footer"
import Intro from "@/components/sections/intro"
import WorkExperience from "@/components/sections/work-experience"

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <div className="max-w-2xl mx-auto px-6 py-24 space-y-20">
        <Intro />
        <WorkExperience />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </main>
  )
}
