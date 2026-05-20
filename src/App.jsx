import React, { useState } from 'react';
import '../styles/index.css';
import Header from './Header';
import BillingForm from './BillingForm';
import OrderSummary from './OrderSummary';

function App() {
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    ostNumber: '',
    panNumber: '',
    premise: '',
    street: '',
    state: '',
    city: '',
    country: 'India',
    pinCode: '',
  });

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('startup');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveDetails = () => {
    // Validate required fields
    if (!formData.companyName || !formData.email || !formData.premise || 
        !formData.street || !formData.state || !formData.city || !formData.pinCode) {
      alert('Please fill in all required fields');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      return;
    }

    alert('Details saved successfully!');
  };

  const handleCouponApply = () => {
    if (!couponCode.trim()) {
      alert('Please enter a coupon code');
      return;
    }

    const validCoupons = {
      'WELCOME20': 0.20,
      'ANNUAL50': 0.50
    };

    if (validCoupons[couponCode.toUpperCase()]) {
      setAppliedCoupon({
        code: couponCode.toUpperCase(),
        discount: validCoupons[couponCode.toUpperCase()]
      });
      setCouponCode('');
      alert(`Coupon "${couponCode.toUpperCase()}" applied successfully!`);
    } else {
      alert('Invalid coupon code');
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="main-container">
        <div className="content-wrapper">
          <BillingForm 
            formData={formData}
            onInputChange={handleInputChange}
            onSaveDetails={handleSaveDetails}
          />
          <OrderSummary 
            selectedPlan={selectedPlan}
            onPlanChange={setSelectedPlan}
            couponCode={couponCode}
            onCouponCodeChange={setCouponCode}
            appliedCoupon={appliedCoupon}
            onCouponApply={handleCouponApply}
            onRemoveCoupon={() => setAppliedCoupon(null)}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
