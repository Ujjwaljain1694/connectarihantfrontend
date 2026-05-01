import React, { useState } from "react";
import Layout from "./components/layout/Layout";
import ThirdPartyHeader from "./components/layout/ThirdPartyHeader";
import { Calculator, TrendingUp, Info } from 'lucide-react';

export default function SipRevenueCalculator() {
  const [monthlySip, setMonthlySip] = useState(5000);
  const [years, setYears] = useState(10);
  const [returnRate, setReturnRate] = useState(12);

  // Simple SIP Calculation for demo
  const calculateSIP = () => {
    const i = (returnRate / 100) / 12;
    const n = years * 12;
    const futureValue = monthlySip * (((Math.pow(1 + i, n)) - 1) / i) * (1 + i);
    return Math.round(futureValue);
  };

  return (
    <Layout>
      <ThirdPartyHeader />
      <div className="max-w-[1600px] mx-auto px-10 py-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[600px]">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">SIP Revenue Calculator</h1>
            <p className="text-gray-500 text-sm">Calculate your potential earnings and revenue from Systematic Investment Plans.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Calculator Inputs */}
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
               <div className="space-y-8">
                  <div>
                    <div className="flex justify-between mb-4">
                      <label className="text-sm font-bold text-gray-700 uppercase">Monthly SIP Amount (₹)</label>
                      <span className="text-green-700 font-bold">₹{monthlySip.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" min="500" max="100000" step="500" 
                      value={monthlySip} onChange={(e) => setMonthlySip(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-4">
                      <label className="text-sm font-bold text-gray-700 uppercase">Investment Period (Years)</label>
                      <span className="text-green-700 font-bold">{years} Years</span>
                    </div>
                    <input 
                      type="range" min="1" max="30" step="1" 
                      value={years} onChange={(e) => setYears(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-4">
                      <label className="text-sm font-bold text-gray-700 uppercase">Expected Return Rate (% p.a)</label>
                      <span className="text-green-700 font-bold">{returnRate}%</span>
                    </div>
                    <input 
                      type="range" min="1" max="30" step="1" 
                      value={returnRate} onChange={(e) => setReturnRate(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                    />
                  </div>
               </div>
            </div>

            {/* Results Display */}
            <div className="flex flex-col gap-6">
               <div className="bg-green-600 text-white p-8 rounded-3xl shadow-lg shadow-green-200 flex flex-col justify-center items-center text-center">
                  <Calculator size={40} className="mb-4 opacity-80" />
                  <p className="text-green-100 text-sm font-bold uppercase tracking-widest mb-2">Estimated Future Value</p>
                  <h2 className="text-4xl font-black">₹{calculateSIP().toLocaleString()}</h2>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
                     <p className="text-gray-400 text-xs font-bold uppercase mb-1">Invested Amount</p>
                     <p className="text-xl font-bold text-gray-800">₹{(monthlySip * years * 12).toLocaleString()}</p>
                  </div>
                  <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
                     <p className="text-gray-400 text-xs font-bold uppercase mb-1">Est. Returns</p>
                     <p className="text-xl font-bold text-green-600">₹{(calculateSIP() - (monthlySip * years * 12)).toLocaleString()}</p>
                  </div>
               </div>

               <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex gap-4">
                  <Info className="text-blue-600 shrink-0" size={24} />
                  <p className="text-sm text-blue-700 leading-relaxed">
                    This calculator is for illustrative purposes only. Actual returns may vary based on market performance and other factors.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}