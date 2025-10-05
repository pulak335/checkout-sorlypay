'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLoginModalOpen } from '@/lib/features/checkout-slice';
import { Phone } from 'lucide-react';

const LoginModal = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.checkout.isLoginModalOpen);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleClose = () => {
    dispatch(setLoginModalOpen(false));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phoneNumber.trim()) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert(`OTP sent to ${phoneNumber}`);
      handleClose();
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Login with Phone Number</h2>
          <button className="modal-close" onClick={handleClose}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="login-icon-container">
            <Phone className="login-icon" />
          </div>

          <p className="login-description">
            Enter your phone number to receive an OTP for secure login
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone Number
              </label>
              <div className="phone-input-container">
                <span className="country-code">+880</span>
                <input
                  type="tel"
                  id="phone"
                  className="phone-input"
                  placeholder="Enter your phone number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  maxLength="10"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={isLoading || !phoneNumber.trim()}
            >
              {isLoading ? 'Sending OTP...' : 'Verify Me'}
            </button>
          </form>

          <div className="login-footer">
            <p>
              By continuing, you agree to our{' '}
              <a href="#" className="link">Terms of Service</a> and{' '}
              <a href="#" className="link">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
