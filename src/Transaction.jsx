import React, { useState } from 'react';
import { ChevronDown, Search, Download } from 'lucide-react';
import Layout from './components/layout/Layout';
import ReportHeader from './components/layout/ReportHeader';

export default function Transaction() {
  const [selectedOption, setSelectedOption] = useState('Select Option');
  const [searchInput, setSearchInput] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-04-29');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownOptions = [
    'Client Name',
    'Client Code',
    'Script Code',
    'ISIN',
    'Script Name'
  ];

  const tableData = [
    {
      clientName: 'SURAJ SUNIL RAJOLE',
      clientCode: 'AP2190001',
      scriptCode: '839217',
      scriptName: 'SREETHA',
      isin: 'INE664K01049',
      pledgePOA: 0,
      freePOA: 282,
      mtfQty: '',
      netQty: 282,
      stockValue: 73.08,
      closeRate: 0.29
    },
    {
      clientName: 'SURAJ SUNIL RAJOLE',
      clientCode: 'AP2190001',
      scriptCode: '840614',
      scriptName: 'GOENG',
      isin: 'INE694X01030',
      pledgePOA: 0,
      freePOA: 16,
      mtfQty: '',
      netQty: 16,
      stockValue: 9.84,
      closeRate: 0.93
    },
    {
      clientName: 'SURAJ SUNIL RAJOLE',
      clientCode: 'AP2190001',
      scriptCode: 'INB517H01021',
      scriptName: 'BURNPUR CEMENT LTD EG LI',
      isin: 'INB517H01021',
      pledgePOA: 0,
      freePOA: 1,
      mtfQty: '',
      netQty: 1,
      stockValue: 0,
      closeRate: 0
    },
    {
      clientName: 'RINAZ MUSHTAQUE SHAIKH',
      clientCode: '29390016',
      scriptCode: 'SIL0006',
      scriptName: 'SILVERBEES',
      isin: 'INF204KC1402',
      pledgePOA: 0,
      freePOA: 47,
      mtfQty: '',
      netQty: 47,
      stockValue: 10837.4,
      closeRate: 224.2
    },
    {
      clientName: 'RINAZ MUSHTAQUE SHAIKH',
      clientCode: '29390016',
      scriptCode: '831642',
      scriptName: 'MARICO',
      isin: 'INE196A01026',
      pledgePOA: 0,
      freePOA: 2,
      mtfQty: '',
      netQty: 2,
      stockValue: 1688.6,
      closeRate: 779.3
    },
    {
      clientName: 'RINAZ MUSHTAQUE SHAIKH',
      clientCode: '29390016',
      scriptCode: '813399',
      scriptName: 'HINDCOPPER',
      isin: 'INE531E01026',
      pledgePOA: 0,
      freePOA: 9,
      mtfQty: '',
      netQty: 9,
      stockValue: 2776.23,
      closeRate: 583.23
    }
  ];

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white p-6 min-h-screen">
        {/* Search Section */}
        <div className="space-y-6 mb-8 max-w-[1600px] mx-auto">
          <div className="text-sm font-semibold text-gray-700 tracking-wider">Search For</div>
          
          <div className="flex gap-4 items-end">
            {/* Dropdown */}
            <div className="relative w-64">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full bg-gray-700 text-white px-5 py-3 rounded-lg flex items-center justify-between hover:bg-gray-800 transition-colors text-sm font-medium"
              >
                <span>{selectedOption}</span>
                <ChevronDown size={18} />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-lg mt-2 shadow-lg z-[50]">
                  {dropdownOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedOption(option);
                        setIsDropdownOpen(false);
                      }}
                      className="w-full text-left px-5 py-3 hover:bg-green-50 text-gray-700 text-sm font-medium transition-colors"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-12 pr-5 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm"
              />
            </div>

            {/* Apply Button */}
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold text-sm flex items-center gap-2 transition-colors shadow-md hover:shadow-lg">
              <span>APPLY</span>
              <span className="text-lg">›</span>
            </button>

            {/* Date Input */}
            <div className="flex items-center gap-3">
              <label className="text-gray-700 font-medium text-sm whitespace-nowrap">As On (Date)</label>
              <div className="relative">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto max-w-[1600px] mx-auto">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-gray-800 font-semibold text-sm">Search results({tableData.length})</h2>
            <Download size={18} className="text-gray-600 cursor-pointer hover:text-green-600 transition-colors" />
          </div>

          <table className="w-full">
            <thead>
              <tr className="bg-green-600 text-white">
                <th className="px-6 py-4 text-left text-xs font-bold tracking-wider">CLIENT NAME</th>
                <th className="px-6 py-4 text-left text-xs font-bold tracking-wider">CLIENT CODE</th>
                <th className="px-6 py-4 text-left text-xs font-bold tracking-wider">SCRIPT CODE</th>
                <th className="px-6 py-4 text-left text-xs font-bold tracking-wider">SCRIPT NAME</th>
                <th className="px-6 py-4 text-left text-xs font-bold tracking-wider">ISIN</th>
                <th className="px-6 py-4 text-center text-xs font-bold tracking-wider">PLEDGE POA</th>
                <th className="px-6 py-4 text-center text-xs font-bold tracking-wider">FREE POA</th>
                <th className="px-6 py-4 text-center text-xs font-bold tracking-wider">MTF QTY</th>
                <th className="px-6 py-4 text-center text-xs font-bold tracking-wider">NET QTY</th>
                <th className="px-6 py-4 text-center text-xs font-bold tracking-wider">STOCK VALUE</th>
                <th className="px-6 py-4 text-center text-xs font-bold tracking-wider">CLOSE RATE</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, idx) => (
                <tr 
                  key={idx} 
                  className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                >
                  <td className="px-6 py-4 text-sm text-gray-800 font-medium">{row.clientName}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 font-medium">{row.clientCode}</td>
                  <td className="px-6 py-4 text-sm text-gray-800">{row.scriptCode}</td>
                  <td className="px-6 py-4 text-sm text-gray-800">{row.scriptName}</td>
                  <td className="px-6 py-4 text-sm text-gray-800">{row.isin}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 text-center">{row.pledgePOA}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 text-center font-medium">{row.freePOA}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 text-center">{row.mtfQty}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 text-center font-medium">{row.netQty}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 text-center">{row.stockValue}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 text-center">{row.closeRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
