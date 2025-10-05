'use client';

import { useSelector } from 'react-redux';
import CardPaymentForm from '@/components/checkout/card-payment-form';
import MobileBankingForm from '@/components/checkout/mobile-banking-form';
import ContainerHeader from '@/components/checkout/container-header';
import LoginModal from '@/components/common/login-modal';
import OffersModal from '@/components/common/offers-modal';
import FAQModal from '@/components/common/faq-modal';
import SupportModal from '@/components/common/support-modal';

export default function Home() {
  const activeTab = useSelector((state) => state.checkout.activeTab);

  const renderPaymentForm = () => {
    switch (activeTab) {
      case 'mobile':
        return <MobileBankingForm />;
      case 'net':
        return <div>Net Banking Form Coming Soon</div>;
      default:
        return <CardPaymentForm />;
    }
  };

  return (
    <div className="container">
      <ContainerHeader />

      <div className="container-main">
        {renderPaymentForm()}
      </div>

      <div className="container-footer">
        <div className="footer-content">
          <div className="checkbox-group">
            <input type="checkbox" id="saveCard" className="checkbox" />
            <label htmlFor="saveCard" className="checkbox-label">Save card & remember me</label>
          </div>

          <div className="terms-group">
            <input type="checkbox" id="terms" className="checkbox" />
            <label htmlFor="terms" className="checkbox-label">
              By checking this box you agree to the <a href="#" className="terms-link">Terms of Service</a>
            </label>
          </div>

          <button className="btn-payment btn-payment-primary">
            PAY NOW
          </button>
        </div>
      </div>

      <LoginModal />
      <OffersModal />
      <FAQModal />
      <SupportModal />
    </div>
  );
}
