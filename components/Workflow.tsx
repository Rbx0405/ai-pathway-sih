import { Database, GraduationCap, Gauge, Gamepad2, BarChart3, LayoutDashboard, BrainCircuit } from "lucide-react";
import type { ReactNode } from "react";

function Card({ title, children, icon }: { title: string; children: ReactNode; icon: ReactNode }) {
  return (
    <div className="card h-full">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h3 className="font-semibold">{title}</h3>
      </div>
      <div className="text-sm text-black/70 dark:text-white/70 space-y-1">{children}</div>
    </div>
  );
}

export default function Workflow() {
  return (
    <section id="workflow" className="section-spacing">
      <div className="container-responsive">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">Flow Breakdown</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <Card title="A. Learner Profile Data" icon={<GraduationCap size={18} />}>
            <ul className="list-disc pl-4">
              <li>Academic background</li>
              <li>Skills & interests</li>
              <li>Socio-economic context</li>
              <li>Geography & language</li>
              <li>Career goals</li>
            </ul>
          </Card>

          <Card title="B. AI/ML Profiling & Recommendation" icon={<BrainCircuit size={18} />}>
            <ul className="list-disc pl-4">
              <li>Learning style mapping</li>
              <li>Industry demand alignment</li>
              <li>Skill gap analysis</li>
            </ul>
          </Card>

          <Card title="C. NCVET Qualifications DB" icon={<Database size={18} />}>
            <ul className="list-disc pl-4">
              <li>NSQF levels</li>
              <li>Sector Skills</li>
              <li>NOS / QSC</li>
              <li>Qualification Packs</li>
            </ul>
          </Card>

          <Card title="D. Adaptive Training Pathway" icon={<Gauge size={18} />}>
            <ul className="list-disc pl-4">
              <li>Micro-credentials</li>
              <li>Certifications</li>
              <li>On-the-Job Training (OJT)</li>
            </ul>
          </Card>

          <Card title="E. Gamification Layer" icon={<Gamepad2 size={18} />}>
            <ul className="list-disc pl-4">
              <li>Quests & challenges</li>
              <li>Badges & levels</li>
              <li>Roadmaps & streaks</li>
            </ul>
          </Card>

          <Card title="F. Feedback & Labour Market Data" icon={<BarChart3 size={18} />}>
            <ul className="list-disc pl-4">
              <li>Real-time industry feed</li>
              <li>Continuous feedback loop</li>
              <li>Outcome tracking</li>
            </ul>
          </Card>

          <div className="lg:col-span-3">
            <Card title="G. Output Dashboard" icon={<LayoutDashboard size={18} />}>
              <p>Interactive career guidance dashboard with progress, recommendations, and next steps.</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
