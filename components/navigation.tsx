"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const sections = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setIsOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 lg:hidden p-2 bg-primary/10 rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:sticky lg:top-0 lg:h-screen bg-card border-r border-border p-12">
        <div className="mb-12">
          <h1 className="text-2xl font-bold text-primary mb-2">Aniket</h1>
          <p className="text-sm text-muted-foreground">AI & ML Specialist</p>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="text-left px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-primary/5 transition-colors"
            >
              {section.label}
            </button>
          ))}
        </nav>

        <div className="flex gap-4 pt-8 border-t border-border">
          <a
            href="https://github.com/Aniketsharmaa11"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
          >
            <span className="text-sm font-bold">GH</span>
          </a>
          <a
            href="https://linkedin.com/in/aniket-sharma-65a581385"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-accent/10 text-accent hover:bg-accent/20 transition-colors"
          >
            <span className="text-sm font-bold">LI</span>
          </a>
          <a
            href="mailto:aniketvashist2005@gmail.com"
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors"
          >
            <span className="text-sm font-bold">@</span>
          </a>
        </div>
      </aside>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 pt-20 lg:hidden">
          <nav className="flex flex-col gap-2 p-6">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className="text-left px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
              >
                {section.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
