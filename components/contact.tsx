export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Email</p>
              <a
                href="mailto:aniketvashist2005@gmail.com"
                className="text-lg font-medium text-primary hover:text-primary/80 transition-colors"
              >
                aniketvashist2005@gmail.com
              </a>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Phone</p>
              <a
                href="tel:+919878261631"
                className="text-lg font-medium text-primary hover:text-primary/80 transition-colors"
              >
                +91 98782 61631
              </a>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Location</p>
              <p className="text-lg font-medium">Jalandhar, India</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">LinkedIn</p>
              <a
                href="https://linkedin.com/in/aniket-sharma-65a581385"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium text-accent hover:text-accent/80 transition-colors"
              >
                linkedin.com/in/aniket-sharma-65a581385
              </a>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">GitHub</p>
              <a
                href="https://github.com/Aniketsharmaa11"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium text-primary hover:text-primary/80 transition-colors"
              >
                github.com/Aniketsharmaa11
              </a>
            </div>
          </div>
        </div>

        <div className="text-center p-8 rounded-lg border border-border bg-background">
          <p className="text-muted-foreground mb-6">
            I&apos;m always interested in hearing about new opportunities and projects. Feel free to reach out!
          </p>
          <a
            href="mailto:aniketvashist2005@gmail.com"
            className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Send me an Email
          </a>
        </div>
      </div>
    </section>
  )
}
