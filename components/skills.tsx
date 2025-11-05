export default function Skills() {
  const skillsCategories = [
    {
      category: "Languages",
      skills: ["Python", "JavaScript", "SQL"],
    },
    {
      category: "Databases",
      skills: ["MySQL", "MongoDB"],
    },
    {
      category: "ML & Data Tools",
      skills: ["Pandas", "NumPy", "Scikit-Learn", "TensorFlow", "Keras", "Power BI"],
    },
    {
      category: "Web Frameworks",
      skills: ["React.js", "Node.js", "Express.js"],
    },
    {
      category: "Concepts",
      skills: ["Machine Learning", "Deep Learning", "Data Visualization", "Business Analytics"],
    },
  ]

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Skills & Expertise</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {skillsCategories.map((category, index) => (
            <div key={index} className="p-6 rounded-lg border border-border bg-card/50">
              <h3 className="text-lg font-semibold text-primary mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-lg border border-border bg-card/50">
          <h3 className="text-xl font-semibold mb-4">Certifications & Achievements</h3>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span className="text-muted-foreground">
                <strong>Python Programming</strong> — SWAYAM
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span className="text-muted-foreground">
                <strong>Business Analytics</strong> — SWAYAM
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span className="text-muted-foreground">
                <strong>Hackathon Participation</strong> — Tech Blitz 2025
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span className="text-muted-foreground">
                Active participant in multiple hackathons demonstrating innovation and teamwork
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
