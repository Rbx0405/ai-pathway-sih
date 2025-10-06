import { ArrowRight, Workflow } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="section-spacing">
      <div className="container-responsive grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight dark:text-white">
            AI-Powered Personalized Learning Path Generator
          </h1>
          <p className="mt-2 text-lg heading-gradient font-semibold dark:text-white">
            (Enhanced with Gamification)
          </p>
          <p className="mt-4 text-base text-black/70 dark:text-white/70">
            A modern platform for learners aged 17–25 to discover, build, and
            track adaptive learning pathways aligned to industry demand. AI/ML
            maps learner profiles to NCVET qualifications and generates
            actionable training routes with gamified motivation.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#workflow"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              <Workflow size={18} /> Explore Workflow
            </a>
            <a
              href="/about"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Get Started <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div className="md:justify-self-end">
          <div className="aspect-[4/3] w-full md:w-[480px] rounded-2xl border border-black/10 dark:border-white/10 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-indigo-950/40 dark:via-black dark:to-purple-950/40 grid place-items-center">
            <div className="text-center px-6">
              <div className="text-7xl">🎓</div>
              <p className="mt-3 text-sm text-black/60 dark:text-white/60">
                Placeholder illustration
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
