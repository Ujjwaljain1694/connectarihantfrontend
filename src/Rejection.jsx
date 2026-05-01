import React, { useRef, useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Layout from "./components/layout/Layout";
import ThirdPartyHeader from "./components/layout/ThirdPartyHeader";
import { Search, Download } from 'lucide-react';

export default function Rejection() {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });

  const fromRef = useRef();
  const toRef = useRef();
  const today = new Date();

  // SORT
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
    
    let sorted = [...data];
    sorted.sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setSortConfig({ key, direction });
    setData(sorted);
  };

  // DOWNLOAD
  const handleDownload = () => {
    const headers = ["Client Code", "Client Name", "Amount", "Buy/Sell", "Order No", "Status"];
    const csvContent = [headers.join(","), ...data.map(item => [item.clientCode, item.clientName, item.amount, item.buySell, item.orderNo, item.status].join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", `rejection_report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const columns = [
    { label: "Client Code", key: "clientCode" },
    { label: "Client Name", key: "clientName" },
    { label: "Amount", key: "amount" },
    { label: "Buy/Sell", key: "buySell" },
    { label: "DP Transfer", key: "dpTransfer" },
    { label: "Order No", key: "orderNo" },
    { label: "Order Remark", key: "orderRemark" },
    { label: "Scheme Name", key: "schemeName" },
    { label: "Units", key: "units" }
  ];

  return (
    <Layout>
      <ThirdPartyHeader />
      <div className="max-w-[1600px] mx-auto px-10 py-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[600px]">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Rejection Report</h1>
              <p className="text-gray-500 text-sm">View all rejected transactions and their reasons.</p>
            </div>
            <button 
              onClick={handleDownload}
              className="flex items-center gap-2 text-green-600 font-bold hover:bg-green-50 px-4 py-2 rounded-xl transition-all"
            >
              <Download size={20} />
              Export CSV
            </button>
          </div>

          {/* Filter Bar */}
          <div className="bg-gray-50 p-6 rounded-2xl flex flex-wrap gap-6 items-end mb-8 border border-gray-100">
             <div className="flex-1 min-w-[200px]">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">From Date</label>
                <div className="relative">
                  <DatePicker
                    selected={fromDate}
                    onChange={(d) => setFromDate(d)}
                    maxDate={today}
                    dateFormat="dd/MM/yyyy"
                    placeholderText="DD/MM/YYYY"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500"
                    ref={fromRef}
                  />
                  <i className="fa fa-calendar absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
                </div>
             </div>

             <div className="flex-1 min-w-[200px]">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">To Date</label>
                <div className="relative">
                  <DatePicker
                    selected={toDate}
                    onChange={(d) => setToDate(d)}
                    maxDate={today}
                    dateFormat="dd/MM/yyyy"
                    placeholderText="DD/MM/YYYY"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500"
                    ref={toRef}
                  />
                  <i className="fa fa-calendar absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
                </div>
             </div>

             <button className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
                <span>APPLY</span>
                <span className="text-[18px]">›</span>
              </button>
          </div>

          {/* Table Container */}
          <div className="border border-gray-100 rounded-2xl overflow-x-auto shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-gray-50/80 border-b border-gray-100">
                <tr>
                  {columns.map((col) => (
                    <th 
                      key={col.key} 
                      className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest cursor-pointer hover:text-green-600 transition-colors whitespace-nowrap"
                      onClick={() => handleSort(col.key)}
                    >
                      <div className="flex items-center gap-2">
                        {col.label}
                        <i className="fa fa-sort opacity-30 text-[10px]"></i>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm">
                {data.length > 0 ? (
                  data.map((item, idx) => (
                    <tr key={idx} className="hover:bg-green-50/30 transition-colors">
                      {columns.map(col => (
                        <td key={col.key} className="px-6 py-4 text-gray-600 whitespace-nowrap">{item[col.key]}</td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length} className="py-32 text-center text-gray-400 italic">
                       No data to display for the selected period.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <div className="mt-6 text-gray-400 text-sm font-medium">
             Total Records: {data.length}
          </div>
        </div>
      </div>
    </Layout>
  );
}