export default function Navbar() {
  return (
    <nav className="w-full h-16 border-b border-slate-800 bg-slate-950 px-8 flex items-center justify-between">

      <div className="flex items-center gap-3">

        <img
          src="/brain-logo.png"
          alt="OptiMind AI"
          className="h-10 w-10 object-contain"
        />

        <div>
          <h1 className="text-white text-xl font-bold tracking-tight">
            OptiMind
            <span className="text-cyan-400"> AI</span>
          </h1>

          <p className="text-xs text-slate-400">
            Enterprise Decision Intelligence
          </p>
        </div>

      </div>

      <div className="text-sm text-slate-400">
        Predict • Optimize • Decide
      </div>

    </nav>
  );
}