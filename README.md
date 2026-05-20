# Reelax Assignment - E-Commerce Checkout UI

A pixel-perfect React JS implementation of the Reelax e-commerce checkout page based on the provided Figma design.

## 📋 Features

- **Component-based Architecture**: Modular, reusable React components
- **Pixel-Perfect Design**: Exact implementation of Figma design with proper spacing, typography, and colors
- **Responsive Layout**: Mobile-friendly and adaptive design
- **Form Validation**: Client-side validation for billing information
- **Order Summary**: Real-time price calculations with coupon support
- **Clean Code**: Well-structured, maintainable code following React best practices

## 🏗️ Project Structure

```
src/
├── components/
│   ├── BillingForm.jsx
│   ├── OrderSummary.jsx
│   ├── CouponSection.jsx
│   └── Header.jsx
├── styles/
│   ├── index.css
│   ├── BillingForm.css
│   ├── OrderSummary.css
│   └── CouponSection.css
├── App.jsx
└── index.js
```

## 🎨 Design Details

- **Colors**: Primary blue (#1E60E3), text gray (#424242), light backgrounds (#F5F5F5)
- **Typography**: Inter font family with various weights (400, 500, 600, 700)
- **Spacing**: Consistent 8px/16px/24px grid system
- **Layout**: Two-column responsive layout (form + summary)

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm build
```

The application will open at `http://localhost:3000`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px

## 🔧 Technologies Used

- **React 18.2.0**: UI library
- **CSS3**: Styling with flexbox and media queries
- **HTML5**: Semantic markup

## 📝 Form Fields

### Billing Information
- Company Name
- Email
- OST Number (Optional)
- PAN Number (Optional)
- Premise/House no.
- Street
- State (Dropdown)
- City (Dropdown)
- Country
- Pin Code

### Order Summary
- Plan Selection (Startup/Growth)
- Wallet Balance Display
- Coupon Application
- Tax Calculation (18% GST)
- Total Price Calculation

## 💳 Coupon Codes

- **WELCOME20**: 20% off on first month
- **ANNUAL50**: 50% off on annual plans

## ✅ Validation

- Required field validation
- Email format validation
- Numeric field validation for PIN code, phone numbers
- Real-time form state management

## 🎯 Future Enhancements

- Payment gateway integration
- User authentication
- Order history
- Multiple payment methods
- Multi-language support

## 📄 License

This project is created for the Reelax Assignment.

## 🤝 Support

For any questions or issues, please refer to the reference document or contact the assignment coordinator.
