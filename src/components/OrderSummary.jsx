import React from 'react';
import '../styles/OrderSummary.css';

function OrderSummary({ 
  selectedPlan, 
  onPlanChange, 
  couponCode, 
  onCouponCodeChange, 
  appliedCoupon, 
  onCouponApply,
  onRemoveCoupon 
}) {
  const plans = {
    startup: {
      name: 'Startup',
      price: 4999,
      credits: 5000,
      description: 'Includes 5,000 credits/mo.'
    },
    growth: {
      name: 'Growth',
      price: 9999,
      credits: 15000,
      description: 'Includes 15,000 credits/mo.'
    }
  };

  const currentPlan = plans[selectedPlan];
  const subtotal = currentPlan.price;
  let taxAmount = (subtotal * 0.18);
  let discountAmount = 0;
  
  if (appliedCoupon) {
    discountAmount = subtotal * appliedCoupon.discount;
  }

  const taxableAmount = subtotal - discountAmount;
  const finalTax = taxableAmount * 0.18;
  const totalAmount = taxableAmount + finalTax;

  return (
    <div className="order-summary-container">
      <div className="order-header">
        <h2 className="order-title">Order Summary</h2>
      </div>

      {/* Plan Selection */}
      <div className="plan-section">
        <h3 className="section-label">Selected Plan</h3>
        <div className="plan-box">
          <div className="plan-price">
            <span className="currency">₹</span>
            <span className="amount">{currentPlan.price.toLocaleString()}</span>
            <span className="period">/month</span>
          </div>
          <p className="plan-name">{currentPlan.name}</p>
          <p className="plan-description">{currentPlan.description}</p>
        </div>

        {/* Plan Toggle */}
        <div className="plan-toggle">
          <button
            className={`plan-option ${selectedPlan === 'startup' ? 'active' : ''}`}
            onClick={() => onPlanChange('startup')}
          >
            Startup
          </button>
          <button
            className={`plan-option ${selectedPlan === 'growth' ? 'active' : ''}`}
            onClick={() => onPlanChange('growth')}
          >
            Growth Plan
          </button>
        </div>
      </div>

      {/* Wallet Balance */}
      <div className="wallet-section">
        <div className="wallet-item">
          <div className="wallet-icon">💳</div>
          <div className="wallet-content">
            <p className="wallet-label">Wallet Balance</p>
            <p className="wallet-amount">₹500.00 available</p>
          </div>
          <button className="btn-apply">Apply</button>
        </div>
      </div>

      {/* Coupon Section */}
      <div className="coupon-section">
        <div className="coupon-header">
          <h3 className="section-label">Apply Coupon</h3>
          <button className="toggle-btn">▼</button>
        </div>

        <div className="coupon-input-group">
          <input
            type="text"
            className="coupon-input"
            placeholder="Enter coupon code"
            value={couponCode}
            onChange={(e) => onCouponCodeChange(e.target.value)}
          />
          <button 
            className="btn-coupon-apply"
            onClick={onCouponApply}
          >
            Apply
          </button>
        </div>

        {/* Coupon Options */}
        <div className="coupon-options">
          <label className="coupon-option">
            <input
              type="radio"
              name="coupon"
              value="WELCOME20"
              checked={appliedCoupon?.code === 'WELCOME20'}
              onChange={() => {
                if (appliedCoupon?.code === 'WELCOME20') {
                  onRemoveCoupon();
                }
              }}
            />
            <span className="coupon-code">WELCOME20</span>
            <span className="coupon-desc">20% off on your first month</span>
          </label>

          <label className="coupon-option">
            <input
              type="radio"
              name="coupon"
              value="ANNUAL50"
              checked={appliedCoupon?.code === 'ANNUAL50'}
              onChange={() => {
                if (appliedCoupon?.code === 'ANNUAL50') {
                  onRemoveCoupon();
                }
              }}
            />
            <span className="coupon-code">ANNUAL50</span>
            <span className="coupon-desc">50% off on annual plans</span>
          </label>
        </div>

        {/* Applied Coupon Badge */}
        {appliedCoupon && (
          <div className="applied-coupon-badge">
            ✓ {appliedCoupon.code}
          </div>
        )}
      </div>

      {/* Price Breakdown */}
      <div className="price-breakdown">
        <div className="breakdown-row">
          <span className="label">Subtotal</span>
          <span className="value">₹{subtotal.toLocaleString()}.00</span>
        </div>

        {appliedCoupon && (
          <div className="breakdown-row discount-row">
            <span className="label">Discount ({(appliedCoupon.discount * 100).toFixed(0)}%)</span>
            <span className="value">-₹{discountAmount.toLocaleString()}.00</span>
          </div>
        )}

        <div className="breakdown-row">
          <span className="label">Tax (18% GST)</span>
          <span className="value">₹{finalTax.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>

        <div className="breakdown-row total-row">
          <span className="label">Total due today</span>
          <span className="value">₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      </div>

      {/* Payment Button */}
      <button className="btn btn-payment">
        Proceed to Payment
      </button>
    </div>
  );
}

export default OrderSummary;
