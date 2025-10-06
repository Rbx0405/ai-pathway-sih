import { ArrowRight } from "lucide-react";

function Box({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="card text-center">
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-xs text-black/70 dark:text-white/70">{desc}</p>
    </div>
  );
}

export default function Diagram() {
  return (
    <section id="diagram" className="section-spacing">
      <div className="container-responsive">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">Diagram</h2>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Box title="Learner Profile" desc="Background, skills, context" />
            <div className="hidden md:flex justify-center">
              <ArrowRight />
            </div>
            <Box title="AI/ML Engine" desc="Profiling & recommendations" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Box title="NCVET DB" desc="NSQF, NOS, QP, QSC" />
            <div className="hidden md:flex justify-center">
              <ArrowRight />
            </div>
            <Box title="Adaptive Pathway" desc="Micro-credentials, Certs, OJT" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <Box title="Gamification" desc="Quests, Badges, Levels" />
            <div className="hidden md:flex justify-center">
              <ArrowRight />
            </div>
            <Box title="Feedback & LMI" desc="Real-time data & loops" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="md:col-start-2">
              <Box title="Output Dashboard" desc="Interactive career guidance" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
