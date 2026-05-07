import React, { useState } from "react";
import PayoutLayout from "./PayoutLayout";
import { Search } from 'lucide-react';

const CancelRequest = () => {
  const [clientCode, setClientCode] = useState("");
  const [showError, setShowError] = useState(false);
  const [data, setData] = useState([
    { date: "2026-04-29", clientCode: "C12345", clientName: "John Doe", amount: "5000", status: "Pending" },
    { date: "2026-04-28", clientCode: "C67890", clientName: "Jane Smith", amount: "12000", status: "Processed" },
  ]);

  const handleSearch = () => {
    if (!clientCode.trim()) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }
    alert(`Searching for client: ${clientCode}`);
  };

  const handleCancel = (idx) => {
    alert(`Cancelling request at index: ${idx}`);
  };

  return (
    <PayoutLayout>
      {/* 🚨 CUSTOM ERROR POPUP */}
      {showError && (
        <div className="fixed top-5 right-5 z-[1000] animate-in slide-in-from-top-10 fade-in duration-300">
          <div className="bg-[#e11d48] text-white p-6 rounded-2xl shadow-2xl flex items-center gap-10 min-w-[320px] relative overflow-hidden">
            <div className="space-y-1">
              <h4 className="text-[18px] font-bold tracking-tight">Error</h4>
              <p className="text-[14px] font-medium opacity-95">Please Enter Client Code</p>
            </div>
            <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center relative">
              <div className="w-6 h-[2px] bg-white rotate-45 absolute"></div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-8">
          <div className="bg-[#f8f9fa] py-8 px-10 rounded-2xl border border-gray-100 shadow-sm">
              <div className="text-gray-700 font-medium text-xs ml-1 mb-2">Search By Client</div>
              <div className="flex items-center gap-6">
                  <div className="relative group flex-1 max-w-[320px]">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors" size={18} />
                      <input 
                          type="text" 
                          placeholder="Search client code" 
                          value={clientCode}
                          onChange={(e) => setClientCode(e.target.value)}
                          className="w-full h-[52px] border border-gray-200 rounded-full pl-12 pr-6 text-[14px] bg-white outline-none focus:border-[#27ae60] transition-all shadow-sm" 
                      />
                  </div>
                      <button 
                        onClick={handleSearch}
                        className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[52px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2"
                      >
                          <span>SEARCH</span>
                          <span className="text-[18px]">›</span>
                      </button>
              </div>
          </div>

          <div className="flex justify-between items-center">
              <div className="text-[14px] text-gray-500 font-normal">Search results({data.length})</div>
              <button className="text-[#34b350] hover:scale-110 transition-transform">
                  <i className="fas fa-download text-xl"></i>
              </button>
          </div>

          <div className="bg-white border-y border-gray-100 overflow-hidden">
              <table className="w-full text-left text-[13px] border-collapse">
                  <thead className="bg-[#34b350] text-white">
                      <tr>
                          {["Date", "Client Code", "Client Name", "Request Amount", "Status", "Action"].map((header) => (
                              <th key={header} className="px-4 py-4 border-r border-white/10 last:border-0 font-bold whitespace-nowrap">
                                  <div className="flex items-center gap-1.5">{header} <div className="flex flex-col text-[7px] leading-[3px] opacity-40"><span>▲</span><span>▼</span></div></div>
                              </th>
                          ))}
                      </tr>
                  </thead>
                  <tbody>
                      {data.map((row, idx) => (
                        <tr key={idx} className="border-b border-gray-50">
                            <td className="px-4 py-4">{row.date}</td>
                            <td className="px-4 py-4">{row.clientCode}</td>
                            <td className="px-4 py-4">{row.clientName}</td>
                            <td className="px-4 py-4 font-bold">₹{row.amount}</td>
                            <td className="px-4 py-4">
                                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${row.status === "Processed" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"}`}>
                                    {row.status}
                                </span>
                            </td>
                            <td className="px-4 py-4">
                                <button 
                                  onClick={() => handleCancel(idx)}
                                  className="text-red-500 font-bold hover:underline"
                                >
                                    CANCEL
                                </button>
                            </td>
                        </tr>
                      ))}
                  </tbody>
              </table>
              <div className="px-4 py-4 text-gray-400 font-normal text-[13px]">{data.length} total</div>
          </div>
      </div>
    </PayoutLayout>
  );
};

export default CancelRequest;
