import { useState } from "react";

import Navbar from "../components/layout/Navbar";
import Hero from "../components/dashboard/Hero";
import KPIGrid from "../components/dashboard/KPIGrid";
import AnalyticsWorkspace from "../components/dashboard/AnalyticsWorkspace";
import AIExecutiveBrief from "../components/dashboard/AIExecutiveBrief";
import DatasetPreview from "../components/dashboard/DatasetPreview";

import api from "../services/api";

export default function Dashboard() {
  // Entire backend response
  const [dashboardData, setDashboardData] = useState(null);

  // Upload states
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

      // Store complete response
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

  // Existing components expect analytics only
  const analytics = dashboardData?.analytics ?? null;

  return (
    <div className="min-h-screen bg-slate-950">

      <Navbar />

      <Hero
        onUpload={uploadDataset}
        loading={loading}
      />

      {/* Upload Status */}
      {uploadComplete && (
        <div className="mx-auto mt-6 max-w-7xl px-6">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4">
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

      {/* Error Message */}
      {error && (
        <div className="mx-auto mt-6 max-w-7xl px-6">
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4">
            <p className="text-sm text-red-300">
              {error}
            </p>
          </div>
        </div>
      )}

      <KPIGrid analytics={analytics} />

      <DatasetPreview analytics={analytics} />

      <AnalyticsWorkspace analytics={analytics} />

      <AIExecutiveBrief analytics={analytics} />

    </div>
  );
}