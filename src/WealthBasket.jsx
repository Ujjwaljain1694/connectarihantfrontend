import React from "react";
import Layout from "./components/layout/Layout";
import ThirdPartyHeader from "./components/layout/ThirdPartyHeader";
import { ExternalLink, TrendingUp } from 'lucide-react';

export default function WealthBasket() {
  const links = [
    "Arihant Wealth Basket", "Value Stock"
  ];

  const products = [
    "Official Website", "Demat your MF Units", "Insta Options",
    "Trade Bridge", "Value Stocks", "Stock Stack"
  ];

  return (
    <Layout>
      <ThirdPartyHeader />
      <div className="max-w-[1600px] mx-auto px-10 py-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[600px]">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Wealth Basket</h1>
            <p className="text-gray-500 text-sm">Curated investment portfolios designed for long-term wealth creation.</p>
          </div>

          {/* Featured Links */}
          <div className="flex gap-6 mb-12">
            {links.map((link) => (
              <div key={link} className="flex-1 bg-green-50 p-6 rounded-3xl border border-green-100 hover:shadow-md transition-all cursor-pointer group">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-green-600 text-white p-2 rounded-xl">
                    <TrendingUp size={24} />
                  </div>
                  <ExternalLink size={18} className="text-green-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-lg font-bold text-green-900">{link}</h3>
                <p className="text-sm text-green-700 opacity-70">Click to explore this basket</p>
              </div>
            ))}
          </div>

          {/* Legend Section */}
          <div className="flex items-center gap-6 my-12 justify-center bg-gray-50 p-6 rounded-3xl border border-gray-100">
            <p className="text-sm text-gray-600 text-center">
              What we mean when we say - {" "}
              <span className="font-bold text-gray-800 bg-gray-200 px-2 py-0.5 rounded ml-2">(Z)</span>: Zone, 
              <span className="font-bold text-gray-800 bg-gray-200 px-2 py-0.5 rounded ml-2">(R)</span>: Region, 
              <span className="font-bold text-gray-800 bg-gray-200 px-2 py-0.5 rounded ml-2">(Br)</span>: Branch, 
              <span className="font-bold text-gray-800 bg-gray-200 px-2 py-0.5 rounded ml-2">(AP)</span>: Authorized Person
            </p>
          </div>

          {/* PRODUCT CARD */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-green-500 rounded-full"></span>
              Arihant Product Suite
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {products.map((product) => (
                <div key={product} className="group cursor-pointer">
                  <div className="bg-gray-50 group-hover:bg-green-50 p-4 rounded-2xl border border-transparent group-hover:border-green-100 transition-all text-center h-full flex flex-col items-center justify-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-green-600">
                      <ExternalLink size={18} />
                    </div>
                    <span className="text-[13px] font-bold text-gray-700 group-hover:text-green-700">{product}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}