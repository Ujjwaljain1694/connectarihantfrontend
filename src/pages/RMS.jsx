import React from 'react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';

const columns = [
  "CLIENT NAME",
  "CLIENT CODE",
  "BRANCH CODE",
  "RM NAME",
  "LEDGER BALANCE",
  "COLLATERAL",
  "ONLINE FUND",
  "TOTAL LEDGER BAL COLLATERAL",
  "CASH PEAK MARGIN",
  "CASH MARGIN",
  "FNO PEAK MARGIN",
  "FNO MARGIN",
  "SX PEAK MARGIN",
  "SX MARGIN",
  "MCX PEAK MARGIN",
  "MCX MARGIN",
  "CASH M2M",
];

const RMS = () => {
  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white w-full px-4 py-4 min-h-screen">
        <div className="max-w-[1600px] mx-auto">

          {/* Search results row */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-700 font-medium">Search results()</span>
            <button className="text-green-600 hover:text-green-800" title="Download">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-7 2h14v2H5v-2z" />
              </svg>
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-lg border border-gray-100 shadow-sm" style={{ fontFamily: 'futura, sans-serif' }}>
            <table className="w-full text-left">
              <thead>
                <tr style={{ backgroundColor: '#27ae60' }} className="text-white">
                  {columns.map((col) => (
                    <th
                      key={col}
                      className="px-4 py-3 text-[13px] font-bold tracking-wider whitespace-nowrap"
                    >
                      <div className="flex items-center gap-1">
                        {col}
                        <div className="flex flex-col text-[8px] opacity-60">
                          <span>▲</span>
                          <span className="-mt-1">▼</span>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 bg-white hover:bg-gray-50 transition-colors">
                  <td
                    colSpan={columns.length}
                    className="text-center py-12 text-[14px] text-gray-500 font-medium"
                  >
                    No data to display
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr className="bg-gray-50/50">
                  <td className="px-4 py-3 text-[12px] text-gray-400 font-medium uppercase tracking-wider">Total records: 0</td>
                  {columns.slice(1).map((col, i) => (
                    <td key={i} className="px-4 py-3" />
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default RMS;
