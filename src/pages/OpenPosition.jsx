import React, { useState } from 'react';
import { ChevronDown, Search, Download } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';

export default function OpenPosition() {
  const [selectedOption, setSelectedOption] = useState('Select Option');
  const [searchInput, setSearchInput] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownOptions = [
    'Client Name',
    'Client Code',
    'Script Name',
    'Option Type'
  ];

  const tableData = [
    {
      clientName: 'DHRUVIK BHAVESHKUMAR',
      clientCode: '26640002S',
      scriptName: 'SENSEX',
      optionType: 'PE',
      mtm: '38092.00',
      strikePrice: '76000.0',
      expDate: '30-04-2026',
      openBuy: '600.0',
      openSell: '2660.0'
    },
    {
      clientName: 'VIVEK SHAH',
      clientCode: '26640002G',
      scriptName: 'WIPRO',
      optionType: 'FF',
      mtm: '-1169040.00',
      strikePrice: '0.0',
      expDate: '26-03-2026',
      openBuy: '0.0',
      openSell: '0.0'
    },
    {
      clientName: 'VIVEK SHAH',
      clientCode: '26640002G',
      scriptName: 'SENSEX',
      optionType: 'PE',
      mtm: '12487.00',
      strikePrice: '75800.0',
      expDate: '30-04-2026',
      openBuy: '0.0',
      openSell: '2000.0'
    },
    {
      clientName: 'VIVEK SHAH',
      clientCode: '26640002G',
      scriptName: 'SENSEX',
      optionType: 'CE',
      mtm: '3089.00',
      strikePrice: '75800.0',
      expDate: '30-04-2026',
      openBuy: '0.0',
      openSell: '1000.0'
    },
    {
      clientName: 'VIVEK SHAH',
      clientCode: '26640002G',
      scriptName: 'SENSEX',
      optionType: 'CE',
      mtm: '1400.00',
      strikePrice: '80000.0',
      expDate: '30-04-2026',
      openBuy: '0.0',
      openSell: '1000.0'
    },
    {
      clientName: 'VINAY SHAH',
      clientCode: '26640004G',
      scriptName: 'SENSEX',
      optionType: 'PE',
      mtm: '6000.00',
      strikePrice: '75800.0',
      expDate: '30-04-2026',
      openBuy: '0.0',
      openSell: '1000.0'
    },
    {
      clientName: 'VINAY SHAH',
      clientCode: '26640004G',
      scriptName: 'SENSEX',
      optionType: 'CE',
      mtm: '2440.00',
      strikePrice: '75800.0',
      expDate: '30-04-2026',
      openBuy: '0.0',
      openSell: '800.0'
    },
    {
      clientName: 'VINAY SHAH',
      clientCode: '26640004G',
      scriptName: 'SENSEX',
      optionType: 'CE',
      mtm: '870.00',
      strikePrice: '80000.0',
      expDate: '30-04-2026',
      openBuy: '0.0',
      openSell: '600.0'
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
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-12 pr-5 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#27ae60] focus:ring-2 focus:ring-green-100 text-sm transition-all shadow-sm bg-white"
              />
            </div>

          {/* Apply Button */}
          <button className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
            <span>APPLY</span>
            <span className="text-[18px]">›</span>
          </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto max-w-[1600px] mx-auto">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-gray-800 font-semibold text-sm">Search results({tableData.length})</h2>
            <Download size={18} className="text-gray-600 cursor-pointer hover:text-green-600 transition-colors" />
          </div>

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
                    CLIENT CODE
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    SCRIPT NAME
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center justify-center gap-1">
                    OPTION TYPE
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center justify-center gap-1">
                    MTM
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center justify-center gap-1">
                    STRIKE PRICE
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center justify-center gap-1">
                    EXP. DATE
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center justify-center gap-1">
                    OPEN BUY
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center justify-center gap-1">
                    OPEN SELL
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, idx) => (
                <tr 
                  key={idx} 
                  className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                  }`}
                >
                  <td className="px-4 py-3.5 text-[14px] text-[#434343] font-medium">{row.clientName}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343] font-medium">{row.clientCode}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343]">{row.scriptName}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343] text-center font-bold">{row.optionType}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343] text-center">{row.mtm}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343] text-center">{row.strikePrice}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343] text-center">{row.expDate}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343] text-center">{row.openBuy}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343] text-center">{row.openSell}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
