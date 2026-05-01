import PayoutLayout from "./PayoutLayout";
import { Search } from 'lucide-react';

const Payout = () => {
  const [clientCode, setClientCode] = useState("");
  const [results, setResults] = useState(null);
  const [showError, setShowError] = useState(false);

  const handleSearch = () => {
    if (!clientCode.trim()) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000); // Hide after 3 seconds
      setResults(null);
      return;
    }
    
    setResults([
      { date: "2026-04-29", code: clientCode, name: "Sample Client", bank: "HDFC Bank", amount: "₹50,000", status: "Active" }
    ]);
  };

  return (
    <PayoutLayout>
      {/* 🚨 CUSTOM ERROR POPUP */}
      {showError && (
        <div className="fixed top-5 right-5 z-[1000] animate-in slide-in-from-top-10 fade-in duration-300">
          <div className="bg-[#e11d48] text-white p-6 rounded-2xl shadow-2xl flex items-center gap-10 min-w-[320px] relative overflow-hidden">
            <div className="space-y-1">
              <h4 className="text-[18px] font-bold tracking-tight">Error</h4>
              <p className="text-[14px] font-medium opacity-95">Please Enter Client Code or Script Name</p>
            </div>
            <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center relative">
              <div className="w-6 h-[2px] bg-white rotate-45 absolute"></div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-10">
          <div className="bg-[#f8f9fa] py-6 px-8 rounded-2xl border border-gray-100">
              <div className="text-gray-700 font-medium text-xs ml-1 mb-2">Search By Client</div>
              <div className="flex items-center gap-6">
                  <div className="relative flex-1 max-w-[320px] group">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#27ae60] transition-colors" size={18} />
                      <input 
                          type="text" 
                          placeholder="Search client code" 
                          value={clientCode}
                          onChange={(e) => setClientCode(e.target.value)}
                          className="w-full h-[52px] border border-gray-200 rounded-full pl-12 pr-6 text-[14px] bg-white outline-none focus:border-[#27ae60] transition-all shadow-sm" 
                      />
                  </div>
                      <button 
                        onClick={handleSearch}
                        className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[52px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2"
                      >
                          <span>SEARCH</span>
                          <span className="text-[18px]">›</span>
                      </button>
              </div>
          </div>

          {results && (
            <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm animate-in fade-in slide-in-from-top-4 duration-300">
              <table className="w-full text-left text-[13px] border-collapse">
                  <thead className="bg-[#34b350] text-white">
                      <tr>
                          {["Date", "Client Code", "Client Name", "Bank", "Amount", "Status"].map((h) => (
                              <th key={h} className="px-4 py-4 font-bold">{h}</th>
                          ))}
                      </tr>
                  </thead>
                  <tbody>
                      {results.map((row, i) => (
                        <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-4">{row.date}</td>
                            <td className="px-4 py-4">{row.code}</td>
                            <td className="px-4 py-4">{row.name}</td>
                            <td className="px-4 py-4">{row.bank}</td>
                            <td className="px-4 py-4 font-bold">{row.amount}</td>
                            <td className="px-4 py-4">
                                <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-[10px] font-bold uppercase">{row.status}</span>
                            </td>
                        </tr>
                      ))}
                  </tbody>
              </table>
            </div>
          )}
      </div>
    </PayoutLayout>
  );
};




export default Payout;
