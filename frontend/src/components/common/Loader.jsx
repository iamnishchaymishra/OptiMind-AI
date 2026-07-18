import {
  Brain,
  Database,
  BarChart3,
  Sparkles,
  Activity,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const STEPS = [
  {
    icon: Database,
    title: "Reading Dataset",
  },
  {
    icon: Activity,
    title: "Building Data Profile",
  },
  {
    icon: BarChart3,
    title: "Generating Visualizations",
  },
  {
    icon: Brain,
    title: "Running AI Analysis",
  },
  {
    icon: Sparkles,
    title: "Preparing Executive Insights",
  },
];

export default function Loader() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-16">

      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl p-12">

        {/* Header */}

        <div className="flex flex-col items-center text-center">

          <div className="rounded-full bg-cyan-500/10 p-6">

            <Loader2
              size={52}
              className="animate-spin text-cyan-400"
            />

          </div>

          <h2 className="mt-8 text-4xl font-bold text-white">
            OptiMind AI is analyzing your dataset
          </h2>

          <p className="mt-4 max-w-2xl text-lg text-slate-400">
            Please wait while we profile your data,
            calculate statistics, generate interactive
            visualizations and produce executive AI insights.
          </p>

        </div>

        {/* Progress */}

        <div className="mt-12">

          <div className="h-3 overflow-hidden rounded-full bg-slate-800">

            <div
              className="
                h-full
                w-2/3
                animate-pulse
                rounded-full
                bg-cyan-500
              "
            />

          </div>

        </div>

        {/* Steps */}

        <div className="mt-12 grid gap-5 md:grid-cols-2">

          {STEPS.map((step, index) => {

            const Icon = step.icon;

            return (

              <div
                key={index}
                className="
                  flex
                  items-center
                  justify-between
                  rounded-2xl
                  border
                  border-slate-800
                  bg-slate-950/40
                  p-5
                "
              >

                <div className="flex items-center gap-4">

                  <div className="rounded-xl bg-cyan-500/10 p-3">

                    <Icon
                      size={22}
                      className="text-cyan-400"
                    />

                  </div>

                  <span className="font-medium text-white">

                    {step.title}

                  </span>

                </div>

                <Loader2
                  size={20}
                  className="animate-spin text-cyan-400"
                />

              </div>

            );

          })}

        </div>

        {/* Footer */}

        <div className="mt-12 flex items-center justify-center gap-3 text-slate-400">

          <CheckCircle2
            size={18}
            className="text-emerald-400"
          />

          Executive-grade analytics are being generated.

        </div>

      </div>

    </section>
  );
}