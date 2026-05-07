import React, { useState } from "react";
import PayoutLayout from "./PayoutLayout";

export default function Payout() {
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);

    // Sample client data
    const clientData = [
        { code: "AP2190001", name: "SURAJ SUNIL RAJOLE", amount: "₹5,000", status: "Pending" },
        { code: "AP2190002", name: "AMIT KUMAR SINGH", amount: "₹10,000", status: "Completed" },
        { code: "AP2190003", name: "KINAZ MUSHTAQUE SHAIKH", amount: "₹7,500", status: "Pending" },
        { code: "AP2100005", name: "PRIYA SHARMA", amount: "₹12,000", status: "Completed" },
        { code: "AP2100006", name: "RAJESH KUMAR", amount: "₹3,500", status: "Pending" },
    ];

    const handleSearch = () => {
        if (searchQuery.trim() === "") {
            setSearchResults([]);
            setHasSearched(true);
            return;
        }

        const results = clientData.filter(
            (client) =>
                client.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                client.name.toLowerCase().includes(searchQuery.toLowerCase())
        );

        setSearchResults(results);
        setHasSearched(true);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <PayoutLayout>
            <div className="w-full max-w-4xl mx-auto" style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
                {/* SEARCH SECTION */}
                <div className="bg-gray-100 rounded-lg p-8 mb-8">
                    <div className="mb-6">
                        <label className="block text-sm font-normal text-gray-700 mb-4">Search By Client</label>
                        <div className="flex gap-3">
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    placeholder="Search client code"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-full text-sm font-normal outline-none focus:border-[#34b350] focus:ring-1 focus:ring-[#34b350]"
                                />
                                <svg
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </div>
                            <button
                                onClick={handleSearch}
                                className="px-8 py-3 bg-[#34b350] text-white font-normal text-sm rounded-full hover:bg-[#2e9d45] transition shadow-md hover:shadow-lg"
                            >
                                SEARCH →
                            </button>
                        </div>
                    </div>
                </div>

                {/* SEARCH RESULTS */}
                {hasSearched && (
                    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                        {searchResults.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50 border-b border-gray-200">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-normal text-gray-600 uppercase tracking-wider">Client Code</th>
                                            <th className="px-6 py-4 text-left text-xs font-normal text-gray-600 uppercase tracking-wider">Client Name</th>
                                            <th className="px-6 py-4 text-left text-xs font-normal text-gray-600 uppercase tracking-wider">Amount</th>
                                            <th className="px-6 py-4 text-left text-xs font-normal text-gray-600 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-4 text-left text-xs font-normal text-gray-600 uppercase tracking-wider">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {searchResults.map((result, index) => (
                                            <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition">
                                                <td className="px-6 py-4 text-sm font-normal text-gray-900">{result.code}</td>
                                                <td className="px-6 py-4 text-sm font-normal text-gray-900">{result.name}</td>
                                                <td className="px-6 py-4 text-sm font-normal text-gray-900">{result.amount}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-normal ${
                                                        result.status === "Completed"
                                                            ? "bg-green-100 text-green-800"
                                                            : "bg-yellow-100 text-yellow-800"
                                                    }`}>
                                                        {result.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <button className="text-[#34b350] hover:text-[#2e9d45] font-normal text-sm transition">
                                                        View Details →
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <div className="text-gray-400 font-normal text-sm">
                                    {searchQuery.trim() === "" 
                                        ? "Enter a client code to search" 
                                        : "No results found for your search"}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </PayoutLayout>
    );
}
