import React, { useState } from "react";

const ModificationStatus = () => {
    const [subTab, setSubTab] = useState("Rekyc Modification");

    const tabs = [
        "KRA & UCC Status", "Hold KRA Status", "Modification Status",
        "Physical Account Opening", "Nominee Pending", "Contact Details",
        "Rekyc TAT", "EKYC TAT", "Reactivation TAT"
    ];

    const rekycData = [
        { code: "206400028", pan: "XXXXXXXXX", name: "VIVEK SHAH", type: "Segment", date: "17/Feb/2026", status: "Updated" },
        { code: "206400023", pan: "XXXXXXXXX", name: "DHRUVIK BHAVESHKUMAR SHAH", type: "Segment", date: "23/Nov/2023", status: "Updated" }
    ];

    return (
        <div className="min-h-screen bg-[#f6f6f6] font-sans">
            {/* 🟢 TOP NAVBAR */}
            <div className="bg-[#34b350] px-8 h-[64px] flex items-center justify-between sticky top-0 z-[100] shadow-md text-white text-[13px] font-bold">
                <div className="flex items-center gap-12">
                    <div className="font-black text-2xl tracking-tighter cursor-pointer">ArihantCapital</div>
                    <nav className="flex items-center gap-6 opacity-95">
                        <span>Dashboard</span>
                        <span className="border-b-2 border-white pb-1">Reports</span>
                        <span>Account Opening</span>
                        <span>Download</span>
                        <span>Research Call</span>
                        <span>Deal Slip</span>
                        <span>Third Party</span>
                        <span>Contests</span>
                        <span>Portfolio</span>
                        <span>Click To Call</span>
                        <span>Payout</span>
                    </nav>
                </div>
            </div>

            {/* 📑 SECONDARY TABS */}
            <div className="bg-white border-b border-gray-100 px-[40px] pt-[24px]">
                <div className="flex flex-wrap gap-x-[35px] gap-y-4 mb-4">
                    {tabs.map((tab) => (
                        <div key={tab} className={`text-[15px] font-bold cursor-pointer relative pb-3 tracking-tighter ${tab === "Modification Status" ? "text-gray-900 after:content-[''] after:absolute after:bottom-[-1px] after:left-0 after:w-full after:h-[4px] after:bg-[#34b350]" : "text-gray-400"}`}>
                            {tab}
                        </div>
                    ))}
                </div>
            </div>

            {/* 🖥 CONTENT AREA */}
            <div className="px-[40px] py-[30px] min-h-[600px] bg-white">
                <div className="space-y-8">
                    {/* SUB-TABS */}
                    <div className="flex gap-x-12 border-b border-gray-200">
                        {["Physical Modification", "Rekyc Modification"].map(t => (
                            <button
                                key={t}
                                onClick={() => setSubTab(t)}
                                className={`text-[16px] font-bold relative pb-2 transition-colors tracking-tighter ${subTab === t ? "text-gray-900 after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[3px] after:bg-[#34b350]" : "text-gray-400 hover:text-gray-600"}`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    {/* CONTENT AREA INNER */}
                    <div className="space-y-6">
                        <div className="text-[14px] text-gray-500 font-normal">Search results({subTab === "Rekyc Modification" ? "2" : "0"})</div>

                        <div className="flex items-center gap-6">
                            <div className="relative w-[340px]">
                                <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                <input
                                    type="text"
                                    placeholder="Search client code"
                                    className="w-full h-[52px] border border-gray-200 rounded-full pl-12 pr-6 text-[14px] bg-white outline-none focus:border-[#34b350] transition-all"
                                />
                            </div>
                            <button className="bg-[#27ae60] hover:bg-[#219150] text-white px-10 h-[52px] rounded-full font-bold text-[14px] transition-all shadow-md flex items-center justify-center gap-2">
                                <span>APPLY</span>
                                <span className="text-[18px]">›</span>
                            </button>
                        </div>

                        <div className="bg-white border border-gray-100 overflow-hidden shadow-sm rounded-lg" style={{ fontFamily: 'futura, sans-serif' }}>
                            <table className="w-full text-left">
                                <thead style={{ backgroundColor: '#27ae60' }} className="text-white">
                                    <tr>
                                        {(subTab === "Rekyc Modification"
                                            ? ["Clientcode", "PAN", "Client Name", "Type", "Date", "Status", "Admin Date"]
                                            : ["Client Code", "Client Name", "PAN", "Date", "Branch Code", "Request Type", "Status", "Remark"]
                                        ).map(h => (
                                            <th key={h} className="px-4 py-3 text-[13px] font-bold tracking-wider whitespace-nowrap">
                                                <div className="flex items-center gap-1">
                                                    {h}
                                                    <div className="flex flex-col text-[8px] opacity-60">
                                                        <span>▲</span>
                                                        <span className="-mt-1">▼</span>
                                                    </div>
                                                </div>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {subTab === "Rekyc Modification" ? (
                                        rekycData.map((d, i) => (
                                            <tr key={i} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${i % 2 === 1 ? 'bg-gray-50/50' : 'bg-white'}`}>
                                                <td className="px-4 py-3.5 text-[14px] text-[#434343] font-medium">{d.code}</td>
                                                <td className="px-4 py-3.5 text-[14px] text-[#434343] font-medium">XXXXXXXXX</td>
                                                <td className="px-4 py-3.5 text-[14px] text-[#434343]">{d.name}</td>
                                                <td className="px-4 py-3.5 text-[14px] text-[#434343]">{d.type}</td>
                                                <td className="px-4 py-3.5 text-[14px] text-[#434343]">{d.date}</td>
                                                <td className="px-4 py-3.5">
                                                    <span className="bg-[#27ae60] text-white text-[10px] px-3 py-1 rounded font-bold">{d.status}</span>
                                                </td>
                                                <td className="px-4 py-3.5 text-gray-400 font-bold">—</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="8" className="px-4 py-16 text-gray-500 text-center font-medium text-[15px]">No data to display</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                            <div className="px-6 py-4 bg-gray-50/10 text-gray-400 font-medium border-t border-gray-100 text-[12px]">
                                {subTab === "Rekyc Modification" ? "2" : "0"} total records
                            </div>
                        </div>

                        {/* BOTTOM LEGEND */}
                        <div className="pt-20 pb-10 text-center text-[14px] text-gray-600 font-normal">
                            What we mean when we say - <span className="font-bold">(Z)</span>: Zone, <span className="font-bold">(R)</span>: Region, <span className="font-bold">(Br)</span>: Branch, <span className="font-bold">(AP)</span>: Authorized Person/Sub Broker
                        </div>
                    </div>
                </div>
            </div>

            {/* 📦 FOOTER PRODUCT SECTION */}
            <div className="px-[40px] pb-16">
                <div className="bg-white border border-gray-100 rounded-2xl p-12 shadow-sm">
                    <div className="text-2xl font-black text-gray-800 mb-10 pb-4 border-b border-gray-50 uppercase tracking-tighter">Arihant Product</div>
                    <div className="flex flex-wrap justify-between gap-8 text-[#34b350] font-black text-[14px]">
                        {["Official Website", "Demat your MF Units", "Insta Options", "Trade Bridge", "Value Stocks", "Stock Stack"].map(p => (
                            <a key={p} href="#" className="hover:scale-105 transition-transform">{p}</a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModificationStatus;
