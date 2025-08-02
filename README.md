

- **Framework**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS 3.4 with custom design system
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components (shadcn/ui)
│   ├── Layout.tsx          # Main app layout with navigation
│   └── ProtectedRoute.tsx  # Route protection wrapper
├── pages/
│   ├── Index.tsx           # Landing page
│   ├── LoginPage.tsx       # User authentication
│   ├── RegisterPage.tsx    # User registration
│   ├── MenuPage.tsx        # Menu browsing with categories
│   ├── CartPage.tsx        # Shopping cart management
│   ├── CheckoutPage.tsx    # Order placement form
│   └── OrderStatusPage.tsx # Real-time order tracking
├── store/
│   ├── store.ts            # Redux store configuration
│   └── slices/
│       ├── authSlice.ts    # Authentication state
│       ├── cartSlice.ts    # Shopping cart state
│       └── orderSlice.ts   # Order management state
├── lib/
│   ├── authClient.ts       # Authentication API client (mock)
│   ├── rpcClient.ts        # JSON-RPC API client (mock)
│   └── utils.ts            # Utility functions
├── data/
│   └── mockMenu.ts         # Mock menu data for development
└── assets/                 # Static images and assets
```

## 🔐 Authentication Flow

### Current Implementation (Mock)
The frontend uses a mock authentication system that simulates JWT-based auth:

**Demo Credentials:**
- Email: `john@example.com` or `jane@example.com`
- Password: `password123`

### Backend Integration Required

Your backend needs to implement these authentication endpoints:

#### POST `/rpc` - Authentication Methods

```json
// Login Request
{
  "jsonrpc": "2.0",
  "method": "auth.login",
  "params": {
    "email": "user@example.com",
    "password": "password123"
  },
  "id": 1
}

// Login Response
{
  "jsonrpc": "2.0",
  "result": {
    "token": "jwt-token-here",
    "user": {
      "id": "user-uuid",
      "name": "John Doe",
      "email": "user@example.com"
    }
  },
  "id": 1
}

// Register Request
{
  "jsonrpc": "2.0",
  "method": "auth.register",
  "params": {
    "name": "John Doe",
    "email": "user@example.com",
    "password": "password123"
  },
  "id": 2
}

// Get Profile Request (with Authorization header)
{
  "jsonrpc": "2.0",
  "method": "auth.getProfile",
  "params": {},
  "id": 3
}
```

## 🛒 API Contracts

### Menu Management

```json
// Get Menu
{
  "jsonrpc": "2.0",
  "method": "getMenu",
  "params": {},
  "id": 4
}

// Response
{
  "jsonrpc": "2.0",
  "result": {
    "categories": [
      {
        "id": "burgers",
        "name": "Burgers",
        "items": [
          {
            "id": "burger-1",
            "name": "Classic Burger",
            "description": "Beef patty with lettuce, tomato, onion",
            "price": 12.99,
            "image": "/images/burger-classic.jpg",
            "available": true
          }
        ]
      }
    ]
  },
  "id": 4
}
```

### Order Management

```json
// Place Order
{
  "jsonrpc": "2.0",
  "method": "placeOrder",
  "params": {
    "customerName": "John Doe",
    "customerPhone": "+1234567890",
    "customerAddress": "123 Main St, City, State 12345",
    "paymentMethod": "credit_card",
    "items": [
      {
        "id": "burger-1",
        "name": "Classic Burger",
        "price": 12.99,
        "quantity": 2
      }
    ],
    "subtotal": 25.98,
    "tax": 2.60,
    "total": 28.58
  },
  "id": 5
}

// Response
{
  "jsonrpc": "2.0",
  "result": {
    "orderId": "order-uuid",
    "status": "PENDING",
    "estimatedTime": 30
  },
  "id": 5
}

// Get Order Status
{
  "jsonrpc": "2.0",
  "method": "getOrderStatus",
  "params": {
    "orderId": "order-uuid"
  },
  "id": 6
}
```

### Order Status Workflow

```
PENDING → ACCEPTED → PREPARING → READY → COMPLETED
```

## 🔄 Real-time Integration (WebSocket)

The frontend expects WebSocket events for real-time updates:

### WebSocket Events to Implement

```json
// Order Status Update
{
  "type": "order_updated",
  "data": {
    "orderId": "order-uuid",
    "status": "PREPARING",
    "estimatedTime": 20,
    "timestamp": "2024-01-15T10:30:00Z"
  }
}

// New Order (for kitchen dashboard)
{
  "type": "order_created",
  "data": {
    "orderId": "order-uuid",
    "customerName": "John Doe",
    "items": [...],
    "total": 28.58,
    "timestamp": "2024-01-15T10:30:00Z"
  }
}

// Analytics Update (optional)
{
  "type": "analytics_update",
  "data": {
    "ordersToday": 45,
    "revenueToday": 1250.75,
    "averageOrderValue": 27.79
  }
}
```

## 🎨 Design System

The project uses a custom design system defined in `src/index.css` and `tailwind.config.ts`:

### Color Palette
- **Primary**: Orange/Red gradient theme for food branding
- **Secondary**: Complementary colors for actions
- **Accent**: Highlight colors for important elements
- **Background**: Light/dark mode support

### Key Design Tokens
```css
--primary: 25 95% 53%          /* Orange */
--primary-glow: 33 95% 63%     /* Light orange */
--gradient-primary: linear-gradient(135deg, ...)
--shadow-elegant: 0 10px 30px -10px ...
```

## 🔒 Authentication State

Redux store manages authentication with:

```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  rememberMe: boolean;
}
```

**Token Storage**: 
- Session storage (default)
- Local storage (when "Remember Me" is checked)

## 🛍️ Cart Management

Redux store manages cart with localStorage persistence:

```typescript
interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}
```

## 📱 Responsive Design

- **Mobile-first**: Bottom navigation on mobile
- **Desktop**: Header navigation with user dropdown
- **Breakpoints**: Tailwind's responsive breakpoints
- **Touch-friendly**: Large tap targets on mobile

## 🚀 Backend Integration Checklist

To integrate with your Node.js/Express backend:

### 1. Update API Endpoints
- [ ] Replace `src/lib/rpcClient.ts` mock calls with real API endpoints
- [ ] Update `src/lib/authClient.ts` with real authentication endpoints
- [ ] Configure base URL in environment variables

### 2. WebSocket Integration
- [ ] Replace mock WebSocket in `OrderStatusPage.tsx`
- [ ] Add WebSocket connection management
- [ ] Implement reconnection logic with exponential backoff

### 3. Environment Configuration
```bash
# .env.local
VITE_API_BASE_URL=http://localhost:3001
VITE_WS_URL=ws://localhost:3001
```

### 4. Error Handling
- [ ] Implement proper error boundaries
- [ ] Add network error handling
- [ ] Add loading states for all API calls

### 5. Security
- [ ] Implement CSRF protection
- [ ] Add request/response interceptors
- [ ] Validate JWT token expiration

## 🧪 Testing the Frontend

### Manual Testing Flows

1. **Authentication Flow**:
   - Register new user → Login → Logout
   - Test validation errors
   - Test "Remember Me" functionality

2. **Shopping Flow**:
   - Browse menu → Add items to cart → Modify quantities → Checkout → Track order

3. **Responsive Testing**:
   - Test on mobile, tablet, and desktop
   - Verify navigation works on all screen sizes

### Mock Data Available
- **Users**: `john@example.com`, `jane@example.com` (password: `password123`)
- **Menu**: 12 food items across 4 categories
- **Orders**: Mock order status simulation

## 📚 Additional Resources

- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [React Router Documentation](https://reactrouter.com/)
- [shadcn/ui Components](https://ui.shadcn.com/)

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript for all new files
3. Follow the design system conventions
4. Add proper error handling
5. Test responsive design

---

This frontend is production-ready and waiting for your backend integration! 🚀