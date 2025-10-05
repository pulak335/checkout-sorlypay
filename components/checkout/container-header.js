'use client';

import { useDispatch, useSelector } from 'react-redux';
import { setActiveTab, setLoginModalOpen, setOffersModalOpen, setFaqModalOpen, setSupportModalOpen } from '@/lib/features/checkout-slice';

export default function ContainerHeader() {
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.checkout.activeTab);

  const handleTabClick = (tab) => {
    dispatch(setActiveTab(tab));
  };

  return (
    <div className="container-header">
      <div className="header-content">
        <div className="logo">PayEase</div>
        <nav className="nav-items">
          <button className="nav-item" onClick={() => dispatch(setSupportModalOpen(true))}>
            <svg xmlns="http://www.w3.org/2000/svg" className="nav-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <span>Support</span>
          </button>
          <button className="nav-item" onClick={() => dispatch(setFaqModalOpen(true))}>
            <svg xmlns="http://www.w3.org/2000/svg" className="nav-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <span>FAQ</span>
          </button>
          <button className="nav-item" onClick={() => dispatch(setOffersModalOpen(true))}>
            <svg xmlns="http://www.w3.org/2000/svg" className="nav-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.91 8.84 8.56 2.23a1.93 1.93 0 0 0-1.81 0L3.1 4.13a2.12 2.12 0 0 0-.05 3.69l12.22 6.93a2 2 0 0 0 1.94 0L21 12.51a2.12 2.12 0 0 0-.09-3.67Z"></path>
              <path d="m3.09 8.84 12.35-6.61a1.93 1.93 0 0 1 1.81 0l3.65 1.9a2.12 2.12 0 0 1 .1 3.69L8.73 14.75a2 2 0 0 1-1.94 0L3 12.51a2.12 2.12 0 0 1 .09-3.67Z"></path>
            </svg>
            <span>Offers</span>
          </button>
          <button className="nav-item" onClick={() => dispatch(setLoginModalOpen(true))}>
            <svg xmlns="http://www.w3.org/2000/svg" className="nav-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span>Login</span>
          </button>
        </nav>
      </div>
      <div className="payment-tabs">
        <button 
          className={`payment-tab ${activeTab === 'card' ? 'payment-tab-active' : ''}`}
          onClick={() => handleTabClick('card')}
        >
          <span>CARDS</span>
          {activeTab === 'card' && <div className="tab-indicator"></div>}
        </button>
        <button 
          className={`payment-tab ${activeTab === 'mobile' ? 'payment-tab-active' : ''}`}
          onClick={() => handleTabClick('mobile')}
        >
          <span>MOBILE BANKING</span>
          {activeTab === 'mobile' && <div className="tab-indicator"></div>}
        </button>
        <button 
          className={`payment-tab ${activeTab === 'net' ? 'payment-tab-active' : ''}`}
          onClick={() => handleTabClick('net')}
        >
          <span>NET BANKING</span>
          {activeTab === 'net' && <div className="tab-indicator"></div>}
        </button>
      </div>
    </div>
  );
}