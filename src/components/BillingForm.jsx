import React from 'react';
import '../styles/BillingForm.css';

function BillingForm({ formData, onInputChange, onSaveDetails }) {
  return (
    <div className="billing-form-container">
      <div className="form-header">
        <h2 className="form-title">Billing Information</h2>
        <p className="form-subtitle">Enter your billing details</p>
      </div>

      <form className="billing-form">
        {/* Company Name and Email */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="companyName" className="form-label">
              Company Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              className="form-input"
              placeholder="Enter company name"
              value={formData.companyName}
              onChange={onInputChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="Enter email address"
              value={formData.email}
              onChange={onInputChange}
            />
          </div>
        </div>

        {/* OST and PAN Number */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="ostNumber" className="form-label">
              OST Number <span className="optional">(Optional)</span>
            </label>
            <input
              type="text"
              id="ostNumber"
              name="ostNumber"
              className="form-input"
              placeholder="OST Number"
              value={formData.ostNumber}
              onChange={onInputChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="panNumber" className="form-label">
              PAN Number <span className="optional">(Optional)</span>
            </label>
            <input
              type="text"
              id="panNumber"
              name="panNumber"
              className="form-input"
              placeholder="PAN Number"
              value={formData.panNumber}
              onChange={onInputChange}
            />
          </div>
        </div>

        {/* Address Section */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="premise" className="form-label">
              Premise/House no. <span className="required">*</span>
            </label>
            <input
              type="text"
              id="premise"
              name="premise"
              className="form-input"
              placeholder="Premise/House no."
              value={formData.premise}
              onChange={onInputChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="street" className="form-label">
              Street <span className="required">*</span>
            </label>
            <input
              type="text"
              id="street"
              name="street"
              className="form-input"
              placeholder="Street"
              value={formData.street}
              onChange={onInputChange}
            />
          </div>
        </div>

        {/* State and City */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="state" className="form-label">
              State <span className="required">*</span>
            </label>
            <select
              id="state"
              name="state"
              className="form-select"
              value={formData.state}
              onChange={onInputChange}
            >
              <option value="">Select state</option>
              <option value="AndhraPradesh">Andhra Pradesh</option>
              <option value="ArunachalPradesh">Arunachal Pradesh</option>
              <option value="Assam">Assam</option>
              <option value="Bihar">Bihar</option>
              <option value="Chhattisgarh">Chhattisgarh</option>
              <option value="Goa">Goa</option>
              <option value="Gujarat">Gujarat</option>
              <option value="Haryana">Haryana</option>
              <option value="HimachalPradesh">Himachal Pradesh</option>
              <option value="Jharkhand">Jharkhand</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Kerala">Kerala</option>
              <option value="MadhyaPradesh">Madhya Pradesh</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Manipur">Manipur</option>
              <option value="Meghalaya">Meghalaya</option>
              <option value="Mizoram">Mizoram</option>
              <option value="Nagaland">Nagaland</option>
              <option value="Odisha">Odisha</option>
              <option value="Punjab">Punjab</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="Sikkim">Sikkim</option>
              <option value="TamilNadu">Tamil Nadu</option>
              <option value="Telangana">Telangana</option>
              <option value="Tripura">Tripura</option>
              <option value="UttarPradesh">Uttar Pradesh</option>
              <option value="Uttarakhand">Uttarakhand</option>
              <option value="WestBengal">West Bengal</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="city" className="form-label">
              City <span className="required">*</span>
            </label>
            <select
              id="city"
              name="city"
              className="form-select"
              value={formData.city}
              onChange={onInputChange}
            >
              <option value="">Select city</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi">Delhi</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Chennai">Chennai</option>
              <option value="Kolkata">Kolkata</option>
              <option value="Pune">Pune</option>
              <option value="Ahmedabad">Ahmedabad</option>
              <option value="Jaipur">Jaipur</option>
              <option value="Lucknow">Lucknow</option>
              <option value="Chandigarh">Chandigarh</option>
              <option value="Gurgaon">Gurgaon</option>
              <option value="Noida">Noida</option>
              <option value="Indore">Indore</option>
              <option value="Kochi">Kochi</option>
            </select>
          </div>
        </div>

        {/* Country and Pin Code */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="country" className="form-label">
              Country <span className="required">*</span>
            </label>
            <input
              type="text"
              id="country"
              name="country"
              className="form-input"
              placeholder="India"
              value={formData.country}
              onChange={onInputChange}
              readOnly
            />
          </div>
          <div className="form-group">
            <label htmlFor="pinCode" className="form-label">
              Pin Code <span className="required">*</span>
            </label>
            <input
              type="text"
              id="pinCode"
              name="pinCode"
              className="form-input"
              placeholder="Pincode"
              value={formData.pinCode}
              onChange={onInputChange}
              maxLength="6"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="form-actions">
          <button type="button" className="btn btn-cancel">
            Cancel
          </button>
          <button 
            type="button" 
            className="btn btn-primary"
            onClick={onSaveDetails}
          >
            Save Details
          </button>
        </div>
      </form>
    </div>
  );
}

export default BillingForm;
