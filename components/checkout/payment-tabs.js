'use client';

import { useState } from 'react';

const PaymentTabs = () => {
  const [activeTab, setActiveTab] = useState('CARDS');

  const tabs = ['CARDS', 'MOBILE BANKING', 'NET BANKING'];

  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`tab ${activeTab === tab ? 'tab-active' : 'tab-inactive'}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default PaymentTabs;