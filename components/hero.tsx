export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 py-12 lg:py-0">
      <div className="max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-block mb-6 px-4 py-2 bg-primary/8 rounded-lg text-xs font-semibold text-primary uppercase tracking-wide border border-primary/20">
              Artificial Intelligence & Machine Learning
            </div>

            <h1 className="text-5xl lg:text-6xl font-black mb-4 text-foreground">
              <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">Aniket</span>
            </h1>

            <h2 className="text-2xl lg:text-3xl font-bold mb-6 text-muted-foreground">
              AI & Machine Learning Specialist
            </h2>

            <p className="text-lg lg:text-xl text-muted-foreground mb-8 text-balance leading-relaxed max-w-lg">
              MCA in Artificial Intelligence & Machine Learning | Passionate about building intelligent solutions
              through Python, deep learning, and modern web technologies to solve real-world problems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="mailto:aniketvashist2005@gmail.com"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get in Touch
              </a>
              <a
                href="#projects"
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300"
              >
                View My Work
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_2847i72847i72847-11iGDLtR9RdbPcZPWQv3TWQSjRR0co.png"
                alt="Aniket - AI and Machine Learning Specialist"
                className="w-64 h-80 lg:w-72 lg:h-96 rounded-xl shadow-2xl object-cover ring-2 ring-primary/20"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/15 to-accent/10 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
