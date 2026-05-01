import React, { useState } from 'react';
import { Search, Calendar } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';
import ProductBox from '../components/common/ProductBox';

export default function SamparkReport() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [clientCode, setClientCode] = useState("");

  const handleApply = () => {
    console.log("From:", fromDate, "To:", toDate, "Client:", clientCode);
  };

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white p-6 min-h-screen">
        {/* Title */}
        <div className="mb-8 max-w-[1600px] mx-auto">
          <h2 className="text-xl font-semibold text-gray-800 border-b border-gray-100 pb-4">
            Sampark Recording Not found Report
          </h2>
        </div>

        {/* Filter Box - Same style as Reactivation */}
        <div className="bg-white px-8 py-8 rounded-lg mb-8 max-w-[1600px] mx-auto border border-gray-100 shadow-sm">
          <div className="flex flex-wrap items-end gap-6">

            {/* From Date */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-700 font-medium">From Date</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm w-48 bg-white"
              />
            </div>

            {/* To Date */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-700 font-medium">To Date</label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm w-48 bg-white"
              />
            </div>

            {/* Search Client Code */}
            <div className="flex flex-col gap-2 flex-1 min-w-[320px]">
              <label className="text-xs text-gray-700 font-medium ml-1">Search By Client Code</label>
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors" size={18} />
                <input
                  type="text"
                  placeholder="Search by Client Code"
                  value={clientCode}
                  onChange={(e) => setClientCode(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleApply()}
                  className="w-full pl-12 pr-5 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#27ae60] focus:ring-2 focus:ring-green-100 text-sm bg-white transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Apply Button */}
            <button 
              className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2"
              onClick={handleApply}
            >
              <span>APPLY</span>
              <span className="text-[18px]">›</span>
            </button>

        </div>
      </div>

        {/* Arihant Product Footer */}
        <ProductBox />
      </div>
    </Layout>
  );
}
