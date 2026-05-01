import React, { useState } from "react";
import PayoutLayout from "./PayoutLayout";

const BulkPayout = () => {
  const [file, setFile] = useState(null);
  const [showError, setShowError] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = () => {
    if (file) {
      alert(`Uploading file: ${file.name}`);
      // Add upload logic here
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
  };

  return (
    <PayoutLayout>
      {/* 🚨 CUSTOM ERROR POPUP */}
      {showError && (
        <div className="fixed top-5 right-5 z-[1000] animate-in slide-in-from-top-10 fade-in duration-300">
          <div className="bg-[#e11d48] text-white p-6 rounded-2xl shadow-2xl flex items-center gap-10 min-w-[320px] relative overflow-hidden">
            <div className="space-y-1">
              <h4 className="text-[18px] font-bold tracking-tight">Error</h4>
              <p className="text-[14px] font-medium opacity-95">Please Select a File First</p>
            </div>
            <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center relative">
              <div className="w-6 h-[2px] bg-white rotate-45 absolute"></div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6">
          <div className="bg-[#f8f9fa] p-10 rounded-xl flex items-center gap-6">
              <div className="bg-white border border-gray-200 rounded-lg px-4 py-3 flex items-center w-[400px]">
                  <input 
                      type="file" 
                      onChange={handleFileChange}
                      className="text-[13px] text-gray-500 cursor-pointer w-full"
                  />
              </div>
              <button 
                onClick={handleSubmit}
                className="bg-[#34b350] text-white px-10 h-[52px] rounded-full font-bold text-[15px] transition-all hover:bg-[#2da047]"
              >
                  SUBMIT &gt;
              </button>
          </div>
      </div>
    </PayoutLayout>
  );
};



export default BulkPayout;
