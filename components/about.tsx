export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">About Me</h2>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I&apos;m an aspiring AI and Machine Learning specialist currently pursuing my MCA with a focus on
              Artificial Intelligence and Machine Learning at Lovely Professional University.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              With a strong foundation in Python programming and data analytics, I&apos;m passionate about developing
              intelligent solutions that leverage cutting-edge ML algorithms and deep learning techniques.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I combine technical expertise with practical project experience, building full-stack applications and
              data-driven solutions that solve real-world problems.
            </p>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-background/50 border border-border">
              <h3 className="font-semibold text-primary mb-2">Location</h3>
              <p className="text-muted-foreground">Jalandhar, India</p>
            </div>
            <div className="p-4 rounded-lg bg-background/50 border border-border">
              <h3 className="font-semibold text-accent mb-2">Current Focus</h3>
              <p className="text-muted-foreground">AI, ML Algorithms, Deep Learning & Data Science</p>
            </div>
            <div className="p-4 rounded-lg bg-background/50 border border-border">
              <h3 className="font-semibold text-secondary mb-2">Education</h3>
              <p className="text-muted-foreground">MCA in AI & ML (Expected 2027)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
