export default function Experience() {
  const education = [
    {
      degree: "Master of Computer Applications",
      specialization: "Artificial Intelligence and Machine Learning",
      school: "Lovely Professional University (LPU), Jalandhar",
      date: "Expected Graduation: 2027",
      highlights: [
        "Comprehensive program covering AI, ML algorithms, deep learning, data science, and cloud computing",
        "Hands-on projects using Python, TensorFlow, Keras with practical exposure to real-world datasets",
      ],
    },
    {
      degree: "Bachelor of Computer Applications",
      school: "Chandigarh University",
      date: "Completed: May 2025",
      highlights: ["CGPA: 6.5"],
    },
    {
      degree: "Senior Secondary Education (Class XII)",
      school: "Kendriya Vidyalaya No. 3, Pathankot",
      date: "Completed: 2022",
      highlights: [],
    },
  ]

  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Education</h2>
        <div className="space-y-8">
          {education.map((item, index) => (
            <div key={index} className="pl-6 border-l-2 border-primary">
              <h3 className="text-xl font-semibold text-foreground mb-1">{item.degree}</h3>
              {item.specialization && <p className="text-primary font-medium mb-2">{item.specialization}</p>}
              <p className="text-muted-foreground mb-1">{item.school}</p>
              <p className="text-sm text-muted-foreground mb-4">{item.date}</p>
              {item.highlights.length > 0 && (
                <ul className="space-y-2">
                  {item.highlights.map((highlight, i) => (
                    <li key={i} className="text-muted-foreground text-sm flex gap-2">
                      <span className="text-primary">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
