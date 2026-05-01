import React, { useState } from 'react';
import { Search, Calendar } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';

export default function FOGlobalPosition() {
  const [searchInput, setSearchInput] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white min-h-screen">
        {/* Search Section with gray background */}
        <div className="bg-gray-100 px-8 py-8">
          <div className="flex gap-4 items-center justify-center flex-wrap max-w-[1600px] mx-auto">
            {/* Search Input - Centered and wider */}
            <div className="flex-1 min-w-96 max-w-sm">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search client code"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-12 pr-5 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm bg-white"
                />
              </div>
            </div>

            {/* From Date */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-700 font-medium text-xs">From Date</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="DD/MM/YYYY"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm w-48 bg-white"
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
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm w-48 bg-white"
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

        {/* Info Text */}
        <div className="mt-8 px-8 py-6 text-center bg-white max-w-[1600px] mx-auto">
          <p className="text-gray-700 text-sm font-light">
            What we mean when we say - <span className="font-semibold">(Z): Zone, (R): Region, (Br): Branch, (AP): Authorized Person/Sub Broker</span>
          </p>
        </div>

        {/* Arihant Product Section */}
        <div className="mt-8 bg-white px-8 py-8 max-w-[1600px] mx-auto">
          <h2 className="text-xl font-semibold text-gray-800 mb-8">Arihant Product</h2>
          
          <div className="flex gap-12 justify-start overflow-x-auto no-scrollbar">
            <a href="#" className="text-green-700 hover:text-green-800 font-medium text-sm transition-colors whitespace-nowrap">
              Official Website
            </a>
            <a href="#" className="text-green-700 hover:text-green-800 font-medium text-sm transition-colors whitespace-nowrap">
              Demat your MF Units
            </a>
            <a href="#" className="text-green-700 hover:text-green-800 font-medium text-sm transition-colors whitespace-nowrap">
              Insta Options
            </a>
            <a href="#" className="text-green-700 hover:text-green-800 font-medium text-sm transition-colors whitespace-nowrap">
              Trade Bridge
            </a>
            <a href="#" className="text-green-700 hover:text-green-800 font-medium text-sm transition-colors whitespace-nowrap">
              Value Stacks
            </a>
            <a href="#" className="text-green-700 hover:text-green-800 font-medium text-sm transition-colors whitespace-nowrap">
              Stock Stack
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}
