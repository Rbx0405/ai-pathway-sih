import { Shield, Rocket, Gamepad2, Bot } from "lucide-react";

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="card h-full">
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-black/70 dark:text-white/70">{desc}</p>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="section-spacing">
      <div className="container-responsive">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">Key Features</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <FeatureCard
            icon={<Rocket size={18} />}
            title="Scalable Architecture"
            desc="Built to serve millions with cloud-native, CDN, and caching strategies."
          />
          <FeatureCard
            icon={<Shield size={18} />}
            title="Data Security & Privacy"
            desc="Compliance with GDPR & Indian IT Act using consent, encryption, and access control."
          />
          <FeatureCard
            icon={<Gamepad2 size={18} />}
            title="Gamification for Motivation"
            desc="Quests, badges, levels, and streaks to keep learners engaged."
          />
          <FeatureCard
            icon={<Bot size={18} />}
            title="AI Chatbot (GPT Career Buddy)"
            desc="Conversational guidance for pathways, skills, and opportunities."
          />
        </div>
      </div>
    </section>
  );
}
