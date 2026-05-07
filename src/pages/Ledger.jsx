import React from "react";
import Layout from "../components/layout/Layout";
import ReportHeader from "../components/layout/ReportHeader";
import Table from "../components/common/Table";
import { Search, Calendar } from "lucide-react";

const Ledger = () => {
    const headers = ["Date", "Particulars", "Voucher No", "Debit", "Credit", "Balance"];
    const data = [];

    return (
        <Layout>
            <ReportHeader />

            <div className="px-6 py-6 max-w-[1600px] mx-auto">
                {/* Search Section */}
                <div className="bg-[#f8f9fa] border border-gray-100 px-8 py-6 rounded-2xl mb-8 max-w-[1600px] mx-auto shadow-sm">
                    <div className="flex flex-wrap items-center gap-6">
                        {/* Checkbox */}
                        <div className="flex items-center gap-2 mr-2">
                            <input type="checkbox" id="margin" className="w-4 h-4 accent-[#27ae60] cursor-pointer" />
                            <label htmlFor="margin" className="text-[13px] font-normal text-gray-600 cursor-pointer">Including Margin</label>
                        </div>

                        {/* Search Input */}
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors text-[14px] pointer-events-none" size={18} />
                            <input 
                                type="text" 
                                placeholder="Enter client code" 
                                className="h-[52px] w-[320px] border border-gray-200 rounded-full pl-12 pr-5 text-[14px] bg-white outline-none focus:border-[#27ae60] transition-all shadow-sm" 
                            />
                        </div>

                        {/* From Date */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] text-gray-400 font-medium ml-1 uppercase tracking-wider">From Date</label>
                            <div className="relative group">
                                <input 
                                    type="text" 
                                    placeholder="DD/MM/YYYY" 
                                    className="h-[44px] w-[160px] border border-gray-200 rounded-full px-5 text-[13px] text-gray-700 outline-none bg-white focus:border-[#27ae60] transition-all shadow-sm" 
                                />
                                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors size={14} cursor-pointer" />
                            </div>
                        </div>

                        {/* To Date */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] text-gray-400 font-medium ml-1 uppercase tracking-wider">To Date</label>
                            <div className="relative group">
                                <input 
                                    type="text" 
                                    placeholder="DD/MM/YYYY" 
                                    className="h-[44px] w-[160px] border border-gray-200 rounded-full px-5 text-[13px] text-gray-700 outline-none bg-white focus:border-[#27ae60] transition-all shadow-sm" 
                                />
                                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors size={14} cursor-pointer" />
                            </div>
                        </div>

                        {/* Search Button */}
                        <button className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
                            <span>SEARCH</span>
                            <span className="text-[18px]">›</span>
                        </button>
                    </div>
                </div>

                <Table
                    headers={headers}
                    rows={data}
                />
            </div>
        </Layout>
    );
};

export default Ledger;
