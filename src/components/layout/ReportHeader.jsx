import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const ReportHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Main reports list
  const reports = [
    { name: 'Transaction', path: '/holding-report' },
    { name: 'Brokerage', path: '/brokerage-report' },
    { name: 'Trial Balance', path: '/trial-balance' },
    { name: 'Ledger', path: '/ledger' },
    { name: 'Client MIS', path: '/client-mis' },
    { name: 'Contract Note', path: '/contract-note' },
    { name: 'Auditor Portal', path: '/auditor-portal' },
    { name: 'RMS', path: '/rms' },
    { name: 'Mobile Login', path: '/mobile-login' },
    { name: 'MTF SetOff', path: '/mtf-setoff' },
    { name: 'IPO Report', path: '/ipo-report' },
    { name: 'Performance Report', path: '/performance-report' },
    { name: 'Reactivation Report', path: '/reactivation-report' },
    { name: 'Sampark Report', path: '/sampark-report' },
  ];

  // Sub-tabs for Transaction
  const transactionSubTabs = [
    { name: 'Holding Report', path: '/holding-report' },
    { name: 'Open Position', path: '/open-position' },
    { name: 'Global Position', path: '/global-position' },
    { name: 'FO Global Position', path: '/fo-global-position' },
  ];

  // Sub-tabs for Brokerage
  const brokerageSubTabs = [
    { name: 'Capital Brokerage', path: '/capital-brokerage' },
    { name: 'Third Party Brokerage', path: '/third-party-brokerage' },
    { name: 'Research Brokerage', path: '/research-brokerage' },
  ];

  // Sub-tabs for MTF
  const mtfSubTabs = [
    { name: 'MTF SetOff', path: '/mtf-setoff' },
    { name: 'MTF Report', path: '/mtf-report' },
  ];

  // Sub-tabs for Ledger
  const ledgerSubTabs = [
    { name: 'Normal Ledger', path: '/ledger' },
    { name: 'General Ledger', path: '/general-ledger' },
  ];

  // Sub-tabs for RMS
  const rmsSubTabs = [
    { name: 'Combine Peak Margin Report', path: '/rms' },
    { name: 'Client Position Cash', path: '/rms-client-cash' },
    { name: 'Client Position FNO', path: '/rms-client-fno' },
    { name: 'Over All Cash Report', path: '/rms-overall-cash' },
    { name: 'Over All FNO Report', path: '/rms-overall-fno' },
    { name: 'Real Time Margin', path: '/rms-real-time' },
  ];

  // Determine which sub-tabs to show
  const isTransactionPage = location.pathname === '/transaction' || 
                            transactionSubTabs.some(tab => tab.path === location.pathname);
  
  const isBrokeragePage = location.pathname === '/brokerage-report' || 
                          brokerageSubTabs.some(tab => tab.path === location.pathname);

  const isMTFPage = location.pathname === '/mtf-setoff' || 
                    location.pathname === '/mtf-report' ||
                    mtfSubTabs.some(tab => tab.path === location.pathname);

  const isLedgerPage = location.pathname === '/ledger' || 
                       location.pathname === '/general-ledger' ||
                       ledgerSubTabs.some(tab => tab.path === location.pathname);

  const isRMSPage = rmsSubTabs.some(tab => tab.path === location.pathname);

  const activeSubTabs = isTransactionPage ? transactionSubTabs : 
                        isBrokeragePage ? brokerageSubTabs : 
                        isMTFPage ? mtfSubTabs : 
                        isLedgerPage ? ledgerSubTabs :
                        isRMSPage ? rmsSubTabs : null;

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #dddddd',
      width: '100%',
      padding: '0 40px 10px 40px',
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
      position: 'relative',
      zIndex: 1000,
      marginBottom: '8px'
    }}>
      <div style={{
        maxWidth: '1600px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Main Row */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'flex-start',
          alignItems: 'center',
          padding: '10px 0',
          columnGap: '0px',
          rowGap: '16px'
        }}>
          {reports.map(tab => {
            const isActive = location.pathname === tab.path;
            return (
              <div
                key={tab.name}
                onClick={() => navigate(tab.path)}
                style={{
                  cursor: 'pointer',
                  padding: '12px 16px',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease'
                }}
                className="group"
              >
                <span style={{
                  fontSize: '16px',
                  fontWeight: isActive ? '600' : '500',
                  color: isActive ? '#10b981' : '#434343',
                  fontFamily: 'futura, sans-serif',
                }} className="group-hover:text-[#10b981]">
                  {tab.name}
                </span>
                
                {/* Active Underline */}
                {isActive && (
                  <div style={{
                    position: 'absolute',
                    bottom: '0',
                    left: '16px',
                    right: '16px',
                    height: '3px',
                    backgroundColor: '#10b981',
                    borderRadius: '9999px'
                  }} />
                )}
                
                {/* Hover Underline */}
                {!isActive && (
                  <div 
                    className="absolute bottom-0 left-1/2 w-0 h-[3px] bg-[#10b981] rounded-full transition-all duration-300 group-hover:w-[calc(100%-32px)] group-hover:left-[16px]" 
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Sub Row */}
        {activeSubTabs && (
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'flex-start',
            columnGap: '30px',
            rowGap: '10px',
            alignItems: 'center',
            padding: '12px 16px',
            margin: '0 0 16px 0',
            borderTop: '1px solid #f3f4f6'
          }}>
            {activeSubTabs.map(tab => {
              const isActive = location.pathname === tab.path;
              return (
                <div
                  key={tab.name}
                  onClick={() => navigate(tab.path)}
                  style={{
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: isActive ? '700' : '500',
                    color: isActive ? '#10b981' : '#434343',
                    fontFamily: 'futura, sans-serif',
                    position: 'relative',
                    paddingBottom: '2px',
                    borderBottom: isActive ? '2px solid #10b981' : '2px solid transparent'
                  }}
                >
                  {tab.name}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportHeader;

