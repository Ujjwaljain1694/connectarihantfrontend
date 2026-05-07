import React, { useState } from 'react';
import { Search } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';
import ProductBox from '../components/common/ProductBox';
import { getValidTradingDate } from '../utils/tradingDate';

export default function MTFSetoff() {
  const [clientCode, setClientCode] = useState("");
  const [tradingDate, setTradingDate] = useState("");
  const [showData, setShowData] = useState(false);

  const handleApply = () => {
    const validDate = getValidTradingDate();
    setTradingDate(validDate);
    setShowData(true);
    console.log("Applying MTF Setoff filter for client:", clientCode, "date:", validDate);
  };

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white flex flex-col">
        {/* Main Content Section */}
        <div className="px-8 pt-2 pb-0">
          {/* Title row */}
          <div className="mb-6 max-w-[1600px] mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800">MTF Setoff</h1>
          </div>

          {/* Filter Section */}
          <div className="flex gap-6 items-end flex-wrap mb-6 max-w-[1600px] mx-auto">
            {/* Search Client Code */}
            <div className="flex flex-col gap-2 flex-1 max-w-[400px]">
              <label className="text-gray-500 font-medium text-[11px] uppercase tracking-wider ml-1">
                Search By Client
              </label>
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors" size={18} />
                <input
                  type="text"
                  placeholder="Search client code"
                  value={clientCode}
                  onChange={(e) => setClientCode(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleApply()}
                  className="w-full h-[48px] border border-gray-200 rounded-full pl-12 pr-6 text-[14px] bg-white outline-none focus:border-[#27ae60] focus:ring-2 focus:ring-green-50/50 transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Apply Button */}
            <button 
              className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2 group"
              onClick={handleApply}
            >
              <span>APPLY</span>
              <span className="text-[20px] group-hover:translate-x-1 transition-transform">›</span>
            </button>
          </div>

          {/* Table Placeholder */}
          <div className="mt-4 mx-4 border-2 border-dashed border-gray-100 rounded-2xl py-12 text-center max-w-[1600px] mx-auto">
            {showData ? (
              <div className="space-y-2">
                <p className="text-gray-700 font-semibold">Showing data for: {tradingDate}</p>
                <p className="text-gray-500">MTF Setoff data is filtered by market hours and next Monday rules.</p>
              </div>
            ) : (
              <p className="text-gray-400 font-medium">Use the filters above to view the MTF Setoff data</p>
            )}
          </div>

        </div>

        {/* Legend Section */}
        <div className="flex items-center justify-center gap-4 mt-4 mb-0 max-w-[1600px] mx-auto px-6">
          <div className="h-px bg-gray-200 flex-1"></div>
          <p className="text-gray-500 text-sm font-medium whitespace-nowrap">
            What we mean when we say -{' '}
            <span className="font-semibold text-gray-800">
              (Z): Zone, (R): Region, (Br): Branch, (AP): Authorized Person/Sub Broker
            </span>
          </p>
          <div className="h-px bg-gray-200 flex-1"></div>
        </div>

        {/* Arihant Product Section - Sticky Bottom */}
        <div className="border-t border-gray-200">
          <ProductBox />
        </div>
      </div>
    </Layout>
  );
}
