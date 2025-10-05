'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFaqModalOpen } from '@/lib/features/checkout-slice';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const FAQModal = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.checkout.isFaqModalOpen);
  const [openItems, setOpenItems] = useState({});

  const handleClose = () => {
    dispatch(setFaqModalOpen(false));
    setOpenItems({});
  };

  const toggleItem = (id) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const faqItems = [
    {
      id: 1,
      question: "How do I make a payment?",
      answer: "You can make payments using credit/debit cards, mobile banking, or net banking. Simply select your preferred payment method from the tabs above and follow the on-screen instructions."
    },
    {
      id: 2,
      question: "Is my payment information secure?",
      answer: "Yes, we use industry-standard encryption and security measures to protect your payment information. All transactions are processed through secure payment gateways."
    },
    {
      id: 3,
      question: "What payment methods do you accept?",
      answer: "We accept all major credit and debit cards (Visa, MasterCard, American Express), mobile banking payments, and net banking from all major banks."
    },
    {
      id: 4,
      question: "Can I save my card details for future payments?",
      answer: "Yes, you can choose to save your card details securely for faster future payments. Your information is encrypted and stored safely."
    },
    {
      id: 5,
      question: "How long does it take for a payment to process?",
      answer: "Most payments are processed instantly. However, some transactions may take a few minutes to reflect in your account depending on your bank."
    },
    {
      id: 6,
      question: "What should I do if my payment fails?",
      answer: "If your payment fails, please check your card details, account balance, and internet connection. You can also try using a different payment method or contact your bank."
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Frequently Asked Questions</h2>
          <button className="modal-close" onClick={handleClose}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="faq-header">
            <HelpCircle className="faq-main-icon" />
            <p className="faq-description">
              Find answers to common questions about our payment system
            </p>
          </div>

          <div className="faq-list">
            {faqItems.map((item) => (
              <div key={item.id} className="faq-item">
                <button
                  className="faq-question"
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="faq-question-text">{item.question}</span>
                  {openItems[item.id] ? (
                    <ChevronUp className="faq-icon" />
                  ) : (
                    <ChevronDown className="faq-icon" />
                  )}
                </button>
                {openItems[item.id] && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="faq-footer">
            <p>
              Still have questions?{' '}
              <a href="#" className="faq-link">Contact our support team</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQModal;
