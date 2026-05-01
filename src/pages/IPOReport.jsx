import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';
import ProductBox from '../components/common/ProductBox';

export default function IPOReport() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white flex flex-col">
        {/* Main Content Section */}
        <div className="px-8 pt-2 pb-0">
          {/* Title */}
          <div className="mb-6 max-w-[1600px] mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800">IPO Report</h1>
          </div>

          {/* Date Filter Section */}
          <div className="flex gap-6 items-end flex-wrap mb-6 max-w-[1600px] mx-auto">
            {/* From Date */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-500 font-medium text-[11px] uppercase tracking-wider ml-1">
                From Date
              </label>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="DD/MM/YYYY"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#27ae60] focus:ring-2 focus:ring-green-50/50 text-sm w-56 bg-white shadow-sm transition-all"
                />
                <Calendar 
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors pointer-events-auto cursor-pointer" 
                  size={16} 
                />
              </div>
            </div>

            {/* To Date */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-500 font-medium text-[11px] uppercase tracking-wider ml-1">
                To Date
              </label>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="DD/MM/YYYY"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#27ae60] focus:ring-2 focus:ring-green-50/50 text-sm w-56 bg-white shadow-sm transition-all"
                />
                <Calendar 
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors pointer-events-auto cursor-pointer" 
                  size={16} 
                />
              </div>
            </div>

            {/* Apply Button */}
            <button className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
              <span>APPLY</span>
              <span className="text-[18px]">›</span>
            </button>
          </div>

        </div>

        {/* Legend/Info Section */}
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
