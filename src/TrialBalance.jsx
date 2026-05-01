import React, { useState } from "react";
import Layout from "./components/layout/Layout";
import SubNavigation from "./components/layout/SubNavigation";
import ResultsHeader from "./components/common/ResultsHeader";
import TrialBalanceTable from "./components/common/TrialBalanceTable";
import { Download, FileText } from "lucide-react";

const TrialBalance = () => {
    const [dateFilter, setDateFilter] = useState("");
    const [accountFilter, setAccountFilter] = useState("");

    const dummyData = [
        { 
            name: "SURAJ SUNIL RAJOLE", 
            code: "AP2100001", 
            branch: "AHMEDABAD", 
            region: "GUJARAT", 
            zone: "WEST", 
            openDebit: "3,093.02", 
            openCredit: "0.00", 
            netDebit: "3,093.02", 
            netCredit: "0.00" 
        },
        { 
            name: "RINAZ MUSHTAQUE SHAIKH", 
            code: "295900016", 
            branch: "PUNE", 
            region: "MAHARASHTRA", 
            zone: "WEST", 
            openDebit: "0.00", 
            openCredit: "134,446.85", 
            netDebit: "0.00", 
            netCredit: "134,446.85" 
        }
    ];

    const handleExportExcel = () => {
        alert("Exporting to Excel...");
        // TODO: Add Excel export functionality
    };

    const handleExportPDF = () => {
        alert("Exporting to PDF...");
        // TODO: Add PDF export functionality
    };

    return (
        <Layout>
            <SubNavigation activeTab="Trial Balance" />

            <div className="px-6 py-4 max-w-[1600px] mx-auto">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h1 className="text-[24px] font-bold text-gray-800 mb-1">Trial Balance</h1>
                        <p className="text-[14px] text-gray-600">Daily trial balance reports and analytics</p>
                    </div>
                    <div className="flex gap-2">
                        <button 
                            onClick={handleExportExcel}
                            className="flex items-center gap-2 bg-green-50 border border-green-300 text-green-700 px-4 py-2 rounded-lg hover:bg-green-100 transition-all font-medium text-[13px]"
                        >
                            <Download size={16} />
                            Export Excel
                        </button>
                        <button 
                            onClick={handleExportPDF}
                            className="flex items-center gap-2 bg-red-50 border border-red-300 text-red-700 px-4 py-2 rounded-lg hover:bg-red-100 transition-all font-medium text-[13px]"
                        >
                            <FileText size={16} />
                            Export PDF
                        </button>
                    </div>
                </div>

                {/* Analytics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                        <div className="text-[12px] text-gray-600 font-medium mb-1">Total Debit</div>
                        <div className="text-[24px] font-bold text-blue-600">₹ 3,093.02</div>
                        <div className="text-[11px] text-gray-500 mt-2">As of today</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                        <div className="text-[12px] text-gray-600 font-medium mb-1">Total Credit</div>
                        <div className="text-[24px] font-bold text-green-600">₹ 134,446.85</div>
                        <div className="text-[11px] text-gray-500 mt-2">As of today</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                        <div className="text-[12px] text-gray-600 font-medium mb-1">Balance Difference</div>
                        <div className="text-[24px] font-bold text-orange-600">₹ 131,353.83</div>
                        <div className="text-[11px] text-gray-500 mt-2">Net position</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                        <div className="text-[12px] text-gray-600 font-medium mb-1">Total Accounts</div>
                        <div className="text-[24px] font-bold text-purple-600">12</div>
                        <div className="text-[11px] text-gray-500 mt-2">Active accounts</div>
                    </div>
                </div>

                {/* Filter Section */}
                <div className="bg-white p-5 mb-6 border border-gray-200 shadow-sm rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="text-[12px] text-gray-600 font-medium">Date Range</label>
                            <input 
                                type="date" 
                                value={dateFilter}
                                onChange={(e) => setDateFilter(e.target.value)}
                                className="h-[40px] border border-gray-300 rounded-lg pl-3 pr-3 text-[13px] bg-white outline-none focus:border-[#1EB04C] focus:ring-2 focus:ring-[#1EB04C]/20 transition-all" 
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[12px] text-gray-600 font-medium">Search By Account</label>
                            <input 
                                type="text" 
                                placeholder="Client code or name" 
                                value={accountFilter}
                                onChange={(e) => setAccountFilter(e.target.value)}
                                className="h-[40px] border border-gray-300 rounded-lg pl-3 pr-3 text-[13px] bg-white outline-none focus:border-[#1EB04C] focus:ring-2 focus:ring-[#1EB04C]/20 transition-all" 
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[12px] text-gray-600 font-medium">&nbsp;</label>
                            <button className="h-[40px] bg-[#1EB04C] text-white rounded-lg font-medium text-[13px] hover:bg-[#18a045] transition-all">
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </div>

                <ResultsHeader count={12} />

                {/* Daily Trial Balance Reports */}
                <div className="mb-6">
                    <h2 className="text-[16px] font-bold text-gray-800 mb-4">Daily Trial Balance Report</h2>
                    <TrialBalanceTable data={dummyData} />
                </div>

                {/* Account-wise Summary */}
                <div className="mb-6">
                    <h2 className="text-[16px] font-bold text-gray-800 mb-4">Account-wise Summary</h2>
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        <div className="grid grid-cols-4 gap-0 bg-blue-600 text-white text-[13px] font-semibold">
                            <div className="px-4 py-3">Account Name</div>
                            <div className="px-4 py-3 text-right">Opening Balance</div>
                            <div className="px-4 py-3 text-right">Total Debit</div>
                            <div className="px-4 py-3 text-right">Total Credit</div>
                        </div>
                        <div className="divide-y">
                            <div className="grid grid-cols-4 gap-0 bg-white hover:bg-gray-50 text-[13px]">
                                <div className="px-4 py-3">Cash Account</div>
                                <div className="px-4 py-3 text-right">₹ 50,000.00</div>
                                <div className="px-4 py-3 text-right text-blue-600">₹ 1,50,000.00</div>
                                <div className="px-4 py-3 text-right text-green-600">₹ 1,00,000.00</div>
                            </div>
                            <div className="grid grid-cols-4 gap-0 bg-white hover:bg-gray-50 text-[13px]">
                                <div className="px-4 py-3">Bank Account</div>
                                <div className="px-4 py-3 text-right">₹ 2,00,000.00</div>
                                <div className="px-4 py-3 text-right text-blue-600">₹ 5,00,000.00</div>
                                <div className="px-4 py-3 text-right text-green-600">₹ 4,50,000.00</div>
                            </div>
                            <div className="grid grid-cols-4 gap-0 bg-white hover:bg-gray-50 text-[13px]">
                                <div className="px-4 py-3">Receivable Account</div>
                                <div className="px-4 py-3 text-right">₹ 75,000.00</div>
                                <div className="px-4 py-3 text-right text-blue-600">₹ 2,25,000.00</div>
                                <div className="px-4 py-3 text-right text-green-600">₹ 1,50,000.00</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Balance Sheet Analysis */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h2 className="text-[16px] font-bold text-gray-800 mb-4">Balance Sheet Analysis</h2>
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-[14px] font-semibold text-gray-700 mb-3 pb-2 border-b border-gray-300">Assets</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between text-[13px]">
                                    <span className="text-gray-600">Current Assets</span>
                                    <span className="font-medium">₹ 3,25,000.00</span>
                                </div>
                                <div className="flex justify-between text-[13px]">
                                    <span className="text-gray-600">Fixed Assets</span>
                                    <span className="font-medium">₹ 5,00,000.00</span>
                                </div>
                                <div className="flex justify-between text-[13px]">
                                    <span className="text-gray-600">Investments</span>
                                    <span className="font-medium">₹ 2,50,000.00</span>
                                </div>
                                <div className="flex justify-between text-[13px] font-bold pt-2 border-t border-gray-200">
                                    <span>Total Assets</span>
                                    <span>₹ 10,75,000.00</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-[14px] font-semibold text-gray-700 mb-3 pb-2 border-b border-gray-300">Liabilities & Equity</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between text-[13px]">
                                    <span className="text-gray-600">Current Liabilities</span>
                                    <span className="font-medium">₹ 2,00,000.00</span>
                                </div>
                                <div className="flex justify-between text-[13px]">
                                    <span className="text-gray-600">Long-term Liabilities</span>
                                    <span className="font-medium">₹ 3,00,000.00</span>
                                </div>
                                <div className="flex justify-between text-[13px]">
                                    <span className="text-gray-600">Equity</span>
                                    <span className="font-medium">₹ 5,75,000.00</span>
                                </div>
                                <div className="flex justify-between text-[13px] font-bold pt-2 border-t border-gray-200">
                                    <span>Total Liabilities & Equity</span>
                                    <span>₹ 10,75,000.00</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default TrialBalance;
