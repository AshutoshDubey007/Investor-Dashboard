"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDeals } from "@/store/dealsSlice";
import { RootState, AppDispatch } from "@/store/store";

// ✅ Import charts
import ROIChart from "@/components/Charts/ROIChart";
import IndustryChart from "@/components/Charts/IndustryChart";
import RiskChart from "@/components/Charts/RiskChart";

export default function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading } = useSelector(
    (state: RootState) => state.deals
  );

  useEffect(() => {
    dispatch(fetchDeals());
  }, [dispatch]);

  // ✅ Calculations
  const totalInvestment = data.reduce(
    (sum: number, d: any) => sum + d.investmentRequired,
    0
  );

  const avgROI =
    data.length > 0
      ? (
          data.reduce((sum: number, d: any) => sum + d.roi, 0) /
          data.length
        ).toFixed(2)
      : 0;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Dashboard
      </h1>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <>
          {/* ✅ SUMMARY CARDS */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Total Investment */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
              <h2 className="text-gray-500 text-sm">
                Total Investment
              </h2>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                ₹{totalInvestment}
              </p>
            </div>

            {/* Active Deals */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
              <h2 className="text-gray-500 text-sm">
                Active Deals
              </h2>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {data.length}
              </p>
            </div>

            {/* Avg ROI */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
              <h2 className="text-gray-500 text-sm">
                Average ROI
              </h2>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {avgROI}%
              </p>
            </div>
          </div>

          {/* ✅ CHARTS SECTION */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {/* ROI Chart */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="mb-4 font-semibold">
                ROI Trend
              </h2>
              <ROIChart data={data} />
            </div>

            {/* Industry Chart */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="mb-4 font-semibold">
                Industry Distribution
              </h2>
              <IndustryChart data={data} />
            </div>
          </div>

          {/* Risk Chart */}
          <div className="bg-white p-6 rounded-2xl shadow mt-6">
            <h2 className="mb-4 font-semibold">
              Risk Distribution
            </h2>
            <RiskChart data={data} />
          </div>
        </>
      )}
    </div>
  );
}