import { useRef, useState } from "react";
import { UploadCloud, FileSpreadsheet, CheckCircle2 } from "lucide-react";

export default function UploadCard({ onUpload, loading }) {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    setSelectedFile(file);

    if (onUpload) {
      await onUpload(file);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl shadow-2xl">

      {/* Header */}
      <div className="border-b border-slate-800 p-6">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-cyan-500/20 p-3">
            <UploadCloud
              className="text-cyan-400"
              size={24}
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Upload Dataset
            </h2>

            <p className="text-sm text-slate-400">
              CSV or Excel supported
            </p>
          </div>

        </div>

      </div>

      {/* Upload Area */}

      <div className="p-6">

        <div
          onClick={() => fileInputRef.current.click()}
          className="
            border-2
            border-dashed
            border-slate-700
            rounded-2xl
            p-10
            text-center
            transition
            hover:border-cyan-400
            hover:bg-slate-800/40
            cursor-pointer
          "
        >

          <FileSpreadsheet
            className="mx-auto text-cyan-400"
            size={54}
          />

          <h3 className="mt-5 text-lg font-semibold text-white">
            Drag & Drop Dataset
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            or click below to browse your files
          </p>

          {/* Hidden File Input */}

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={handleFileChange}
          />

          <button
            type="button"
            disabled={loading}
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current.click();
            }}
            className="
              mt-8
              rounded-xl
              bg-cyan-500
              px-6
              py-3
              font-semibold
              text-slate-950
              transition
              hover:bg-cyan-400
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Uploading..." : "Browse Files"}
          </button>

          {/* Selected File */}

          {selectedFile && (
            <div className="mt-6 rounded-xl bg-slate-800 p-4 text-left">

              <div className="flex items-center gap-2">

                <CheckCircle2
                  size={18}
                  className="text-emerald-400"
                />

                <span className="text-sm text-white font-medium">
                  {selectedFile.name}
                </span>

              </div>

              <p className="mt-1 text-xs text-slate-400">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}