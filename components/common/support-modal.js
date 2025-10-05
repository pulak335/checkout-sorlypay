'use client';

import { useDispatch, useSelector } from 'react-redux';
import { setSupportModalOpen } from '@/lib/features/checkout-slice';
import { MessageCircle, Phone, Mail, Clock, ExternalLink } from 'lucide-react';

const SupportModal = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.checkout.isSupportModalOpen);

  const handleClose = () => {
    dispatch(setSupportModalOpen(false));
  };

  const supportOptions = [
    {
      id: 1,
      title: "Live Chat",
      description: "Get instant help from our support team",
      availability: "Available 24/7",
      action: "Start Chat",
      icon: <MessageCircle className="support-icon" />,
      color: "bg-green-100 text-green-600",
      available: true
    },
    {
      id: 2,
      title: "Phone Support",
      description: "Speak directly with our customer service",
      availability: "Mon-Fri, 9 AM - 6 PM",
      action: "Call Now",
      icon: <Phone className="support-icon" />,
      color: "bg-blue-100 text-blue-600",
      available: true
    },
    {
      id: 3,
      title: "Email Support",
      description: "Send us a detailed message",
      availability: "Response within 24 hours",
      action: "Send Email",
      icon: <Mail className="support-icon" />,
      color: "bg-purple-100 text-purple-600",
      available: true
    },
    {
      id: 4,
      title: "Help Center",
      description: "Browse our comprehensive knowledge base",
      availability: "Self-service available",
      action: "Visit Help Center",
      icon: <ExternalLink className="support-icon" />,
      color: "bg-orange-100 text-orange-600",
      available: true
    }
  ];

  const handleSupportAction = (option) => {
    // Simulate different actions based on support option
    switch (option.title) {
      case "Live Chat":
        alert("Opening live chat... (This would open a chat widget in a real app)");
        break;
      case "Phone Support":
        window.open("tel:+1-800-PAYEASE", "_self");
        break;
      case "Email Support":
        window.open("mailto:support@payease.com?subject=Support Request", "_self");
        break;
      case "Help Center":
        window.open("https://help.payease.com", "_blank");
        break;
      default:
        break;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Customer Support</h2>
          <button className="modal-close" onClick={handleClose}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="support-header">
            <MessageCircle className="support-main-icon" />
            <p className="support-description">
              We&apos;re here to help! Choose your preferred way to get support.
            </p>
          </div>

          <div className="support-options">
            {supportOptions.map((option) => (
              <div key={option.id} className="support-card">
                <div className="support-header-row">
                  <div className={`support-icon-container ${option.color}`}>
                    {option.icon}
                  </div>
                  <div className="support-content">
                    <h3 className="support-title">{option.title}</h3>
                    <p className="support-description-text">{option.description}</p>
                  </div>
                </div>
                <div className="support-footer-row">
                  <div className="support-availability">
                    <Clock className="availability-icon" />
                    <span>{option.availability}</span>
                  </div>
                  <button
                    className={`support-btn ${option.available ? 'support-btn-primary' : 'support-btn-disabled'}`}
                    onClick={() => handleSupportAction(option)}
                    disabled={!option.available}
                  >
                    {option.action}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="support-footer">
            <p>
              Need urgent help?{' '}
              <a href="tel:+1-800-PAYEASE" className="support-emergency-link">
                Call Emergency Support: +1-800-PAYEASE
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportModal;
