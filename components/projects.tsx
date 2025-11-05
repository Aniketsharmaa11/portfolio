export default function Projects() {
  const projects = [
    {
      title: "College Management System",
      description:
        "Comprehensive system for managing college operations including student management, course scheduling, and inventory tracking.",
      technologies: ["React.js", "Node.js", "Authentication", "Inventory Management"],
      features: [
        "User authentication and role-based access",
        "Dynamic inventory management",
        "Responsive user interface",
      ],
      link: "https://college-lemon.vercel.app/",
    },
    {
      title: "YourShop Website",
      description:
        "Responsive e-commerce platform for online shopping with full backend support and performance optimization.",
      technologies: ["React.js", "Node.js", "Express.js", "Performance Optimization"],
      features: [
        "Product catalog and shopping cart",
        "Backend optimization for fast performance",
        "Mobile-responsive design",
      ],
      link: "https://github.com/Harshbh7/YourShop",
    },
  ]

  return (
    <section id="projects" className="py-20 px-6 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group p-6 rounded-lg border border-border hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/10 bg-background"
            >
              <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground mb-4">{project.description}</p>

              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground mb-2">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-2 py-1 text-xs bg-primary/10 text-primary rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <ul className="space-y-2">
                  {project.features.map((feature, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-primary font-medium hover:text-primary/80 transition-colors"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
