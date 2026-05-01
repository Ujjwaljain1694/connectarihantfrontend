import React from "react";
import Layout from "./components/layout/Layout";
import ReportHeader from "./components/layout/ReportHeader";

const Reports = () => {
  return (
    <Layout>
      <div className="flex flex-col bg-gray-50 min-h-screen">
        <ReportHeader />
        
        <div className="p-12 max-w-[1600px] mx-auto w-full">
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'futura, sans-serif' }}>
                  Reports Dashboard
                </h1>
                <p className="text-gray-500 text-lg">
                  Select a report from the navigation bar above to view detailed analytics and insights.
                </p>
            </div>
            
            <div className="bg-white p-24 rounded-2xl shadow-sm border border-gray-100 text-center mb-16 flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
                    <i className="fas fa-chart-line text-3xl text-emerald-500"></i>
                </div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">No Report Selected</h2>
                <p className="text-gray-400 max-w-md mx-auto">Please select a report type from the menu above to get started with your data analysis.</p>
            </div>

            {/* Premium Footer Links Section */}
            <div className="mt-20 border-t border-gray-200 pt-12 grid grid-cols-2 md:grid-cols-4 gap-12 text-sm text-gray-600">
              <div>
                <h3 className="font-bold mb-6 uppercase text-gray-900 tracking-widest text-[11px]">Product</h3>
                <ul className="space-y-3">
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors">Equity</li>
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors">Mutual Funds & SIP</li>
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors">NPS</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-6 uppercase text-gray-900 tracking-widest text-[11px]">Media Center</h3>
                <ul className="space-y-3">
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors">About Us</li>
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors">Investor Relations</li>
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors">Media Center</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-6 uppercase text-gray-900 tracking-widest text-[11px]">Other Links</h3>
                <ul className="space-y-3">
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors">Careers</li>
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors">Privacy Policy</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-6 uppercase text-gray-900 tracking-widest text-[11px]">Connect With Us</h3>
                <ul className="space-y-3">
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors font-medium">Contact Us</li>
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors">Support</li>
                    <li className="hover:text-emerald-600 cursor-pointer transition-colors">Fund Transfer</li>
                </ul>
              </div>
            </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;

