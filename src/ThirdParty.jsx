import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import Layout from './components/layout/Layout';
import ThirdPartyHeader from './components/layout/ThirdPartyHeader';

export default function ThirdParty() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  return (
    <Layout>
      <ThirdPartyHeader />
      <div className="max-w-[1600px] mx-auto px-10 py-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[600px]">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Third Party Reports</h1>
            <p className="text-gray-500 text-sm">Select a category from the tabs above to view specific third-party reports.</p>
          </div>

          {/* Filter Bar */}
          <div className="bg-gray-50 p-6 rounded-2xl flex flex-wrap gap-6 items-end mb-8 border border-gray-100">
             <div className="flex-1 min-w-[200px]">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">From Date</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="DD/MM/YYYY"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500"
                  />
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" size={18} />
                </div>
             </div>

             <div className="flex-1 min-w-[200px]">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">To Date</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="DD/MM/YYYY"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500"
                  />
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" size={18} />
                </div>
             </div>

             <button className="bg-green-600 hover:bg-green-700 text-white px-10 h-[46px] rounded-full font-bold text-sm transition-all shadow-md active:scale-95">
                APPLY
             </button>
          </div>

          <div className="mt-20 text-center py-20 border-2 border-dashed border-gray-100 rounded-3xl">
             <i className="fa fa-folder-open text-gray-200 text-6xl mb-4"></i>
             <p className="text-gray-400 font-medium">Please select a category and date range to view data.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}