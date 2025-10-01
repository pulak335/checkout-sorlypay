'use client';

import { useState } from 'react';
import Image from 'next/image';

const CardPaymentForm = () => {
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolderName: '',
    saveCard: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Payment submitted:', formData);
  };

  return (
    <div className="container">
      <div className="card-icons">
        <Image src="/visa.svg" alt="Visa" width={40} height={24} />
        <Image src="/mastercard.svg" alt="Mastercard" width={40} height={24} />
        <Image src="/amex.svg" alt="American Express" width={40} height={24} />
        <span className="icon-text">Other Cards</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Enter Card Number"
            className="input-field"
            value={formData.cardNumber}
            onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
          />
          <p className="input-hint">First digit is 37 or 4 or 5 and rest digits are 1</p>
        </div>

        <div className="input-row">
          <div className="form-group">
            <input
              type="text"
              placeholder="MM/YY"
              className="input-field"
              value={formData.expiryDate}
              onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
            />
          </div>
          <div className="form-group cvv-field">
            <input
              type="text"
              placeholder="CVC/CVV"
              className="input-field"
              value={formData.cvv}
              onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
            />
            <div className="cvv-icon">
              <Image src="/cvv-icon.svg" alt="CVV" width={24} height={24} />
            </div>
          </div>
        </div>

        <div className="form-group">
          <input
            type="text"
            placeholder="Card Holder Name"
            className="input-field"
            value={formData.cardHolderName}
            onChange={(e) => setFormData({ ...formData, cardHolderName: e.target.value })}
          />
        </div>
      </form>
    </div>
  );
};

export default CardPaymentForm;