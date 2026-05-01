import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const ThirdPartyHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { name: 'Algo Brokerage', path: '/algo-brokerage' },
    { name: 'Mutual Fund', path: '/mutual-fund' },
    { name: 'Rejection', path: '/rejection' },
    { name: 'Mandate', path: '/mandate' },
    { name: 'Product Deck', path: '/product-deck' },
    { name: 'MF Structure & Brokerage', path: '/mf-structure' },
    { name: 'Wealth Basket', path: '/wealth-basket' },
    { name: 'SIP Revenue Calculator', path: '/sip-calculator' },
    { name: 'Bond Report', path: '/bond-report' },
  ];

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e5e7eb',
      width: '100%',
      padding: '0 40px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
      position: 'relative',
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1600px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0px'
      }}>
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <div
              key={tab.name}
              onClick={() => navigate(tab.path)}
              className="group"
              style={{
                padding: '16px 20px',
                cursor: 'pointer',
                position: 'relative',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <span style={{
                fontSize: '16px',
                fontWeight: isActive ? '600' : '500',
                color: '#434343',
                fontFamily: 'futura, sans-serif',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}>
                {tab.name}
              </span>
              
              {/* Premium Green Underline */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: '20px',
                right: '20px',
                height: '3px',
                backgroundColor: '#27ae60',
                borderRadius: '100px',
                transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: isActive ? '0 1px 4px rgba(39, 174, 96, 0.3)' : 'none'
              }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ThirdPartyHeader;
