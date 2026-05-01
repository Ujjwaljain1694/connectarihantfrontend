import React, { useRef, useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Layout from "./components/layout/Layout";
import ThirdPartyHeader from "./components/layout/ThirdPartyHeader";
import { Search, Download, Eye } from 'lucide-react';

export default function MutualFund() {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false); // Set to false for demo
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
  const [searchInput, setSearchInput] = useState("");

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
    const headers = ["COMMISSION ACCOUNT", "SUBBROKER NAME", "BROKERAGE AMOUNT", "PASS ON %"];
    const csvContent = [headers.join(","), ...data.map(item => [item.account, item.name, item.amount, item.pass].join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", `mutual_fund_report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      <ThirdPartyHeader />
      <div className="max-w-[1600px] mx-auto px-10 py-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[600px]">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Mutual Fund Report</h1>
              <p className="text-gray-500 text-sm">Track and manage your mutual fund commissions and brokerage.</p>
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

             <div className="flex-[2] min-w-[300px]">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Commission Account</label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input
                    type="text"
                    placeholder="Search by account number..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-12 py-3 text-sm outline-none focus:border-[#27ae60]"
                  />
                </div>
             </div>

              <button className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
                <span>APPLY</span>
                <span className="text-[18px]">›</span>
              </button>
          </div>

          {/* Table Container */}
          <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-gray-50/80 border-b border-gray-100">
                <tr>
                  {["COMMISSION ACCOUNT", "SUBBROKER NAME", "BROKERAGE AMOUNT", "PASS ON %"].map((h, i) => (
                    <th 
                      key={h} 
                      className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest cursor-pointer hover:text-green-600 transition-colors"
                      onClick={() => handleSort(["account", "name", "amount", "pass"][i])}
                    >
                      <div className="flex items-center gap-2">
                        {h}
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
                      <td className="px-6 py-4 font-medium text-gray-700">{item.account}</td>
                      <td className="px-6 py-4 text-gray-600">{item.name}</td>
                      <td className="px-6 py-4 font-bold text-gray-800">{item.amount}</td>
                      <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg font-bold text-[10px]">{item.pass}%</span></td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="py-32 text-center text-gray-400 italic">
                       No data to display. Please select a date range and click Apply.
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