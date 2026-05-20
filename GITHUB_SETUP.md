# GitHub Setup Instructions

## Steps to Push to GitHub

### 1. Create a GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click on **"New"** button (or use the **+** dropdown in the top right)
3. Name your repository: `reelax-assignment`
4. Add description: "Reelax e-commerce checkout UI built with React"
5. Choose **Public** (for submission visibility)
6. Click **Create repository**

### 2. Connect Local Repository to GitHub

Copy the repository URL from GitHub (should look like: `https://github.com/YOUR_USERNAME/reelax-assignment.git`)

Then run these commands in your terminal:

```bash
cd "c:\Projects\Reelax Assignment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/reelax-assignment.git
git push -u origin main
```

**Replace `YOUR_USERNAME`** with your actual GitHub username.

### 3. Verify on GitHub

Visit your repository URL: `https://github.com/YOUR_USERNAME/reelax-assignment`

You should see all the project files there!

---

## Installation & Setup Instructions for Reviewers

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- Git

### Installation Steps

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/reelax-assignment.git

# 2. Navigate to project
cd reelax-assignment

# 3. Install dependencies
npm install

# 4. Start development server
npm start
```

The application will open automatically at `http://localhost:3000`

### Build for Production

```bash
npm build
```

This creates an optimized production build in the `build/` folder.

---

## Project Details

- **Framework**: React 18.2.0
- **Styling**: CSS3 with Flexbox & Grid
- **Responsive**: Mobile, Tablet, Desktop views
- **Components**: Header, BillingForm, OrderSummary, CouponSection
- **Features**: Form validation, coupon application, real-time calculations

---

## Demo Credentials & Coupons

### Test Coupon Codes
- `WELCOME20` - 20% off on first month
- `ANNUAL50` - 50% off on annual plans

### Test Data (Optional for form)
- Company: Abigyan Analytics
- Email: abigyan.pandey@getreelax.com
- State: Maharashtra
- City: Mumbai
- Pin Code: 400001

---

## Troubleshooting

### Issue: `npm: command not found`
**Solution**: Install Node.js from [nodejs.org](https://nodejs.org)

### Issue: Port 3000 already in use
**Solution**: Run with different port:
```bash
npm start -- --port 3001
```

### Issue: Module not found errors
**Solution**: Delete `node_modules` and reinstall:
```bash
rm -r node_modules
npm install
```

---

## Contact

For any questions regarding this assignment, please refer to the Notion Reference Document or contact the assignment coordinator.
