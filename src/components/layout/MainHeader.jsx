import React from 'react';

const UserIcon = () => (
  <i className="fas fa-user-circle text-xl"></i>
);

const MainHeader = () => {
  const menuItems = [
    { name: 'Dashboard', active: false },
    { name: 'Reports', active: true },
    { name: 'Account Opening', active: false },
    { name: 'Download', active: false },
    { name: 'Research Call', active: false },
    { name: 'Deal Slip', active: false },
    { name: 'Third Party', active: false },
    { name: 'Contests', active: false },
    { name: 'Portfolio', beta: true },
    { name: 'Click To Call', active: false },
    { name: 'Payout', active: false },
  ];

  return (
    <header className="bg-[#34b350] h-16 flex items-center px-6 text-white sticky top-0 z-[100] shadow-md">
      <div className="flex items-center gap-8 w-full max-w-[1600px] mx-auto">
        <div className="flex flex-col leading-none">
          <span className="text-2xl font-black tracking-tighter">ArihantCapital</span>
          <span className="text-[8px] uppercase tracking-[2px] opacity-80 pl-0.5">Generating Wealth</span>
        </div>
        <nav className="flex items-center gap-6 text-[12px] font-bold overflow-x-auto no-scrollbar ml-6">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className={`relative cursor-pointer transition-all hover:opacity-100 whitespace-nowrap ${
                item.active ? 'opacity-100 border-b-2 border-white pb-1' : 'opacity-80'
              }`}
            >
              {item.name}
              {item.beta && (
                <span className="ml-1 bg-red-600 text-[8px] px-1 rounded-sm text-white font-black">
                  BETA
                </span>
              )}
            </div>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-all">
            <UserIcon />
          </div>
        </div>
      </div>
    </header>
  );
};

export default MainHeader;