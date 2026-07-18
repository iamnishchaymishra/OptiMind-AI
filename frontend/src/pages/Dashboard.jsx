import { useState } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/dashboard/Hero";
import KPIGrid from "../components/dashboard/KPIGrid";
import AnalyticsWorkspace from "../components/dashboard/AnalyticsWorkspace";
import AIExecutiveBrief from "../components/dashboard/AIExecutiveBrief";
import DatasetPreview from "../components/dashboard/DatasetPreview";

import api from "../services/api";

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);

  const [loading, setLoading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpload, setLastUpload] = useState(null);

  async function uploadDataset(file) {
    try {
      setLoading(true);
      setError(null);
      setUploadComplete(false);

      const formData = new FormData();
      formData.append("file", file);

      const response = await api.post("/upload/", formData);

      console.log("Backend Response");
      console.log(response.data);

      setDashboardData(response.data);

      setUploadComplete(true);
      setLastUpload(new Date());
    } catch (err) {
      console.error(err);

      setError("Failed to upload dataset. Please try again.");
      setDashboardData(null);
    } finally {
      setLoading(false);
    }
  }

  const analytics = dashboardData?.analytics ?? null;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">

      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO ================= */}
      <Hero
        onUpload={uploadDataset}
        loading={loading}
      />

      {/* ================= STATUS ================= */}
      {uploadComplete && (
        <div className="mx-auto mt-6 w-full max-w-7xl px-6">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 shadow-lg">

            <div className="flex items-center justify-between">

              <div>
                <h3 className="text-sm font-semibold text-emerald-400">
                  ✅ Dataset uploaded successfully
                </h3>

                <p className="mt-1 text-sm text-slate-300">
                  {dashboardData?.filename}
                </p>
              </div>

              {lastUpload && (
                <div className="text-right text-xs text-slate-400">
                  <div>Uploaded</div>
                  <div>{lastUpload.toLocaleString()}</div>
                </div>
              )}

            </div>

          </div>
        </div>
      )}

      {/* ================= ERROR ================= */}
      {error && (
        <div className="mx-auto mt-6 w-full max-w-7xl px-6">

          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 shadow-lg">

            <p className="text-sm text-red-300">
              {error}
            </p>

          </div>

        </div>
      )}

      {/* ================= DASHBOARD ================= */}
      <main className="flex-1">

        <KPIGrid analytics={analytics} />

        <DatasetPreview analytics={analytics} />

        <AnalyticsWorkspace analytics={analytics} />

        <AIExecutiveBrief analytics={analytics} />

      </main>

      {/* ================= FOOTER ================= */}
      <Footer />

    </div>
  );
}