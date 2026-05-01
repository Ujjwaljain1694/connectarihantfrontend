import React, { useState } from "react";
import Header from "./Header.jsx";

const ResearchCall = () => {
  const [activeTopTab, setActiveTopTab] = useState("Research Call");
  const [activeSubTab, setActiveSubTab] = useState("Intra Day Call");

  const topTabs = ["Research Call", "Zoom Research Call"];
  const subTabs = ["Intra Day Call", "Fundamental Call", "Short Term Call"];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Top Tabs */}
      <div className="bg-white">
        <div className="flex px-6 max-w-[1600px] mx-auto">
          {topTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTopTab(tab)}
              className={`px-5 py-4 text-sm transition-all relative ${
                activeTopTab === tab
                  ? "text-green-700 font-bold"
                  : "text-gray-500 font-normal hover:text-gray-800"
              }`}
            >
              {tab}
              {activeTopTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#27ae60] rounded-full shadow-[0_1px_4px_rgba(39,174,96,0.3)]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="px-6 pt-6 pb-10 bg-white max-w-[1600px] mx-auto">
        {/* Sub Tabs */}
        <div className="flex mb-6">
          {subTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={`px-5 py-3 text-sm transition-all relative ${
                activeSubTab === tab
                  ? "text-green-800 font-bold"
                  : "text-gray-500 font-normal hover:text-gray-800"
              }`}
            >
              {tab}
              {activeSubTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#27ae60] rounded-full shadow-[0_1px_4px_rgba(39,174,96,0.3)]" />
              )}
            </button>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="text-sm text-gray-700 mb-6 leading-relaxed">
          <span className="font-bold text-black">Research Disclaimer: </span>
          Registration granted by SEBI and certification from NISM in no way guarantee performance of the
          intermediary or provide any assurance of returns to investors. Investment in securities market are
          subject to market risks. Read all the related documents carefully before investing.{" "}
          <a href="#" className="text-green-700 font-semibold hover:underline">
            LINK
          </a>
        </div>

        {/* Table */}
        <div className="border border-gray-300 rounded overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="text-left px-5 py-4 text-sm font-bold text-black w-56">
                  Date & Time
                </th>
                <th className="text-left px-5 py-4 text-sm font-bold text-black w-40">
                  Segment
                </th>
                <th className="text-left px-5 py-4 text-sm font-bold text-black">
                  Message
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={3} className="px-5 py-20 text-center text-gray-400 text-sm">
                  No data available.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ResearchCall;