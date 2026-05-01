import React from 'react';

const DataTable = ({ headers, rows, showMaskIcon = false, resultsCount }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100/50 shadow-sm overflow-hidden" style={{ fontFamily: 'futura, sans-serif' }}>
      <div className="flex justify-between items-center py-4 px-1">
        {resultsCount !== undefined && (
          <div className="text-gray-900 font-bold text-[15px]">Search results({resultsCount})</div>
        )}
        <div className="ml-auto w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-[#27ae60] hover:bg-[#27ae60] hover:text-white transition-all cursor-pointer shadow-sm">
          <DownloadIcon />
        </div>
      </div>
 
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead style={{ backgroundColor: '#27ae60' }} className="text-white">
            <tr>
              {headers.map((h, i) => (
                <th key={i} className="px-4 py-3 text-[13px] font-bold tracking-wider whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    {h}
                    <div className="flex flex-col text-[8px] opacity-60">
                      <span>▲</span>
                      <span className="-mt-1">▼</span>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-4 py-3.5 text-[14px] text-[#434343] font-medium">
                    <div className="flex items-center gap-2">
                      {cell}
                      {showMaskIcon && cell?.toString().includes('xxx') && (
                        <i className="fas fa-eye-slash text-[10px] text-gray-300 cursor-pointer hover:text-[#27ae60]"></i>
                      )}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr className="bg-white">
                <td colSpan={headers.length} className="px-5 py-12 text-center text-gray-400 font-medium text-[14px]">
                  No data to display
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
 
      <div className="px-6 py-4 bg-gray-50/10 text-gray-400 font-medium border-t border-gray-100 text-[12px]">
        {rows.length} total records
      </div>
    </div>
  );
};

const DownloadIcon = () => <i className="fas fa-download text-[14px]"></i>;


export default DataTable;
