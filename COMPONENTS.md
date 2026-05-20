# Reelax Assignment - Component Documentation

## 🏗️ Architecture Overview

This project follows a component-based architecture with clear separation of concerns:

```
App (Main Component)
├── Header
├── BillingForm
└── OrderSummary
```

---

## 📦 Components

### 1. **Header Component** (`components/Header.jsx`)

Displays the application header with logo and title.

**Props**: None

**Features**:
- Logo display
- Application title
- Responsive layout

**Styling**: `styles/index.css` (`.header`, `.header-content`)

---

### 2. **BillingForm Component** (`components/BillingForm.jsx`)

Handles all billing information input from users.

**Props**:
```javascript
{
  formData: {
    companyName: string,
    email: string,
    ostNumber: string,
    panNumber: string,
    premise: string,
    street: string,
    state: string,
    city: string,
    country: string,
    pinCode: string,
  },
  onInputChange: (e) => void,
  onSaveDetails: () => void,
}
```

**Features**:
- Two-column responsive form layout
- Form field validation
- Optional and required field indicators
- Dropdown selects for State and City
- Cancel and Save buttons

**Validation**:
- Company Name: Required
- Email: Required + Format validation
- Premise: Required
- Street: Required
- State: Required
- City: Required
- Pin Code: Required + Max 6 characters

**Styling**: `styles/BillingForm.css`

---

### 3. **OrderSummary Component** (`components/OrderSummary.jsx`)

Displays pricing, plan selection, coupons, and order summary.

**Props**:
```javascript
{
  selectedPlan: string ('startup' | 'growth'),
  onPlanChange: (plan) => void,
  couponCode: string,
  onCouponCodeChange: (code) => void,
  appliedCoupon: { code: string, discount: number } | null,
  onCouponApply: () => void,
  onRemoveCoupon: () => void,
}
```

**Features**:
- Plan selection (Startup: ₹4,999, Growth: ₹9,999)
- Wallet balance display
- Coupon application system
- Real-time price calculations
- Tax calculation (18% GST)
- Order summary breakdown

**Pricing Logic**:
```
Subtotal = Plan Price
Discount = Subtotal × Coupon Discount %
Taxable Amount = Subtotal - Discount
Tax = Taxable Amount × 18%
Total = Taxable Amount + Tax
```

**Styling**: `styles/OrderSummary.css`

---

## 🎨 Styling Architecture

### CSS Files

1. **index.css** - Global styles, variables, responsive utilities
2. **BillingForm.css** - Form-specific styling
3. **OrderSummary.css** - Order summary and pricing display

### CSS Variables (Root)

```css
--primary-color: #1E60E3
--text-primary: #1A1A1A
--text-secondary: #424242
--text-light: #757575
--border-color: #E0E0E0
--bg-light: #F5F5F5
--bg-white: #FFFFFF
```

### Responsive Breakpoints

- **Desktop**: 1200px+ (Two-column layout)
- **Tablet**: 768px - 1199px (Single column layout)
- **Mobile**: < 768px (Full-width, stacked layout)

---

## 🔄 State Management

The main `App.jsx` component manages all state:

```javascript
// Form data state
const [formData, setFormData] = useState({...})

// Coupon management
const [couponCode, setCouponCode] = useState('')
const [appliedCoupon, setAppliedCoupon] = useState(null)

// Plan selection
const [selectedPlan, setSelectedPlan] = useState('startup')
```

---

## ✅ Form Validation

### Implemented Validations

1. **Required Fields Check**
   - All form fields except optional ones must be filled
   
2. **Email Format Validation**
   - Uses regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

3. **PIN Code Length**
   - Maximum 6 characters

4. **Coupon Code Validation**
   - Only accepts: `WELCOME20`, `ANNUAL50`
   - Case-insensitive

---

## 🎯 User Interactions

### Form Submission Flow
1. User fills billing form
2. Clicks "Save Details" button
3. Form validates all required fields
4. Email format validation
5. Success message or error alert

### Coupon Application Flow
1. User enters coupon code
2. Clicks "Apply" button
3. Code validated against whitelist
4. Discount applied to order total
5. Badge shows applied coupon

### Plan Selection Flow
1. User clicks plan option (Startup/Growth)
2. Plan state updates
3. Pricing recalculates automatically
4. Tax calculation updates in real-time

---

## 📱 Responsive Design

### Desktop View
- Two-column layout (Form + Summary)
- Side-by-side display
- Sticky order summary on scroll

### Tablet View
- Single column layout
- Full-width components
- Order summary below form

### Mobile View
- Full-width single column
- Optimized spacing
- Touch-friendly button sizes
- Collapsed header elements

---

## 🚀 Performance Considerations

1. **CSS-in-JS**: Uses external CSS files (no inline styles)
2. **Event Delegation**: Minimal re-renders
3. **Image Optimization**: Uses SVG for logo (scalable)
4. **Font Loading**: Preconnect to Google Fonts

---

## 🔐 Security Considerations

1. **Input Sanitization**: Basic validation on all inputs
2. **Email Validation**: Regex pattern matching
3. **No Sensitive Data**: No API keys or credentials hardcoded
4. **Form Reset**: Clears data on cancel

---

## 🧪 Testing Recommendations

### Unit Tests
- Validate form inputs
- Check coupon application logic
- Verify price calculations

### Integration Tests
- Form submission flow
- Coupon application workflow
- Plan selection updates

### E2E Tests
- Complete checkout flow
- Error handling
- Responsive design across devices

---

## 📝 Code Style Guidelines

- **Naming**: camelCase for functions/variables, PascalCase for components
- **Comments**: Added for complex logic
- **Imports**: Organized at top of files
- **Props**: PropTypes could be added for type safety
- **Accessibility**: Semantic HTML, form labels with `htmlFor`

---

## 🚧 Future Enhancements

1. Add TypeScript for type safety
2. Implement Redux for complex state management
3. Add unit tests with Jest/React Testing Library
4. Integration with payment gateway
5. Add loading states and animations
6. Implement error boundary components
7. Add accessibility improvements (ARIA labels)
8. Backend API integration for form submission

---

## 📄 License

Created for Reelax Assignment (May 2026)
