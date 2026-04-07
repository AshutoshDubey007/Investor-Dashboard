"use client";

import { useEffect, useState } from "react";
import { getDeals } from "@/services/dealServices";
import Link from "next/link";

export default function Home() {
  const [deals, setDeals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDeals().then((data: any) => {
      setDeals(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* ✅ HEADER WITH NAVIGATION */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Investor Dashboard
        </h1>

        <Link
          href="/dashboard"
          className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-5 py-2 rounded-xl shadow hover:scale-105 transition"
        >
          Open Dashboard →
        </Link>
      </div>

      {/* ✅ LOADING STATE */}
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <p className="text-gray-500 animate-pulse">
            Loading deals...
          </p>
        </div>
      ) : (
        /* ✅ DEALS GRID */
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white p-5 rounded-xl shadow-sm hover:shadow-lg transition duration-300"
            >
              <h2 className="text-xl font-semibold text-gray-900">
                {deal.company}
              </h2>

              <p className="text-sm text-gray-600 mb-2">
                {deal.industry}
              </p>

              <div className="flex justify-between text-sm text-gray-700">
                <span>ROI: {deal.roi}%</span>

                <span
                  className={`font-medium ${
                    deal.risk === "High"
                      ? "text-red-500"
                      : deal.risk === "Medium"
                      ? "text-yellow-500"
                      : "text-green-500"
                  }`}
                >
                  {deal.risk}
                </span>
              </div>

              <p className="text-sm mt-2 text-gray-800">
                ₹{deal.investmentRequired}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}