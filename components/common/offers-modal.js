'use client';

import { useDispatch, useSelector } from 'react-redux';
import { setOffersModalOpen } from '@/lib/features/checkout-slice';
import { Gift, Percent, Clock, Star } from 'lucide-react';

const OffersModal = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.checkout.isOffersModalOpen);

  const handleClose = () => {
    dispatch(setOffersModalOpen(false));
  };

  const offers = [
    {
      id: 1,
      title: "Welcome Bonus",
      description: "Get 20% off on your first payment",
      discount: "20% OFF",
      validUntil: "Valid till Dec 31, 2024",
      icon: <Gift className="offer-icon" />,
      color: "bg-green-100 text-green-600"
    },
    {
      id: 2,
      title: "Flash Sale",
      description: "Limited time offer - save on all transactions",
      discount: "15% OFF",
      validUntil: "Valid for next 24 hours",
      icon: <Percent className="offer-icon" />,
      color: "bg-red-100 text-red-600"
    },
    {
      id: 3,
      title: "Loyalty Points",
      description: "Earn double points on weekend payments",
      discount: "2X POINTS",
      validUntil: "Every weekend",
      icon: <Star className="offer-icon" />,
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: 4,
      title: "Early Bird",
      description: "Special discount for morning transactions",
      discount: "10% OFF",
      validUntil: "6 AM - 9 AM daily",
      icon: <Clock className="offer-icon" />,
      color: "bg-orange-100 text-orange-600"
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Exclusive Offers</h2>
          <button className="modal-close" onClick={handleClose}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="offers-header">
            <Gift className="offers-main-icon" />
            <p className="offers-description">
              Discover amazing deals and discounts on your payments
            </p>
          </div>

          <div className="offers-list">
            {offers.map((offer) => (
              <div key={offer.id} className="offer-card">
                <div className="offer-header">
                  <div className={`offer-icon-container ${offer.color}`}>
                    {offer.icon}
                  </div>
                  <div className="offer-content">
                    <h3 className="offer-title">{offer.title}</h3>
                    <p className="offer-description-text">{offer.description}</p>
                  </div>
                </div>
                <div className="offer-footer">
                  <div className="offer-discount">{offer.discount}</div>
                  <div className="offer-validity">{offer.validUntil}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="offers-footer">
            <p>
              Don&apos;t miss out on these limited-time offers!{' '}
              <a href="#" className="offers-link">View all offers</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffersModal;
