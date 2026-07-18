import { useRef, useState } from "react";
import {
  UploadCloud,
  Brain,
  Sparkles,
  Database,
  FileSpreadsheet,
  Loader2,
  FileCheck,
  X,
} from "lucide-react";

const MAX_FILE_SIZE = 50 * 1024 * 1024;

const SUPPORTED_TYPES = [
  ".csv",
  ".xlsx",
  ".xls",
];

export default function Hero({
  onUpload,
  loading,
}) {
  const fileInputRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  function validateFile(file) {
    if (!file) return false;

    const extension = "." + file.name.split(".").pop().toLowerCase();

    if (!SUPPORTED_TYPES.includes(extension)) {
      alert("Only CSV, XLS and XLSX files are supported.");
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      alert("Maximum file size is 50 MB.");
      return false;
    }

    return true;
  }

  function handleFile(file) {
    if (!file || loading) return;

    if (!validateFile(file)) return;

    setSelectedFile(file);
    onUpload(file);
  }

  function handleDrop(e) {
    e.preventDefault();

    setDragging(false);

    const file = e.dataTransfer.files[0];

    handleFile(file);
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragging(true);
  }

  function handleDragLeave() {
    setDragging(false);
  }

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  function removeSelectedFile() {
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024)
      return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  return (
    <section className="relative overflow-hidden">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="absolute right-10 bottom-0 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

      </div>

      <div className="relative max-w-7xl mx-auto px-8 py-24">

        <div className="max-w-4xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-300">

            <Sparkles size={18} />

            AI-Powered Business Intelligence

          </div>

          <h1 className="mt-8 text-6xl font-black leading-tight tracking-tight text-white">

            Transform
            <span className="text-cyan-400"> Raw Data </span>
            Into Executive Intelligence

          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-300">

            Upload a CSV or Excel dataset and let OptiMind AI automatically
            generate executive summaries, business insights, dataset health,
            interactive dashboards and AI-powered recommendations.

          </p>

        </div>

        {/* Upload */}

        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`mt-16 rounded-3xl border bg-slate-900/70 backdrop-blur-xl p-10 transition-all duration-300 ${
            dragging
              ? "border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.35)] scale-[1.01]"
              : "border-slate-800 hover:border-cyan-500/40"
          }`}
        >

          <div className="flex flex-col items-center text-center">

            <div className="rounded-full bg-cyan-500/10 p-6">

              {loading ? (
                <Loader2
                  className="animate-spin text-cyan-400"
                  size={44}
                />
              ) : (
                <UploadCloud
                  className="text-cyan-400"
                  size={44}
                />
              )}

            </div>

            <h2 className="mt-6 text-3xl font-bold text-white">

              {loading
                ? "Analyzing Dataset..."
                : "Upload Your Dataset"}

            </h2>

            <p className="mt-3 max-w-xl text-slate-400">

              Drag & drop your dataset here or browse your computer to start
              generating AI-powered business intelligence.

            </p>

            <button
              onClick={openFilePicker}
              disabled={loading}
              className="mt-8 rounded-xl bg-cyan-500 px-8 py-4 text-lg font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {loading
                ? "Analyzing..."
                : "Choose Dataset"}

            </button>

            <input
              ref={fileInputRef}
              hidden
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={(e) => handleFile(e.target.files[0])}
            />

            {selectedFile && !loading && (

              <div className="mt-8 flex w-full max-w-xl items-center justify-between rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-5 py-4">

                <div className="flex items-center gap-4">

                  <FileCheck
                    className="text-emerald-400"
                    size={24}
                  />

                  <div className="text-left">

                    <p className="font-medium text-white">

                      {selectedFile.name}

                    </p>

                    <p className="text-sm text-slate-400">

                      {formatBytes(selectedFile.size)}

                    </p>

                  </div>

                </div>

                <button
                  onClick={removeSelectedFile}
                  className="rounded-lg p-2 transition hover:bg-slate-800"
                >

                  <X
                    size={18}
                    className="text-slate-400"
                  />

                </button>

              </div>

            )}

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <Badge icon={FileSpreadsheet} text="CSV" />
              <Badge icon={FileSpreadsheet} text="Excel" />
              <Badge icon={Database} text="AI Analysis" />

            </div>

            <p className="mt-5 text-sm text-slate-500">

              Supported formats: CSV, XLS, XLSX • Maximum size: 50 MB

            </p>

          </div>

        </div>

        {/* Features */}

        <div className="mt-14 grid gap-6 md:grid-cols-3">

          <FeatureCard
            icon={Brain}
            title="Executive AI"
            description="Generate concise business summaries, strategic recommendations and executive reports."
          />

          <FeatureCard
            icon={Database}
            title="Automated Profiling"
            description="Automatically inspect quality, completeness and statistical properties."
          />

          <FeatureCard
            icon={Sparkles}
            title="Interactive Analytics"
            description="Generate professional dashboards and insightful visualizations instantly."
          />

        </div>

      </div>

    </section>
  );
}

function Badge({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-2 text-slate-300">

      <Icon
        size={18}
        className="text-cyan-400"
      />

      {text}

    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/30">

      <div className="w-fit rounded-xl bg-cyan-500/10 p-3">

        <Icon
          className="text-cyan-400"
          size={24}
        />

      </div>

      <h3 className="mt-5 text-xl font-semibold text-white">

        {title}

      </h3>

      <p className="mt-3 leading-7 text-slate-400">

        {description}

      </p>

    </div>
  );
}