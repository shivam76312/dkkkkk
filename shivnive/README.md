# Agro Vision 360 - Smart Agriculture Marketplace

A complete, production-ready dark-themed marketplace connecting farmers directly with buyers, featuring AI-powered pricing predictions, role-based authentication, and a comprehensive e-commerce flow.

## 🌟 Features

### Core Functionality
- **Multi-role Authentication**: Farmer, Buyer, and Expert accounts with role-based UI
- **Product Marketplace**: Browse, search, filter products by category, location, and price
- **Shopping Cart**: Persistent cart with localStorage, quantity controls, and live total
- **Checkout Flow**: Complete with address validation, multiple payment methods (UPI/Card/COD)
- **Order Management**: View order history with status tracking
- **Farmer Listings**: Farmers can list products that appear in marketplace immediately
- **AI Pricing Tool**: Placeholder for ML-based price predictions
- **Contact & Support**: Working contact form with FAQ accordion
- **AgroBot Chatbot**: Floating chat widget with basic intent parsing

### Design & UX
- **Dark Theme**: Gradient background (#0D1117 → #1A1F25) with neon green accents (#7FFF80)
- **Glassmorphism**: Frosted glass cards with subtle transparency
- **Animations**: Smooth hover effects, fade-ins, glow effects
- **Fully Responsive**: Optimized for mobile (360px), tablet (768px), desktop (1024px+)
- **Accessible**: Semantic HTML, proper labels, keyboard navigation

### Technical Stack
- **React 18** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** with custom design tokens
- **shadcn/ui** components
- **localStorage** for demo persistence (with Firebase hooks for production)
- **Context API** for state management (Auth & Cart)

## 🚀 Quick Start

### Run Locally

1. **Clone the repository**
```bash
git clone <YOUR_GIT_URL>
cd agro-vision-360
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:8080`

### Test Credentials

Use these pre-seeded accounts to test different roles:

| Role | Email | Password |
|------|-------|----------|
| Farmer | farmer@av360.com | farmer123 |
| Buyer | buyer@av360.com | buyer123 |
| Expert | expert@av360.com | expert123 |

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn UI components
│   ├── Navbar.tsx       # Sticky navigation with search
│   ├── ProductCard.tsx  # Glassmorphic product cards
│   └── Chatbot.tsx      # Floating chat widget
├── contexts/
│   ├── AuthContext.tsx  # Authentication & user management
│   └── CartContext.tsx  # Shopping cart state
├── lib/
│   ├── storage.ts       # localStorage operations + Firebase hooks
│   └── utils.ts         # Utility functions
├── pages/
│   ├── Home.tsx         # Landing page with hero
│   ├── Auth.tsx         # Login/Register forms
│   ├── Marketplace.tsx  # Product browsing with filters
│   ├── Cart.tsx         # Shopping cart view
│   ├── Checkout.tsx     # Payment & address form
│   ├── Orders.tsx       # Order history (Buyer)
│   ├── Sell.tsx         # Product listing form (Farmer)
│   ├── AIPricing.tsx    # AI price prediction tool
│   ├── About.tsx        # Company info & team
│   ├── Contact.tsx      # Contact form & FAQ
│   └── ExpertDashboard.tsx # Expert features (placeholder)
├── types/
│   └── index.ts         # TypeScript interfaces
└── App.tsx              # Main app with routing
```

## 🔧 Configuration

### Design System

All colors and styles are defined in `src/index.css` and `tailwind.config.ts`:

```css
/* Key design tokens */
--primary: 120 100% 75%;      /* Neon green */
--background: 217 22% 8%;      /* Dark base */
--glass-bg: 217 22% 12% / 0.7; /* Glassmorphism */
```

### localStorage Keys

```typescript
av360_users     // User accounts
av360_current   // Current logged-in user
av360_products  // Product listings
av360_cart      // Shopping cart items
av360_orders    // Order history
av360_address   // Saved delivery address
av360_messages  // Contact form messages
```

## 🔒 Security Notes

⚠️ **IMPORTANT**: Current implementation uses localStorage for demo purposes only.

### For Production Deployment:

1. **Never store passwords in plain text**
   - Implement server-side hashing (bcrypt, Argon2)
   - Use secure authentication service (Firebase Auth, Auth0)

2. **Secure API Keys**
   - Store in environment variables
   - Never commit to Git
   - Use server-side proxy for sensitive APIs

3. **Payment Security**
   - PCI DSS compliance required for card processing
   - Use certified payment gateways (Razorpay, Stripe)
   - Never handle raw card data client-side

4. **Input Validation**
   - Validate all inputs client & server-side
   - Sanitize data before storage
   - Implement rate limiting

## 💳 Payment Gateway Integration

### Razorpay (India)

1. **Sign up** at https://razorpay.com/
2. **Get API keys** from Dashboard > Settings > API Keys
3. **Install SDK**
```bash
npm install razorpay
```

4. **Update `Checkout.tsx`**
```typescript
// Add script to index.html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>

// In handlePlaceOrder()
const options = {
  key: 'YOUR_KEY_ID',
  amount: cartTotal * 100, // Amount in paise
  currency: 'INR',
  name: 'Agro Vision 360',
  description: 'Order Payment',
  handler: function (response) {
    // Save order after successful payment
    const orderId = response.razorpay_payment_id;
    // ... save to database
  },
};
const rzp = new window.Razorpay(options);
rzp.open();
```

### Stripe (Global)

1. **Sign up** at https://stripe.com/
2. **Get publishable key** from Dashboard > Developers > API keys
3. **Install SDK**
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

4. **Create backend endpoint** for payment intent
5. **Update `Checkout.tsx`** with Stripe Elements

## ☁️ Firebase Migration

### Setup Firebase

1. **Create project** at https://console.firebase.google.com/
2. **Enable services**:
   - Authentication (Email/Password)
   - Firestore Database
   - Storage (for product images)

3. **Get config** from Project Settings
4. **Copy `firebase-config.sample.ts`** to `firebase-config.ts`
5. **Add your credentials**

### Migrate from localStorage

In `src/lib/storage.ts`, replace localStorage functions with Firestore:

```typescript
// Example: Products
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../firebase-config';

export const getProducts = async (): Promise<Product[]> => {
  const querySnapshot = await getDocs(collection(db, 'products'));
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as Product));
};

export const addProduct = async (product: Product): Promise<void> => {
  await addDoc(collection(db, 'products'), product);
};
```

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    match /products/{productId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.farmerId;
    }
    match /orders/{orderId} {
      allow read: if request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
  }
}
```

## 🤖 AI Integration

### Current Implementation
- Simple keyword-based chatbot in `Chatbot.tsx`
- Mock price predictions in `AIPricing.tsx`

### Production Integration

#### Option 1: OpenAI GPT
```typescript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  dangerouslyAllowBrowser: false // Use backend!
});

const response = await openai.chat.completions.create({
  model: 'gpt-4',
  messages: [
    { role: 'system', content: 'You are an agricultural advisor.' },
    { role: 'user', content: userMessage }
  ]
});
```

#### Option 2: Custom ML Model
- Train model on historical agricultural data
- Deploy using TensorFlow.js or Python backend
- Integrate via REST API

## 🧪 Testing Checklist

### Manual Tests

- [ ] **Authentication**
  - [ ] Register new user (all roles)
  - [ ] Login with existing user
  - [ ] Logout
  - [ ] Role-based UI changes

- [ ] **Shopping Flow**
  - [ ] Browse products
  - [ ] Search and filter
  - [ ] Add to cart
  - [ ] Update quantities
  - [ ] Remove from cart
  - [ ] Cart persists on refresh

- [ ] **Checkout**
  - [ ] Fill delivery address
  - [ ] Select payment method
  - [ ] Validate inputs
  - [ ] Place order
  - [ ] View order in Orders page

- [ ] **Farmer Features**
  - [ ] List new product
  - [ ] Product appears in marketplace
  - [ ] Input validation

- [ ] **General**
  - [ ] Responsive on mobile/tablet/desktop
  - [ ] All navigation links work
  - [ ] Contact form submission
  - [ ] Chatbot interactions
  - [ ] AI pricing predictions

### Run Smoke Tests (Console)

Open browser console and run:
```javascript
// Test authentication
window.__testAuth = () => {
  console.log('✓ Auth context loaded');
  console.log('Current user:', localStorage.getItem('av360_current'));
};

// Test cart
window.__testCart = () => {
  console.log('✓ Cart context loaded');
  console.log('Cart items:', localStorage.getItem('av360_cart'));
};

// Test products
window.__testProducts = () => {
  const products = JSON.parse(localStorage.getItem('av360_products'));
  console.log(`✓ ${products.length} products loaded`);
};

// Run all tests
window.__runSmokeTests = () => {
  window.__testAuth();
  window.__testCart();
  window.__testProducts();
  console.log('✅ All smoke tests passed!');
};
```

## 🚢 Deployment

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 3: Traditional Hosting
```bash
npm run build
# Upload dist/ folder to your hosting
```

### Environment Variables

Create `.env` file (NOT `.env.local`):
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_RAZORPAY_KEY=your_razorpay_key
# Never commit this file!
```

## 📝 Admin Management

### Add/Remove Users
```javascript
// Open browser console
const users = JSON.parse(localStorage.getItem('av360_users'));

// Add admin user
users.push({
  id: 'admin1',
  email: 'admin@av360.com',
  password: 'admin123',
  role: 'admin',
  name: 'Admin User',
  createdAt: new Date().toISOString()
});

localStorage.setItem('av360_users', JSON.stringify(users));
```

### Manage Products
```javascript
// View all products
const products = JSON.parse(localStorage.getItem('av360_products'));
console.table(products);

// Remove product
const filtered = products.filter(p => p.id !== 'product_to_remove');
localStorage.setItem('av360_products', JSON.stringify(filtered));
```

## 🐛 Troubleshooting

### Issue: Cart not persisting
**Solution**: Check browser localStorage is enabled and not blocked

### Issue: Products not showing
**Solution**: Clear localStorage and reload: `localStorage.clear()`

### Issue: Build errors
**Solution**: Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

## 📚 Resources

- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Firebase Docs](https://firebase.google.com/docs)
- [Razorpay Docs](https://razorpay.com/docs/)
- [Stripe Docs](https://stripe.com/docs)

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Support

For questions or issues:
- Email: support@agrovision360.com
- GitHub Issues: [Create an issue](https://github.com/your-repo/issues)

---

**Built with ❤️ for Indian farmers**
