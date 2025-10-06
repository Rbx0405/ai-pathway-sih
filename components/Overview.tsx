import { Scale, ShieldCheck, UsersRound } from "lucide-react";

export default function Overview() {
  return (
    <section id="overview" className="section-spacing">
      <div className="container-responsive grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Platform Overview</h2>
          <p className="mt-4 text-black/70 dark:text-white/70">
            This platform addresses the complexity of choosing the right
            training and certification path by generating adaptive learning
            routes tailored to each learner's background, goals, and industry
            demand.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <UsersRound className="mt-0.5" size={18} />
              <div>
                <strong>Scalable to millions</strong> — cloud-ready architecture
                and CDN-backed assets ensure performance at national scale.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5" size={18} />
              <div>
                <strong>Compliance</strong> — adheres to GDPR and India IT Act
                with privacy-by-design, consent, and data minimization.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Scale className="mt-0.5" size={18} />
              <div>
                <strong>What it solves</strong> — bridges learners and labour
                market needs with AI-driven proficiency mapping and
                qualifications linkage.
              </div>
            </li>
          </ul>
        </div>
        <div className="md:justify-self-end">
          <div className="aspect-[4/3] w-full md:w-[520px] rounded-2xl border border-black/10 dark:border-white/10 bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-sky-950/40 dark:via-black dark:to-emerald-950/40 grid place-items-center">
            <div className="text-center px-6">
              <div className="text-7xl">📈</div>
              <p className="mt-3 text-sm text-black/60 dark:text-white/60">
                Text + Illustration placeholder
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
