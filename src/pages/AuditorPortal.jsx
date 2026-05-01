import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';

export default function AuditorPortal() {
  const [selectedYear, setSelectedYear] = useState('2024-2025');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const financialYears = [
    '2024-2025',
    '2023-2024',
    '2022-2023',
    '2021-2022',
    '2020-2021'
  ];

  return (
    <Layout>
      <ReportHeader />
      {/* CONTENT WRAPPER */}
      <div className="bg-[#f8f9fa] p-8 mt-16 rounded-3xl shadow-sm border border-gray-100 max-w-[1600px] mx-auto">
        {/* Financial Year Section */}
        <div className="space-y-6 max-w-[1600px] mx-auto">
          <div className="flex flex-col gap-2">
            <label className="text-gray-700 font-medium text-sm">Financial Year</label>
            
            <div className="flex gap-4 items-end flex-wrap">
              {/* Dropdown */}
              <div className="relative w-80">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full bg-white text-gray-700 px-6 py-3 rounded-full flex items-center justify-between border border-gray-200 hover:border-[#27ae60] transition-all text-sm font-medium h-[52px] shadow-sm"
                >
                  <span>{selectedYear}</span>
                  <ChevronDown size={18} className="text-gray-400 group-hover:text-[#27ae60]" />
                </button>
                
                {isDropdownOpen && (
                  <div className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-lg mt-2 shadow-lg z-10">
                    {financialYears.map((year) => (
                      <button
                        key={year}
                        onClick={() => {
                          setSelectedYear(year);
                          setIsDropdownOpen(false);
                        }}
                        className="w-full text-left px-5 py-3 hover:bg-green-50 text-gray-700 text-sm font-medium transition-colors border-b border-gray-100 last:border-b-0"
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[52px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
                <span>SUBMIT</span>
                <span className="text-[18px]">›</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
