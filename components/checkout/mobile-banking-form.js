'use client';

export default function MobileBankingForm() {
  const mfsOptions = [
    { id: 'bkash', name: 'bKash', icon: '💳' },
    { id: 'nagad', name: 'Nagad', icon: '💳' },
    { id: 'upay', name: 'Upay', icon: '💳' },
    { id: 'rocket', name: 'Rocket', icon: '💳' },
    { id: 'mcash', name: 'mCash', icon: '💳' },
    { id: 'surecash', name: 'SureCash', icon: '💳' }
  ];

  return (
    <div className="mfs-options">
      {mfsOptions.map((option) => (
        <button key={option.id} className="mfs-option">
          <span className="mfs-icon">{option.icon}</span>
          <span className="mfs-name">{option.name}</span>
        </button>
      ))}
    </div>
  );
}