import React, { useState } from 'react';
import { Calendar, Download } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';

export default function MobileLogin() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const tableData = [
    {
      clientName: 'SURAJ SUNIL RAJOLE',
      clientCode: 'AP2190001',
      status: 'Active',
      tradeStatus: 'NO',
      lastTradedDate: '19-12-2025',
      lastLoginDate: '24-04-2026'
    },
    {
      clientName: 'ANAND SUNIL RAJOLE',
      clientCode: '26640A0G5',
      status: 'Active',
      tradeStatus: 'YES',
      lastTradedDate: '24-04-2026',
      lastLoginDate: '24-04-2026'
    },
    {
      clientName: 'VINAY SHAH',
      clientCode: '26640G044',
      status: 'Active',
      tradeStatus: 'YES',
      lastTradedDate: '24-04-2026',
      lastLoginDate: '24-04-2026'
    },
    {
      clientName: 'VIVEK SHAH',
      clientCode: '26640G026',
      status: 'Active',
      tradeStatus: 'YES',
      lastTradedDate: '24-04-2026',
      lastLoginDate: '24-04-2026'
    },
    {
      clientName: 'DHRUVIK BHAVESHKUMAR SHAH',
      clientCode: '26640G023',
      status: 'Active',
      tradeStatus: 'YES',
      lastTradedDate: '24-04-2026',
      lastLoginDate: '24-04-2026'
    },
    {
      clientName: 'SHACHI AMITKUMAR KHAMAR',
      clientCode: '26380G003',
      status: 'Active',
      tradeStatus: 'NO',
      lastTradedDate: '',
      lastLoginDate: '22-04-2026'
    }
  ];

  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white p-6 min-h-screen">
        {/* Date Filter Section */}
        <div className="flex gap-6 items-end flex-wrap mb-8 max-w-[1600px] mx-auto">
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

        {/* Info Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8 max-w-[1600px] mx-auto">
          {/* Card 1 */}
          <div className="border border-gray-300 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
            <h3 className="text-gray-700 font-medium text-sm mb-2">Total Active Client</h3>
            <p className="text-2xl font-bold text-gray-800">10</p>
          </div>

          {/* Card 2 */}
          <div className="border border-gray-300 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
            <h3 className="text-gray-700 font-medium text-sm mb-2">Total Login Clients</h3>
            <p className="text-2xl font-bold text-gray-800">7</p>
          </div>

          {/* Card 3 */}
          <div className="border border-gray-300 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
            <h3 className="text-gray-700 font-medium text-sm mb-2">Total Traded Clients</h3>
            <p className="text-2xl font-bold text-gray-800">5</p>
          </div>

          {/* Card 4 */}
          <div className="border border-gray-300 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
            <h3 className="text-gray-700 font-medium text-sm mb-2">Total NonTraded Clients</h3>
            <p className="text-2xl font-bold text-gray-800">2</p>
          </div>
        </div>

        {/* Results Section */}
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-gray-800 font-semibold text-sm">Search results({tableData.length})</h2>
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
                    CLIENT CODE
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    Status
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    Trade Status
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    Last Traded Date
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    Last Login Date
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
                  <td className="px-4 py-3.5 text-[14px] text-[#434343]">{row.status}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343]">{row.tradeStatus}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343]">{row.lastTradedDate}</td>
                  <td className="px-4 py-3.5 text-[14px] text-[#434343]">{row.lastLoginDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
