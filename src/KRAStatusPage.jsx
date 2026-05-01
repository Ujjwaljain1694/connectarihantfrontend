import React, { useState } from "react";
import Header from "./Header.jsx";
import HoldKRAStatus from "./HoldKRAStatus.jsx";
import PhysicalModification from "./PhysicalModification.jsx";
import PhysicalAccountOpening from "./PhysicalAccountOpening.jsx";
import NomineePending from "./NomineePanding.jsx";
import RekycTAT from "./RekycTAT.jsx";
import ReactivationTAT from "./Reactivation TAT.jsx";
import ContactDetailsPage from "./ContactDetailsPage.jsx";
import EKYCTAT from "./EKYCTAT.jsx";
import { Eye, ChevronDown, ChevronUp, ChevronsUpDown, Search, ChevronRight } from "lucide-react";

export default function KRAStatusPage() {
  // SETTING DEFAULT TAB TO "KRA & UCC Status"
  const [activeTab, setActiveTab] = useState("KRA & UCC Status");
  const [clientCode, setClientCode] = useState("");
  const [results, setResults] = useState([]);
  const [sortConfig, setSortConfig] = useState({
    key: "",
    direction: "asc",
  });

  const tabs = [
    "KRA & UCC Status",
    "Hold KRA Status",
    "Modification Status",
    "Physical Account Opening",
    "Nominee Pending",
    "Contact Details",
    "Rekyc TAT",
    "Reactivation TAT",
    "EKYC TAT",
  ];

  const handleSearch = () => {
    const newData = {
      id: Date.now(),
      clientcode: clientCode || "C12345",
      name: "John Doe",
      pan: "ABCDE1234F",
      kra: "Validated",
      ucc: [
        { exchange: "NSE", segment: "Cash", status: "Active", trade: "Yes" },
        { exchange: "BSE", segment: "FO", status: "Active", trade: "Yes" },
      ],
    };
    setResults([newData]);
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
    const sortedData = [...results].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });
    setResults(sortedData);
  };

  return (
    <div className="bg-[#f3f3f3] min-h-screen">
      <Header />
      
      <div className="px-6 py-4 bg-[#f4f6f9] min-h-screen">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 w-full px-5 pt-6 pb-10 max-w-[1600px] mx-auto">
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-8 text-[15px] text-gray-500 font-semibold border-b border-gray-100 pb-1 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 transition-all relative ${
                  activeTab === tab
                    ? "text-green-600 font-bold"
                    : "hover:text-green-600"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#27ae60] rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Conditional Content */}
          {activeTab === "Hold KRA Status" ? (
            <HoldKRAStatus />
          ) : activeTab === "Modification Status" ? (
            <PhysicalModification />
          ) : activeTab === "Physical Account Opening" ? (
            <PhysicalAccountOpening />
          ) : activeTab === "Nominee Pending" ? (
            <NomineePending />
          ) : activeTab === "Contact Details" ? (
            <ContactDetailsPage />
          ) : activeTab === "Rekyc TAT" ? (
            <RekycTAT />
          ) : activeTab === "Reactivation TAT" ? (
            <ReactivationTAT />
          ) : activeTab === "EKYC TAT" ? (
            <EKYCTAT />
          ) : (
            /* KRA & UCC Status Content */
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">Search results({results.length})</h2>
              </div>

              <div className="flex gap-4 items-center">
                <div className="relative flex-1 max-w-md group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors" size={18} />
                  <input
                    type="text"
                    placeholder="Enter your Client Code"
                    value={clientCode}
                    onChange={(e) => setClientCode(e.target.value)}
                    className="w-full h-12 rounded-full border border-gray-200 pl-12 pr-6 text-sm outline-none focus:border-[#27ae60] transition-all shadow-sm"
                  />
                </div>

                <button
                  onClick={handleSearch}
                  className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-12 rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>SEARCH</span>
                  <span className="text-[18px]">›</span>
                </button>
              </div>

              {/* Table */}
              {results.length > 0 ? (
                <div className="w-full overflow-x-auto rounded-xl border border-gray-200 shadow-sm mt-8">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#27ae60] text-white text-sm font-semibold">
                        <th className="px-4 py-4 cursor-pointer border-r border-white/10 last:border-0" onClick={() => handleSort("clientcode")}>Clientcode ⇅</th>
                        <th className="px-4 py-4 cursor-pointer border-r border-green-500 last:border-0" onClick={() => handleSort("name")}>ClientName ⇅</th>
                        <th className="px-4 py-4 cursor-pointer border-r border-green-500 last:border-0" onClick={() => handleSort("pan")}>PAN ⇅</th>
                        <th className="px-4 py-4 border-r border-green-500 last:border-0">Kra Response</th>
                        <th className="px-4 py-4">Ucc Response</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-gray-700">
                      {results.map((item) => (
                        <tr key={item.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-4 border-r border-gray-100">{item.clientcode}</td>
                          <td className="px-4 py-4 border-r border-gray-100">{item.name}</td>
                          <td className="px-4 py-4 border-r border-gray-100">
                            <div className="flex items-center gap-2">
                              {item.pan} <Eye size={14} className="text-gray-400 cursor-pointer" />
                            </div>
                          </td>
                          <td className="px-4 py-4 border-r border-gray-100">{item.kra}</td>
                          <td className="px-4 py-4">
                            <div className="space-y-2">
                              {item.ucc.map((row, idx) => (
                                <div key={idx} className="flex gap-6 text-xs bg-gray-50 p-2 rounded border border-gray-100">
                                  <span><b className="text-gray-500">Exch:</b> {row.exchange}</span>
                                  <span><b className="text-gray-500">Seg:</b> {row.segment}</span>
                                  <span><b className="text-gray-500">Status:</b> {row.status}</span>
                                  <span><b className="text-gray-500">Trade:</b> {row.trade}</span>
                                </div>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-20 border-2 border-dashed border-gray-100 rounded-2xl">
                  <p className="text-gray-400">No data found. Please enter a client code to search.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
