import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';
import ProductBox from '../components/common/ProductBox';

export default function PerformanceReport() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white p-6 min-h-screen">
        {/* Date Filter Section */}
        <div className="flex gap-6 items-end flex-wrap max-w-[1600px] mx-auto">
          {/* From Date */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-500 font-medium text-[11px] uppercase tracking-wider ml-1">From Date</label>
            <div className="relative group">
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#27ae60] focus:ring-2 focus:ring-green-50/50 text-sm w-56 bg-white shadow-sm transition-all"
              />
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors pointer-events-auto cursor-pointer" size={16} />
            </div>
          </div>

          {/* To Date */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-500 font-medium text-[11px] uppercase tracking-wider ml-1">To Date</label>
            <div className="relative group">
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#27ae60] focus:ring-2 focus:ring-green-50/50 text-sm w-56 bg-white shadow-sm transition-all"
              />
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors pointer-events-auto cursor-pointer" size={16} />
            </div>
          </div>

          {/* Apply Button */}
          <button className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
            <span>APPLY</span>
            <span className="text-[18px]">›</span>
          </button>
        </div>

        {/* Arihant Product Footer */}
        <ProductBox />
      </div>
    </Layout>
  );
}
