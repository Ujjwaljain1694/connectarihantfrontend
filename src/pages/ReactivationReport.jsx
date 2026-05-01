import React, { useState } from "react";
import { Search, Calendar } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';
import ProductBox from '../components/common/ProductBox';

export default function ReactivationReport() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [clientCode, setClientCode] = useState("");
  const [dateResult, setDateResult] = useState(null);
  const [codeResult, setCodeResult] = useState(null);

  const handleDateApply = () => {
    if (!fromDate || !toDate) {
      alert("Please select both From Date and To Date.");
      return;
    }
    setDateResult({ fromDate, toDate });
  };

  const handleCodeApply = () => {
    if (!clientCode.trim()) {
      alert("Please enter a client code.");
      return;
    }
    setCodeResult(clientCode.trim());
  };

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white p-6 min-h-screen">
        {/* Search Section */}
        <div className="bg-white px-8 py-8 rounded-lg mb-8 max-w-[1600px] mx-auto border border-gray-100 shadow-sm">
          {/* Title */}
          <h2 className="text-lg font-semibold text-gray-800 mb-8 border-b border-gray-100 pb-4">
            Reactivation Client
          </h2>

          <div className="flex flex-wrap items-end gap-6">
            {/* From Date */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-700 font-medium text-xs">From Date</label>
              <div className="relative">
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm w-48 bg-white"
                />
              </div>
            </div>

            {/* To Date */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-700 font-medium text-xs">To Date</label>
              <div className="relative">
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm w-48 bg-white"
                />
              </div>
            </div>

          {/* Apply Button (Date) */}
          <button 
            className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2"
            onClick={handleDateApply}
          >
            <span>APPLY</span>
            <span className="text-[18px]">›</span>
          </button>

            {/* Divider */}
            <div className="hidden sm:block w-px h-12 bg-gray-200 mx-2" />

            {/* Search Client Code */}
            <div className="flex flex-col gap-2 flex-1 min-w-[320px]">
              <label className="text-gray-700 font-medium text-xs ml-1">Search By Client</label>
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors" size={18} />
                <input
                  type="text"
                  placeholder="Search client code"
                  value={clientCode}
                  onChange={(e) => setClientCode(e.target.value)}
                  className="w-full pl-12 pr-5 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#27ae60] focus:ring-2 focus:ring-green-100 text-sm bg-white transition-all shadow-sm"
                />
              </div>
            </div>

          {/* Apply Button (Code) */}
          <button 
            className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2"
            onClick={handleCodeApply}
          >
            <span>APPLY</span>
            <span className="text-[18px]">›</span>
          </button>
          </div>
        </div>

        {/* Results Info */}
        {(dateResult || codeResult) && (
          <div className="mt-8 px-8 py-6 bg-white rounded-lg border border-gray-100 max-w-[1600px] mx-auto space-y-2 shadow-sm">
            {dateResult && (
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-gray-900 underline decoration-green-500">Date Range:</span>{" "}
                {dateResult.fromDate} → {dateResult.toDate}
              </p>
            )}
            {codeResult && (
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-gray-900 underline decoration-green-500">Client Code:</span>{" "}
                {codeResult}
              </p>
            )}
          </div>
        )}

        {/* Arihant Product Footer */}
        <ProductBox />
      </div>
    </Layout>
  );
}
