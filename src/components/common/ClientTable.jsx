import React, { useState } from 'react';

const ClientTable = ({ data = [] }) => {
  const [visibleRows, setVisibleRows] = useState({});

  const toggleVisibility = (index) => {
    setVisibleRows(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const maskValue = (value, isVisible, type) => {
    if (isVisible) return value;
    if (!value) return "";
    
    const s = value.toString();
    if (type === 'pan') return s.slice(0, 5).replace(/./g, 'X') + s.slice(-4);
    if (type === 'mobile') return s.slice(0, 6).replace(/./g, 'X') + s.slice(-4);
    if (type === 'email') {
        const [user, domain] = s.split('@');
        return user.slice(0, 1) + "XXXX@" + domain;
    }
    return s;
  };

  const headers = [
    "CLIENT NAME", "PAN", "MOBILE", "EMAIL", "DEFAULT BANK & AC NO.", 
    "CITY & STATE", "MTF AC. OPENING DATE", "DP CODE"
  ];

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
            {data.map((row, i) => (
              <tr key={i} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                {/* Client Name & Code */}
                <td className="px-4 py-3.5 text-[14px] text-[#434343] font-medium">
                  <div className="font-bold text-gray-800 uppercase">{row.name}</div>
                  <div className="text-[11px] text-gray-400 font-normal">{row.code}</div>
                </td>
                
                {/* PAN */}
                <td className="px-4 py-3.5 text-[14px] text-[#434343]">
                  <div className="flex items-center justify-between gap-2">
                    {maskValue(row.pan, visibleRows[i], 'pan')}
                    <i 
                      className={`fas ${visibleRows[i] ? 'fa-eye' : 'fa-eye-slash'} text-gray-300 cursor-pointer hover:text-[#27ae60] text-[11px]`}
                      onClick={() => toggleVisibility(i)}
                    ></i>
                  </div>
                </td>

                {/* MOBILE */}
                <td className="px-4 py-3.5 text-[14px] text-[#434343]">
                  <div className="flex items-center justify-between gap-2">
                    {maskValue(row.mobile, visibleRows[i], 'mobile')}
                  </div>
                </td>

                {/* EMAIL */}
                <td className="px-4 py-3.5 text-[14px] text-[#434343]">
                  <div className="flex items-center justify-between gap-2">
                    {maskValue(row.email, visibleRows[i], 'email')}
                  </div>
                </td>

                {/* BANK */}
                <td className="px-4 py-3.5 text-[14px] text-[#434343]">{row.bank}</td>
                
                {/* CITY */}
                <td className="px-4 py-3.5 text-[14px] text-[#434343]">{row.city}</td>
                
                {/* DATE */}
                <td className="px-4 py-3.5 text-[14px] text-[#434343]">{row.date}</td>
                
                {/* DP CODE */}
                <td className="px-4 py-3.5 text-[14px] text-[#434343]">{row.dp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4 bg-gray-50/10 text-gray-400 font-medium border-t border-gray-100 text-[12px]">
        {data.length} total records
      </div>
    </div>
  );
};

export default ClientTable;
