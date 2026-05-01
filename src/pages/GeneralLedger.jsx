import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';

const clientCodes = [
  "A12345",
  "B67890",
  "C11111",
  "D22222",
  "E33333",
];

export default function GeneralLedger() {
  const [selectedClient, setSelectedClient] = useState("");

  const handleSearch = () => {
    console.log("Selected Client:", selectedClient);
  };

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white w-full px-6 py-8 min-h-screen">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex items-center gap-4 flex-wrap">

            {/* Select Clientcode Dropdown */}
            <select
              value={selectedClient}
              onChange={(e) => setSelectedClient(e.target.value)}
              className="border border-gray-200 rounded-full px-6 py-3 text-sm text-gray-700 bg-white focus:outline-none focus:border-[#27ae60] focus:ring-2 focus:ring-green-50/50 w-64 appearance-none shadow-sm transition-all"
            >
              <option value="" disabled>Select Clientcode</option>
              {clientCodes.map((code) => (
                <option key={code} value={code}>{code}</option>
              ))}
            </select>

            {/* Search Button */}
            <button onClick={handleSearch} className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-10 rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
              <span>SEARCH</span>
              <span className="text-[18px]">›</span>
            </button>

          </div>
        </div>
      </div>
    </Layout>
  );
}
