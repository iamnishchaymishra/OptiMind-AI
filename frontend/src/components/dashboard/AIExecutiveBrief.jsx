import {
  Brain,
  ShieldCheck,
  ShieldAlert,
  TrendingUp,
  Sparkles,
  ArrowRight,
  BadgeCheck,
  Rocket,
  Database,
  BarChart3,
  CheckCircle2,
  Download,
  Cpu,
  CalendarDays,
} from "lucide-react";

import { exportExecutiveReport } from "../../utils/pdfExport";

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl border border-slate-800 bg-slate-950/40 ${className}`}
  >
    {children}
  </div>
);

const SectionTitle = ({
  icon: Icon,
  badge,
  title,
  subtitle,
  color = "cyan",
}) => (
  <div className="mb-8">
    <div
      className={`mb-3 inline-flex items-center gap-2 rounded-full border px-4 py-2
      ${
        color === "cyan"
          ? "border-cyan-500/20 bg-cyan-500/10"
          : color === "emerald"
          ? "border-emerald-500/20 bg-emerald-500/10"
          : color === "amber"
          ? "border-amber-500/20 bg-amber-500/10"
          : "border-violet-500/20 bg-violet-500/10"
      }`}
    >
      <Icon
        size={16}
        className={
          color === "cyan"
            ? "text-cyan-400"
            : color === "emerald"
            ? "text-emerald-400"
            : color === "amber"
            ? "text-amber-400"
            : "text-violet-400"
        }
      />

      <span
        className={`text-xs font-semibold uppercase tracking-[0.25em]
        ${
          color === "cyan"
            ? "text-cyan-300"
            : color === "emerald"
            ? "text-emerald-300"
            : color === "amber"
            ? "text-amber-300"
            : "text-violet-300"
        }`}
      >
        {badge}
      </span>
    </div>

    <h3 className="text-3xl font-bold text-white">{title}</h3>

    <p className="mt-2 text-slate-400">{subtitle}</p>
  </div>
);

export default function AIExecutiveBrief({ analytics }) {
  if (!analytics) {
    return (
      <section className="max-w-7xl mx-auto px-8 pb-16">
        <Card className="p-12">

          <div className="flex items-center gap-6">

            <div className="rounded-3xl bg-cyan-500/10 p-6">

              <Brain
                size={38}
                className="text-cyan-400"
              />

            </div>

            <div>

              <div className="flex items-center gap-3">

                <h2 className="text-3xl font-bold text-white">
                  AI Executive Brief
                </h2>

                <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Gemini AI
                </span>

              </div>

              <p className="mt-4 max-w-2xl leading-8 text-slate-400">
                Upload a dataset to generate an executive report with AI
                powered insights, statistical analysis, business risks,
                recommendations and strategic opportunities.
              </p>

            </div>

          </div>

        </Card>
      </section>
    );
  }

  const {
    insights,
    health,
    metadata,
    kpis,
  } = analytics;

  const findings = insights?.key_findings ?? [];
  const risks =
    insights?.business_risks ??
    insights?.risks ??
    [];

  const opportunities =
    insights?.growth_opportunities ?? [];

  const recommendations =
    insights?.recommendations ?? [];

  const nextSteps =
    insights?.next_steps ?? [];

  const readinessScore = Math.round(
    (
      Number(health?.health_score || 0) +
      Number(health?.confidence_score || 0)
    ) / 2
  );

  const handleExport = () => {
    exportExecutiveReport(analytics);
  };

  return (
    <section className="max-w-7xl mx-auto px-8 pb-16">

      <div
        id="executive-report"
        className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-2xl backdrop-blur-xl"
      >

        {/* ================= HEADER ================= */}

        <div className="border-b border-slate-800 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-slate-900 px-10 py-8">

          <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

            <div className="flex items-start gap-5">

              <div className="rounded-3xl bg-cyan-500/10 p-5">

                <Brain
                  size={40}
                  className="text-cyan-400"
                />

              </div>

              <div>

                <div className="flex flex-wrap items-center gap-3">

                  <h2 className="text-4xl font-bold text-white">
                    AI Executive Brief
                  </h2>

                  <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">

                    <Cpu
                      size={12}
                      className="inline mr-2"
                    />

                    Gemini AI

                  </span>

                </div>

                <p className="mt-4 max-w-2xl leading-8 text-slate-400">
                  Executive-level insights generated from your uploaded
                  dataset using descriptive analytics and AI reasoning.
                </p>

              </div>

            </div>

            <div className="flex flex-col items-end gap-4">

              <button
                onClick={handleExport}
                className="flex items-center gap-3 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
              >

                <Download size={18} />

                Export Executive Report

              </button>

              <div className="flex items-center gap-2 text-sm text-slate-500">

                <CalendarDays size={15} />

                {metadata?.generated_at ?? "Just now"}

              </div>

            </div>

          </div>

        </div>

        {/* ================= KPI GRID ================= */}

        <div className="grid gap-6 border-b border-slate-800 p-8 md:grid-cols-2 xl:grid-cols-5">

          <Card className="p-6">

            <div className="flex items-center gap-3">

              <Database
                size={22}
                className="text-cyan-400"
              />

              <h4 className="font-semibold text-white">
                Dataset
              </h4>

            </div>

            <p className="mt-5 text-4xl font-bold text-white">
              {kpis.rows.toLocaleString()}
            </p>

            <p className="mt-2 text-slate-400">
              Rows analysed
            </p>

          </Card>

          <Card className="p-6">

            <div className="flex items-center gap-3">

              <BarChart3
                size={22}
                className="text-violet-400"
              />

              <h4 className="font-semibold text-white">
                Features
              </h4>

            </div>

            <p className="mt-5 text-4xl font-bold text-white">
              {kpis.columns}
            </p>

            <p className="mt-2 text-slate-400">
              Columns detected
            </p>

          </Card>

          <Card className="p-6">

            <div className="flex items-center gap-3">

              <BadgeCheck
                size={22}
                className="text-emerald-400"
              />

              <h4 className="font-semibold text-white">
                Quality
              </h4>

            </div>

            <p className="mt-5 text-4xl font-bold text-emerald-400">
              {health.quality_grade}
            </p>

            <p className="mt-2 text-slate-400">
              Overall grade
            </p>

          </Card>

          <Card className="p-6">

            <div className="flex items-center gap-3">

              <ShieldCheck
                size={22}
                className="text-cyan-400"
              />

              <h4 className="font-semibold text-white">
                Confidence
              </h4>

            </div>

            <p className="mt-5 text-4xl font-bold text-cyan-400">
              {health.confidence_score}%
            </p>

            <p className="mt-2 text-slate-400">
              AI confidence
            </p>

          </Card>

          <Card className="border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 p-6">

            <div className="flex items-center gap-3">

              <TrendingUp
                size={22}
                className="text-emerald-400"
              />

              <h4 className="font-semibold text-white">
                Readiness
              </h4>

            </div>

            <p className="mt-5 text-4xl font-bold text-emerald-400">
              {readinessScore}%
            </p>

            <p className="mt-2 text-slate-400">
              Business readiness
            </p>

          </Card>

        </div>
                {/* ================= EXECUTIVE SUMMARY ================= */}

        <div className="border-b border-slate-800 p-10">

          <SectionTitle
            icon={Brain}
            badge="Executive Intelligence"
            title="Executive Summary"
            subtitle="AI-generated interpretation of your uploaded dataset."
            color="cyan"
          />

          <div className="overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-slate-950">

            <div className="border-b border-cyan-500/10 px-8 py-5">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <Sparkles
                    size={22}
                    className="text-cyan-400"
                  />

                  <h4 className="font-semibold text-white">
                    AI Business Interpretation
                  </h4>

                </div>

                <div className="rounded-xl bg-cyan-500/10 px-4 py-2">

                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                    Confidence
                  </p>

                  <p className="mt-1 text-xl font-bold text-cyan-400">
                    {health.confidence_score}%
                  </p>

                </div>

              </div>

            </div>

            <div className="p-8">

              <p className="text-lg leading-9 text-slate-300">

                {insights.executive_summary}

              </p>

            </div>

          </div>

        </div>

        {/* ================= DATA QUALITY ================= */}

        <div className="border-b border-slate-800 p-10">

          <SectionTitle
            icon={ShieldCheck}
            badge="Data Health"
            title="Data Quality Assessment"
            subtitle="Overall reliability and quality of the uploaded dataset."
            color="emerald"
          />

          <div className="grid gap-8 xl:grid-cols-3">

            {/* Left */}

            <div className="xl:col-span-2">

              <div className="overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-slate-900 to-slate-950">

                <div className="border-b border-emerald-500/10 px-8 py-5">

                  <div className="flex items-center gap-3">

                    <ShieldCheck
                      size={22}
                      className="text-emerald-400"
                    />

                    <h4 className="font-semibold text-white">
                      AI Assessment
                    </h4>

                  </div>

                </div>

                <div className="p-8">

                  <p className="text-lg leading-9 text-slate-300">

                    {insights.data_quality}

                  </p>

                </div>

              </div>

            </div>

            {/* Right */}

            <div className="space-y-5">

              <Card className="p-6">

                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  Dataset Health
                </p>

                <p className="mt-4 text-5xl font-bold text-cyan-400">
                  {health.health_score}%
                </p>

              </Card>

              <Card className="p-6">

                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  AI Confidence
                </p>

                <p className="mt-4 text-5xl font-bold text-emerald-400">
                  {health.confidence_score}%
                </p>

              </Card>

              <Card className="border-emerald-500/20 bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 p-6">

                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  Business Readiness
                </p>

                <p className="mt-4 text-5xl font-bold text-white">
                  {readinessScore}%
                </p>

              </Card>

            </div>

          </div>

        </div>

        {/* ================= KEY FINDINGS & RISKS ================= */}

        <div className="border-b border-slate-800 p-10">

          <div className="grid gap-10 xl:grid-cols-2">

            {/* ================= FINDINGS ================= */}

            <div>

              <SectionTitle
                icon={Sparkles}
                badge="AI Findings"
                title="Key Business Findings"
                subtitle="The most significant observations identified by the AI."
                color="cyan"
              />

              {findings.length === 0 ? (

                <Card className="p-8 text-center">

                  <Sparkles
                    size={34}
                    className="mx-auto mb-4 text-cyan-400"
                  />

                  <p className="text-slate-400">
                    No meaningful findings were generated.
                  </p>

                </Card>

              ) : (

                <div className="space-y-5">

                  {findings.map((finding, index) => (

                    <Card
                      key={index}
                      className="transition hover:border-cyan-500/40 hover:-translate-y-1"
                    >

                      <div className="flex gap-6 p-6">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">

                          <ArrowRight
                            size={22}
                            className="text-cyan-400"
                          />

                        </div>

                        <div className="flex-1">

                          <div className="mb-3 flex items-center justify-between">

                            <h4 className="font-semibold text-white">
                              Finding {index + 1}
                            </h4>

                            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-300">
                              Insight
                            </span>

                          </div>

                          <p className="leading-8 text-slate-300">
                            {finding}
                          </p>

                        </div>

                      </div>

                    </Card>

                  ))}

                </div>

              )}

            </div>
                        {/* ================= RISKS ================= */}

            <div>

              <SectionTitle
                icon={ShieldAlert}
                badge="Risk Assessment"
                title="Business Risks"
                subtitle="Potential concerns that may impact business outcomes."
                color="amber"
              />

              {risks.length === 0 ? (

                <Card className="p-8 text-center">

                  <ShieldCheck
                    size={34}
                    className="mx-auto mb-4 text-emerald-400"
                  />

                  <p className="text-slate-400">
                    No significant business risks were identified.
                  </p>

                </Card>

              ) : (

                <div className="space-y-5">

                  {risks.map((risk, index) => (

                    <Card
                      key={index}
                      className="border-amber-500/15 bg-gradient-to-r from-amber-500/5 via-slate-900 to-slate-900 transition hover:border-amber-400/40 hover:-translate-y-1"
                    >

                      <div className="flex gap-6 p-6">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10">

                          <ShieldAlert
                            size={22}
                            className="text-amber-400"
                          />

                        </div>

                        <div className="flex-1">

                          <div className="mb-3 flex items-center justify-between">

                            <h4 className="font-semibold text-white">
                              Risk {index + 1}
                            </h4>

                            <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-300">
                              Medium Impact
                            </span>

                          </div>

                          <p className="leading-8 text-slate-300">
                            {risk}
                          </p>

                        </div>

                      </div>

                    </Card>

                  ))}

                </div>

              )}

            </div>

          </div>

        </div>

        {/* ================= GROWTH OPPORTUNITIES ================= */}

        <div className="border-b border-slate-800 p-10">

          <SectionTitle
            icon={Rocket}
            badge="Growth Strategy"
            title="Growth Opportunities"
            subtitle="Areas where AI believes additional value can be unlocked."
            color="violet"
          />

          {opportunities.length === 0 ? (

            <Card className="p-10 text-center">

              <Rocket
                size={36}
                className="mx-auto mb-4 text-violet-400"
              />

              <p className="text-slate-400">
                No growth opportunities were identified.
              </p>

            </Card>

          ) : (

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {opportunities.map((opportunity, index) => (

                <div
                  key={index}
                  className="overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-slate-900 to-slate-950 transition hover:-translate-y-2 hover:border-violet-400/40"
                >

                  <div className="h-2 bg-gradient-to-r from-violet-500 to-cyan-400" />

                  <div className="p-7">

                    <div className="mb-5 flex items-center justify-between">

                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">

                        <Rocket
                          size={24}
                          className="text-violet-400"
                        />

                      </div>

                      <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-violet-300">
                        Opportunity {index + 1}
                      </span>

                    </div>

                    <p className="leading-8 text-slate-300">
                      {opportunity}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>
                {/* ================= EXECUTIVE RECOMMENDATIONS ================= */}

        <div className="border-b border-slate-800 p-10">

          <SectionTitle
            icon={CheckCircle2}
            badge="Actionable Insights"
            title="Executive Recommendations"
            subtitle="AI-generated actions to improve business performance."
            color="emerald"
          />

          {recommendations.length === 0 ? (

            <Card className="p-10 text-center">

              <CheckCircle2
                size={36}
                className="mx-auto mb-4 text-emerald-400"
              />

              <p className="text-slate-400">
                No recommendations were generated.
              </p>

            </Card>

          ) : (

            <div className="space-y-6">

              {recommendations.map((recommendation, index) => (

                <Card
                  key={index}
                  className="border-emerald-500/20 bg-gradient-to-r from-emerald-500/5 via-slate-900 to-slate-900 transition hover:border-emerald-400/40 hover:-translate-y-1"
                >

                  <div className="flex gap-6 p-7">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10">

                      <CheckCircle2
                        size={24}
                        className="text-emerald-400"
                      />

                    </div>

                    <div className="flex-1">

                      <div className="mb-4 flex items-center justify-between">

                        <h4 className="font-semibold text-white">
                          Recommendation {index + 1}
                        </h4>

                        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-300">
                          High Priority
                        </span>

                      </div>

                      <p className="leading-8 text-slate-300">
                        {recommendation}
                      </p>

                    </div>

                  </div>

                </Card>

              ))}

            </div>

          )}

        </div>

        {/* ================= NEXT STEPS ================= */}

        <div className="border-b border-slate-800 p-10">

          <SectionTitle
            icon={ArrowRight}
            badge="Execution Plan"
            title="Recommended Next Steps"
            subtitle="Suggested roadmap for implementing the insights."
            color="cyan"
          />

          {nextSteps.length === 0 ? (

            <Card className="p-10 text-center">

              <ArrowRight
                size={36}
                className="mx-auto mb-4 text-cyan-400"
              />

              <p className="text-slate-400">
                No follow-up actions were generated.
              </p>

            </Card>

          ) : (

            <div className="relative">

              <div className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-cyan-500 via-cyan-400/40 to-transparent" />

              <div className="space-y-8">

                {nextSteps.map((step, index) => (

                  <div
                    key={index}
                    className="relative flex gap-6"
                  >

                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-slate-900">

                      <span className="font-bold text-cyan-400">
                        {index + 1}
                      </span>

                    </div>

                    <Card className="flex-1 p-6 transition hover:border-cyan-500/40">

                      <h4 className="mb-3 text-lg font-semibold text-white">
                        Step {index + 1}
                      </h4>

                      <p className="leading-8 text-slate-300">
                        {step}
                      </p>

                    </Card>

                  </div>

                ))}

              </div>

            </div>

          )}

        </div>
                {/* ================= FOOTER ================= */}

        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 px-10 py-10">

          <div className="grid gap-10 xl:grid-cols-[2fr_1fr]">

            {/* Left */}

            <div>

              <div className="flex items-center gap-4">

                <div className="rounded-2xl bg-cyan-500/10 p-4">

                  <Brain
                    size={28}
                    className="text-cyan-400"
                  />

                </div>

                <div>

                  <h3 className="text-2xl font-bold text-white">
                    Generated by OptiMind AI
                  </h3>

                  <p className="mt-2 text-slate-400">
                    Enterprise Analytics Platform
                  </p>

                </div>

              </div>

              <p className="mt-8 max-w-3xl leading-8 text-slate-400">

                This executive report combines descriptive analytics,
                automated data profiling, statistical summaries and
                generative AI to produce business-ready insights.
                Recommendations should be validated alongside domain
                expertise before strategic decision making.

              </p>

            </div>

            {/* Right */}

            <div className="grid gap-4">

              <Card className="p-5">

                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Dataset Health
                </p>

                <p className="mt-3 text-3xl font-bold text-cyan-400">
                  {health.health_score}%
                </p>

              </Card>

              <Card className="p-5">

                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  AI Confidence
                </p>

                <p className="mt-3 text-3xl font-bold text-emerald-400">
                  {health.confidence_score}%
                </p>

              </Card>

              <Card className="p-5">

                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Quality Grade
                </p>

                <p className="mt-3 text-3xl font-bold text-white">
                  {health.quality_grade}
                </p>

              </Card>

              <Card className="border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-5">

                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Business Readiness
                </p>

                <p className="mt-3 text-3xl font-bold text-emerald-400">
                  {readinessScore}%
                </p>

              </Card>

            </div>

          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">

            <span>
              © 2026 OptiMind AI • Enterprise Analytics Platform
            </span>

            <span>
              Generated on {metadata?.generated_at ?? "Just now"}
            </span>

          </div>

        </div>

      </div>

    </section>

  );
}