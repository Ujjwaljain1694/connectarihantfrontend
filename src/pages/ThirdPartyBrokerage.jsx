import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';

export default function ThirdPartyBrokerage() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white p-6 min-h-screen">
        {/* Search Section */}
        <div className="bg-gray-100 px-8 py-6 rounded-lg max-w-[1600px] mx-auto">
          <div className="flex gap-6 items-end flex-wrap">
            {/* From Date */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-700 font-medium text-xs">From Date</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="DD/MM/YYYY"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm w-56 bg-white"
                />
                <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-auto cursor-pointer" size={18} />
              </div>
            </div>

            {/* To Date */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-700 font-medium text-xs">To Date</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="DD/MM/YYYY"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm w-56 bg-white"
                />
                <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-auto cursor-pointer" size={18} />
              </div>
            </div>

          {/* Apply Button */}
          <button className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
            <span>APPLY</span>
            <span className="text-[18px]">›</span>
          </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
