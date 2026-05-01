import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Reports', path: '/transaction' },
    { name: 'Account Opening', path: '/account-opening' },
    { name: 'Download', path: '/download' },
    { name: 'Research Call', path: '/researchcall' },
    { name: 'Deal Slip', path: '/dealslip' },
    { name: 'Third Party', path: '/third-party' },
    { name: 'Contests', path: '/contests' },
    { name: 'Portfolio', path: '/ProfileBeta', beta: true },
    { name: 'Click To Call', path: '/clicktocall' },
    { name: 'Payout', path: '/payout' },
  ];

  const reportPaths = [
    '/reports', '/transaction', '/brokerage-report', '/trial-balance',
    '/ledger', '/general-ledger', '/client-mis', '/contract-note',
    '/auditor-portal', '/rms', '/mobile-login', '/mtf-setoff', '/mtf-report',
    '/ipo-report', '/performance-report', '/reactivation-report', '/sampark-report',
    '/open-position', '/holding-report', '/global-position', '/fo-global-position',
    '/capital-brokerage', '/third-party-brokerage', '/research-brokerage',
    '/rms-client-cash', '/rms-client-fno', '/rms-overall-cash',
    '/rms-overall-fno', '/rms-real-time',
  ];

  const isActive = (path) => {
    if (path === '/reports') {
      return reportPaths.includes(location.pathname);
    }
    return location.pathname === path;
  };

  return (
    <header className="bg-[#34b350] h-16 flex items-center px-6 text-white sticky top-0 z-[100] shadow-md">
      <div className="flex items-center gap-8 w-full max-w-[1600px] mx-auto">

        {/* Logo */}
        <div
          className="flex flex-col leading-none cursor-pointer shrink-0"
          onClick={() => navigate('/dashboard')}
        >
          <span className="text-2xl font-black tracking-tighter">ArihantCapital</span>
          <span className="text-[8px] uppercase tracking-[2px] opacity-80 pl-0.5">Generating Wealth</span>
        </div>

        {/* Nav Items */}
        <nav className="flex items-center gap-10 text-[12px] font-bold overflow-x-auto no-scrollbar ml-6">
          {menuItems.map((item) => (
            <div
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`relative cursor-pointer transition-all hover:opacity-100 whitespace-nowrap pb-1 ${isActive(item.path)
                ? 'opacity-100 border-b-2 border-white'
                : 'opacity-80 hover:border-b-2 hover:border-white/60'
                }`}
            >
              {item.name}
              {item.beta && (
                <span className="ml-1 text-[8px] bg-yellow-400 text-black px-1 py-0.5 rounded font-bold uppercase">
                  Beta
                </span>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
