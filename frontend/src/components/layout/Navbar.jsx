import { BrainCircuit } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full h-16 border-b border-slate-800 bg-slate-950 px-8 flex items-center justify-between">

      <div className="flex items-center gap-3">

        <div className="bg-cyan-500/20 p-2 rounded-xl">
          <BrainCircuit
            className="text-cyan-400"
            size={28}
          />
        </div>

        <div>
          <h1 className="text-white text-xl font-bold">
            OptiMind AI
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