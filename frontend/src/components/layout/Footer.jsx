import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-800 bg-slate-950">
      <div className="max-w-7xl mx-auto px-8 py-10">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-10">

          {/* Left */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              OptiMind <span className="text-cyan-400">AI</span>
            </h2>

            <p className="text-slate-400 mt-2 max-w-md leading-relaxed">
              Transform raw business data into executive intelligence using
              AI-powered analytics, automated insights, and interactive
              dashboards.
            </p>
          </div>

          {/* Middle */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Platform
            </h3>

            <ul className="space-y-2 text-slate-400">
              <li>Dataset Analytics</li>
              <li>Executive Dashboard</li>
              <li>Business Insights</li>
              <li>AI Recommendations</li>
            </ul>
          </div>

          {/* Right */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Connect
            </h3>

            <div className="flex gap-4">

              <a
                href="https://github.com/iamnishchaymishra/OptiMind-AI"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-cyan-500/20 transition"
              >
                <Github className="text-cyan-400" size={20} />
              </a>

              <a
                href="www.linkedin.com/in/nishchaymishra"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-cyan-500/20 transition"
              >
                <Linkedin className="text-cyan-400" size={20} />
              </a>

              <a
                href="mailto:nishchay.mishra030@nmims.edu.in"
                className="p-2 rounded-lg bg-slate-900 hover:bg-cyan-500/20 transition"
              >
                <Mail className="text-cyan-400" size={20} />
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-500 text-sm">
            © 2026 OptiMind AI. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm text-slate-500">

            <span>Powered by Gemini 2.5 Flash</span>

            <span>•</span>

            <span>Enterprise Decision Intelligence</span>

          </div>

        </div>

      </div>
    </footer>
  );
}