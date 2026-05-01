import React, { useState, useEffect } from "react";
import Layout from "./components/layout/Layout";
import ThirdPartyHeader from "./components/layout/ThirdPartyHeader";
import { Download, Search, AlertCircle } from 'lucide-react';

export default function Bonds() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
  const [showModal, setShowModal] = useState(false);
  const [clientCode, setClientCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const dummy = [
      { securityName: "6.36% Government O", isin: "IN0020250141", ipFrequency: "Semi-Annual", price: 0, faceValue: 100, type: "-", rating: "-", yield: 6.5 },
      { securityName: "6.75% GOVERNMENT", isin: "IN0020240183", ipFrequency: "Semi-Annual", price: 0, faceValue: 100, type: "-", rating: "-", yield: 5.99 },
      { securityName: "8.18% GOVERNMENT", isin: "IN3120180192", ipFrequency: "Semi-Annual", price: 0, faceValue: 100, type: "-", rating: "-", yield: 6.8 }
    ];
    setData(dummy);
    setLoading(false);
  }, []);

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
    let sorted = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });
    setSortConfig({ key, direction });
    setData(sorted);
  };

  const handleSubmit = () => {
    if (!clientCode.trim()) { setError("Client code is required"); return; }
    alert("Submitted successfully: " + clientCode);
    setShowModal(false);
    setClientCode("");
    setError("");
  };

  return (
    <Layout>
      <ThirdPartyHeader />
      <div className="max-w-[1600px] mx-auto px-10 py-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[600px]">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Bond Report</h1>
              <p className="text-gray-500 text-sm">Analyze and apply for various government and corporate bonds.</p>
            </div>
            <button className="flex items-center gap-2 text-green-600 font-bold hover:bg-green-50 px-4 py-2 rounded-xl transition-all">
              <Download size={20} />
              Export
            </button>
          </div>

          {/* Table */}
          <div className="border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-gray-50/80 border-b border-gray-100">
                <tr>
                  {["Security Name", "ISIN", "IP Frequency", "Face Value", "Yield (%)", "Action"].map((h) => (
                    <th key={h} className="px-6 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm">
                {data.map((item, i) => (
                  <tr key={i} className="hover:bg-green-50/30 transition-colors">
                    <td className="px-6 py-5 font-medium text-gray-700">{item.securityName}</td>
                    <td className="px-6 py-5 text-gray-500 font-mono text-xs">{item.isin}</td>
                    <td className="px-6 py-5 text-gray-600">{item.ipFrequency}</td>
                    <td className="px-6 py-5 font-bold text-gray-800">₹{item.faceValue}</td>
                    <td className="px-6 py-5 font-bold text-green-600">{item.yield}%</td>
                    <td className="px-6 py-5">
                      <button 
                        onClick={() => setShowModal(true)}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-bold text-xs transition-all shadow-md active:scale-95"
                      >
                        APPLY
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[2000] p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Enter Client Code</h3>
            <p className="text-gray-500 text-sm mb-6">Enter the client code(s) to apply for this bond.</p>
            
            <input
              type="text"
              value={clientCode}
              onChange={(e) => { setClientCode(e.target.value); setError(""); }}
              placeholder="e.g. 114, 115, 117"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 text-sm outline-none focus:border-green-500 transition-all mb-2"
            />
            {error && <p className="text-red-500 text-xs font-bold mb-4 flex items-center gap-1"><AlertCircle size={14}/>{error}</p>}

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-3 rounded-2xl transition-all">Cancel</button>
              <button onClick={handleSubmit} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-2xl transition-all shadow-lg shadow-green-200">Submit</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}