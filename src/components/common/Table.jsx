import React from 'react';

const Table = ({ headers, rows }) => {
  const formatCell = (content, header) => {
    if (content === null || content === undefined) return "";
    const h = header.toLowerCase();
    const s = content.toString();

    if (h.includes('name') || h === 'client') return s.toUpperCase();
    if (h.includes('status')) {
      if (h.includes('trade')) return s.toUpperCase();
      return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    }
    return s;
  };

  return (
    <div className="bg-white border border-gray-100 overflow-hidden shadow-sm rounded-lg" style={{ fontFamily: 'futura, sans-serif' }}>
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
              <tr key={rowIndex} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-4 py-3.5 text-[14px] text-[#434343] font-medium">
                    {formatCell(cell, headers[cellIndex])}
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr className="bg-white">
                <td colSpan={headers.length} className="px-5 py-12 text-center text-gray-400 text-[14px] font-medium">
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

export default Table;
