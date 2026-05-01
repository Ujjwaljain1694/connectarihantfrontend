import React, { useState } from 'react';
import { Search, Download } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';
import ProductBox from '../components/common/ProductBox';

export default function ClientMIS() {
  const [searchInput, setSearchInput] = useState('');

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white p-6 min-h-screen">
        {/* Search Section */}
        <div className="bg-[#f8f9fa] border border-gray-100 px-8 py-6 rounded-2xl mb-8 max-w-[1600px] mx-auto shadow-sm">
          <div className="flex gap-4 items-end flex-wrap">
            <div className="flex flex-col gap-2 flex-1 min-w-[320px]">
              <label className="text-gray-700 font-medium text-xs ml-1">Search By Client</label>
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors" size={18} />
                <input
                  type="text"
                  placeholder="Search client code"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-12 pr-5 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#27ae60] focus:ring-2 focus:ring-green-100 text-sm bg-white transition-all shadow-sm"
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

        {/* Results Section */}
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-gray-800 font-semibold text-sm">Search results()</h2>
            <Download size={18} className="text-gray-600 cursor-pointer hover:text-green-600 transition-colors" />
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full" style={{ fontFamily: 'futura, sans-serif' }}>
              <thead>
                <tr style={{ backgroundColor: '#27ae60' }} className="text-white">
                  <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      CLIENT NAME
                      <div className="flex flex-col text-[8px] opacity-60">
                        <span>▲</span>
                        <span className="-mt-1">▼</span>
                      </div>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      PAN
                      <div className="flex flex-col text-[8px] opacity-60">
                        <span>▲</span>
                        <span className="-mt-1">▼</span>
                      </div>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      MOBILE
                      <div className="flex flex-col text-[8px] opacity-60">
                        <span>▲</span>
                        <span className="-mt-1">▼</span>
                      </div>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      EMAIL
                      <div className="flex flex-col text-[8px] opacity-60">
                        <span>▲</span>
                        <span className="-mt-1">▼</span>
                      </div>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      DEFAULT BANK & AC NO.
                      <div className="flex flex-col text-[8px] opacity-60">
                        <span>▲</span>
                        <span className="-mt-1">▼</span>
                      </div>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      CITY & STATE
                      <div className="flex flex-col text-[8px] opacity-60">
                        <span>▲</span>
                        <span className="-mt-1">▼</span>
                      </div>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-center text-[13px] font-bold tracking-wider whitespace-nowrap">
                    <div className="flex items-center justify-center gap-1">
                      MTF
                      <div className="flex flex-col text-[8px] opacity-60">
                        <span>▲</span>
                        <span className="-mt-1">▼</span>
                      </div>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      AC. OPENING DATE
                      <div className="flex flex-col text-[8px] opacity-60">
                        <span>▲</span>
                        <span className="-mt-1">▼</span>
                      </div>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      DP CODE
                      <div className="flex flex-col text-[8px] opacity-60">
                        <span>▲</span>
                        <span className="-mt-1">▼</span>
                      </div>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 bg-white hover:bg-gray-50 transition-colors">
                  <td colSpan="9" className="px-6 py-12 text-center text-gray-500 text-[14px] font-medium">
                    No data to display
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="mt-6 text-gray-700 text-sm font-medium">
            total
          </div>
        </div>

        {/* Arihant Product Footer */}
        <ProductBox />
      </div>
    </Layout>
  );
}
