import React from "react";

const SubNavigation = ({ activeTab }) => {
  const tabs = [
    "Trial Balance",
    "Reports",
    "Statements",
    "Compliance",
    "Dashboard"
  ];

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="px-6 py-0 max-w-[1600px] mx-auto">
        <div className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              style={{
                fontFamily: 'futura, sans-serif',
                fontSize: '16px',
                fontWeight: activeTab === tab ? '600' : '500',
                color: '#434343',
                padding: '16px 8px',
                borderBottom: activeTab === tab ? '2px solid #1EB04C' : 'none',
                transition: 'all 0.2s ease'
              }}
              className="hover:text-[#1EB04C]"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubNavigation;
