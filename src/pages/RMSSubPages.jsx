import React from 'react';
import Layout from '../components/layout/Layout';
import ReportHeader from '../components/layout/ReportHeader';

const cashColumns = [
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
];

export function RMSClientCash() {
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
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full text-xs">
              <thead>
                <tr className="bg-green-600">
                  {cashColumns.map((col) => (
                    <th
                      key={col}
                      className="px-3 py-3 text-left text-white font-semibold whitespace-nowrap border-r border-green-500 last:border-r-0"
                    >
                      {col} ⇅
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    colSpan={cashColumns.length}
                    className="text-center py-6 text-sm text-gray-400"
                  >
                    No data to display
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr className="border-t border-gray-200">
                  <td className="px-3 py-2 text-xs text-gray-500">total</td>
                  {cashColumns.slice(1).map((col) => (
                    <td key={col} className="px-3 py-2" />
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>

        </div>
      </div>
    </Layout>
  );
}

function RMSSubPage({ title }) {
  return (
    <Layout>
      <ReportHeader />
      <div className="bg-white p-6 min-h-screen">
        <div className="max-w-[1600px] mx-auto">
          <div className="py-24 text-center border-2 border-dashed border-gray-100 rounded-2xl mt-8">
            <p className="text-gray-400 font-medium text-lg mb-2">{title}</p>
            <p className="text-gray-400 text-sm">Data will appear here after applying filters</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export function RMSClientFNO() {
  return <RMSSubPage title="Client Position FNO" />;
}

export function RMSOverallCash() {
  return <RMSSubPage title="Over All Cash Report" />;
}

export function RMSOverallFNO() {
  return <RMSSubPage title="Over All FNO Report" />;
}

export function RMSRealTime() {
  return <RMSSubPage title="Real Time Margin" />;
}
