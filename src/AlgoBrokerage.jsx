import React, { useRef, useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Layout from "./components/layout/Layout";
import ThirdPartyHeader from "./components/layout/ThirdPartyHeader";

function CustomDateFilter() {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const fromRef = useRef();
  const toRef = useRef();
  const today = new Date();

  return (
    <div className="flex gap-6 items-end bg-[#f3f3f3] p-6 rounded-2xl mt-8 shadow-sm max-w-4xl">
      {/* FROM DATE */}
      <div className="flex-1">
        <label className="text-[13px] font-bold text-gray-500 uppercase tracking-wider mb-2 block">From Date</label>
        <div className="relative">
          <DatePicker
            selected={fromDate}
            onChange={(date) => setFromDate(date)}
            maxDate={today}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            className="w-full border border-gray-200 rounded-xl px-4 pr-10 py-3 text-sm focus:border-green-500 outline-none transition-all bg-white"
            ref={fromRef}
            onFocus={(e) => e.target.blur()}
            renderCustomHeader={({ date, decreaseMonth, increaseMonth }) => (
              <div className="flex items-center justify-between px-2 py-2 border-b">
                <button onClick={decreaseMonth}><i className="fa fa-chevron-left text-gray-600"></i></button>
                <div className="flex gap-2 font-bold text-gray-700">
                  <span>{date.toLocaleString("default", { month: "short" })}</span>
                  <span>{date.getFullYear()}</span>
                </div>
                <button onClick={increaseMonth} disabled={date >= today} className="disabled:opacity-30">
                  <i className="fa fa-chevron-right text-gray-600"></i>
                </button>
              </div>
            )}
          />
          <i className="fa fa-calendar absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400" onClick={() => fromRef.current.setOpen(true)}></i>
        </div>
      </div>

      {/* TO DATE */}
      <div className="flex-1">
        <label className="text-[13px] font-bold text-gray-500 uppercase tracking-wider mb-2 block">To Date</label>
        <div className="relative">
          <DatePicker
            selected={toDate}
            onChange={(date) => setToDate(date)}
            maxDate={today}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            className="w-full border border-gray-200 rounded-xl px-4 pr-10 py-3 text-sm focus:border-green-500 outline-none transition-all bg-white"
            ref={toRef}
            onFocus={(e) => e.target.blur()}
            renderCustomHeader={({ date, decreaseMonth, increaseMonth }) => (
              <div className="flex items-center justify-between px-2 py-2 border-b">
                <button onClick={decreaseMonth}><i className="fa fa-chevron-left text-gray-600"></i></button>
                <div className="flex gap-2 font-bold text-gray-700">
                  <span>{date.toLocaleString("default", { month: "short" })}</span>
                  <span>{date.getFullYear()}</span>
                </div>
                <button onClick={increaseMonth} disabled={date >= today} className="disabled:opacity-30">
                  <i className="fa fa-chevron-right text-gray-600"></i>
                </button>
              </div>
            )}
          />
          <i className="fa fa-calendar absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400" onClick={() => toRef.current.setOpen(true)}></i>
        </div>
      </div>

      {/* APPLY BUTTON */}
      <button className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[48px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
        <span>APPLY</span>
        <span className="text-[18px]">›</span>
      </button>
    </div>
  );
}

export default function AlgoBrokerage() {
  return (
    <Layout>
      <ThirdPartyHeader />
      <div className="max-w-[1600px] mx-auto px-10 py-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[600px]">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Algo Brokerage Report</h1>
          <p className="text-gray-500 text-sm mb-8">View and manage your algorithmic trading brokerage details.</p>
          
          <CustomDateFilter />
          
          <div className="mt-20 text-center py-20 border-2 border-dashed border-gray-100 rounded-3xl">
             <i className="fa fa-folder-open text-gray-200 text-6xl mb-4"></i>
             <p className="text-gray-400 font-medium">No data to display for the selected period.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
