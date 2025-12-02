# Tezkor API Reference

## Contexts (State Management)

### AuthContext
Manages user authentication and session.

```typescript
interface AuthContextType {
  user: User | null;
  isGuest: boolean;
  isLoading: boolean;
  login: (phoneNumber: string) => Promise<void>;
  loginAsGuest: () => void;
  logout: () => void;
}

// Usage
const { user, isGuest, login, logout } = useAuth();
```

#### Methods
- `login(phoneNumber)` - Phone-based login
- `loginAsGuest()` - Enter as guest
- `logout()` - Sign out user

---

### LanguageContext
Manages multi-language support.

```typescript
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

// Usage
const { language, setLanguage, t } = useLanguage();
```

#### Methods
- `setLanguage(lang)` - Change language (uz|ru|en)
- `t(key)` - Translate text key

#### Supported Languages
- `uz` - Uzbek
- `ru` - Russian
- `en` - English

---

### CartContext
Manages shopping cart state.

```typescript
interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

// Usage
const { items, addItem, removeItem, updateQuantity, total } = useCart();
```

#### Methods
- `addItem(item)` - Add product to cart
- `removeItem(productId)` - Remove from cart
- `updateQuantity(productId, qty)` - Update quantity
- `clearCart()` - Empty cart

#### CartItem Structure
```typescript
interface CartItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  special_requests?: string;
  extra_options?: Record<string, string>;
}
```

---

## Services

### AI Service
Chat and recommendation engine.

```typescript
import { generateAIResponse, createChatMessage } from '@/services/aiService';
```

#### Functions

##### `generateAIResponse(userMessage: string): string`
Generate AI response based on user message.

```typescript
const response = generateAIResponse("Qaysi taom achchiq emas?");
// Returns: "Asli, biz yumshoq taomlarni taklif etamiz..."
```

**Keywords Supported:**
| Category | Keywords | Example |
|----------|----------|---------|
| Dishes | taom, menyu, palov | "Menyu nima bor?" |
| Promotions | aksiya, chegirma | "Bugun aksiya bor?" |
| Delivery | yetkazib, vaqt | "Yetkazib berish qancha vaqt?" |
| Allergens | allerjiya, achchiq | "Qaysi taom achchiq emas?" |
| Status | buyurtma, holat | "Buyurtmam qayerda?" |

##### `createChatMessage(role, content): ChatMessage`
Create a new chat message object.

```typescript
const message = createChatMessage('user', 'Salom!');
```

---

## Database Queries

### Supabase Client
```typescript
import { supabase } from '@/lib/supabase';
```

### Common Queries

#### Get Products
```typescript
const { data } = await supabase
  .from('products')
  .select('*')
  .eq('is_active', true)
  .limit(10);
```

#### Get User Profile
```typescript
const { data } = await supabase
  .from('users')
  .select('*')
  .eq('id', userId)
  .maybeSingle();
```

#### Create Order
```typescript
const { data } = await supabase
  .from('orders')
  .insert({
    user_id: userId,
    address_id: addressId,
    status: 'pending',
    delivery_type: 'delivery',
    total_amount: cartTotal,
  });
```

#### Update Order Status
```typescript
const { data } = await supabase
  .from('orders')
  .update({ status: 'cooking' })
  .eq('id', orderId);
```

#### Get Order History
```typescript
const { data } = await supabase
  .from('orders')
  .select('*')
  .eq('user_id', userId)
  .order('created_at', { ascending: false });
```

#### Add Review
```typescript
const { data } = await supabase
  .from('reviews')
  .insert({
    product_id: productId,
    order_id: orderId,
    user_id: userId,
    rating: 5,
    comment: 'Juda yaxshi!',
  });
```

---

## Screen Components

### Mobile App Screens

#### SplashScreen
Loading animation screen.

```typescript
<SplashScreen onComplete={() => setCurrentScreen('language')} />
```

#### LanguageSelectScreen
Language selection (Uzbek/Russian/English).

```typescript
<LanguageSelectScreen onSelect={() => setCurrentScreen('auth')} />
```

#### AuthScreen
Phone login with OTP verification.

```typescript
<AuthScreen onAuthSuccess={() => setCurrentScreen('home')} />
```

#### HomeScreen
Menu browsing with recommendations.

```typescript
<HomeScreen />
```

Features:
- Search functionality
- Featured promotions
- Recommended items
- AI chatbot button
- Add to cart

#### CartScreen
Shopping cart management.

```typescript
<CartScreen onCheckout={() => setCurrentScreen('checkout')} />
```

#### CheckoutScreen
Order completion flow.

```typescript
<CheckoutScreen onOrderComplete={() => handleOrder()} />
```

Features:
- Delivery type selection
- Address management
- Payment method selection
- Promo code application
- Order summary

#### OrderTrackingScreen
Real-time order tracking.

```typescript
<OrderTrackingScreen orderId={orderId} />
```

Shows:
- Order status
- Estimated time
- Driver contact
- Delivery address

#### ProfileScreen
User account management.

```typescript
<ProfileScreen onLogout={() => handleLogout()} />
```

Features:
- User profile
- Loyalty points
- Order history
- Saved addresses
- Settings

#### ChatScreen
AI chatbot interface.

```typescript
<ChatScreen onClose={() => setShowChat(false)} />
```

---

## Admin Dashboard Components

### AdminDashboard
Main admin interface with 5 tabs.

```typescript
<AdminDashboard />
```

#### Tabs
1. **Dashboard** - KPIs and metrics
2. **Orders** - Order management
3. **Menu** - Product management
4. **Reservations** - Table bookings
5. **Promotions** - Discount codes

---

## Types & Interfaces

### User
```typescript
interface User {
  id: string;
  phone_number: string;
  full_name: string | null;
  language: string;
  loyalty_level: string;
  loyalty_points: number;
  total_orders: number;
  total_spent: number;
  is_admin: boolean;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}
```

### Product
```typescript
interface Product {
  id: string;
  category_id: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  description_uz: string | null;
  description_ru: string | null;
  description_en: string | null;
  price: number;
  calories: number | null;
  servings: string | null;
  image_url: string | null;
  is_active: boolean;
  is_promotion: boolean;
  promotion_price: number | null;
  average_rating: number;
  total_reviews: number;
  created_at: string;
  updated_at: string;
}
```

### Order
```typescript
interface Order {
  id: string;
  user_id: string;
  address_id: string | null;
  table_id: string | null;
  status: 'pending' | 'cooking' | 'ready' | 'delivery' | 'done';
  delivery_type: 'delivery' | 'pickup' | 'dine-in';
  total_amount: number;
  delivery_fee: number;
  discount_amount: number;
  promo_code: string | null;
  special_notes: string | null;
  estimated_delivery_time: number | null;
  driver_location: any;
  created_at: string;
  completed_at: string | null;
  rated_at: string | null;
}
```

### ChatMessage
```typescript
interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
```

---

## Constants

### Order Statuses
```typescript
type OrderStatus = 'pending' | 'cooking' | 'ready' | 'delivery' | 'done';

const statusLabels = {
  pending: 'Qabul qilindi',
  cooking: 'Oshxonada tayyorlanmoqda',
  ready: "Tayyor bo'ldi",
  delivery: 'Kurerga berildi',
  done: 'Tugadi',
};
```

### Delivery Types
```typescript
type DeliveryType = 'delivery' | 'pickup' | 'dine-in';

const deliveryLabels = {
  delivery: 'Yetkazib berish',
  pickup: 'Olib ketish',
  'dine-in': 'Restoranda stolda',
};
```

### Languages
```typescript
type Language = 'uz' | 'ru' | 'en';

const languageNames = {
  uz: 'Ozbek',
  ru: 'Ruscha',
  en: 'Englizcha',
};
```

---

## Error Handling

### Authentication Errors
```typescript
try {
  await login(phoneNumber);
} catch (error) {
  console.error('Login failed:', error);
  // Handle error - show toast/alert
}
```

### Database Errors
```typescript
const { data, error } = await supabase
  .from('products')
  .select('*');

if (error) {
  console.error('Query failed:', error);
  // Handle error
}
```

### Network Errors
All async operations should handle network timeouts:
```typescript
try {
  // Async operation
} catch (error) {
  if (error instanceof NetworkError) {
    // Show offline message
  }
}
```

---

## Best Practices

### Using Contexts
```typescript
// ✅ Good - Use specific context
const { language, t } = useLanguage();

// ❌ Avoid - Multiple context access
const lang = useLanguage().language;
```

### Database Queries
```typescript
// ✅ Good - Use maybeSingle() for optional results
const { data } = await supabase
  .from('users')
  .select('*')
  .eq('id', userId)
  .maybeSingle();

// ❌ Avoid - single() throws error if no result
const { data } = await supabase
  .from('users')
  .select('*')
  .eq('id', userId)
  .single();
```

### Cart Operations
```typescript
// ✅ Good - Check quantity before removing
if (quantity <= 0) {
  removeItem(productId);
} else {
  updateQuantity(productId, quantity);
}

// ❌ Avoid - Remove items with 0 quantity manually
removeItem(productId);
```

---

## Performance Tips

1. **Lazy Load Images**
   - Use image optimization service
   - Load critical images first

2. **Optimize Queries**
   - Use specific `select()` columns
   - Add appropriate `limit()`
   - Use indexes on frequently queried columns

3. **Cache Data**
   - Cache product lists locally
   - Update on app resume

4. **Minimize Re-renders**
   - Use React.memo for list items
   - Memoize expensive computations

---

## Testing Examples

### Test Chatbot
```typescript
const response = generateAIResponse("Palov qiymati nechasi?");
console.log(response); // Should mention palov pricing
```

### Test Cart
```typescript
const { addItem, total } = useCart();
addItem({ product_id: '1', name: 'Palov', price: 15000, quantity: 1 });
console.log(total); // Should be 15000
```

### Test Language
```typescript
const { setLanguage, t } = useLanguage();
setLanguage('ru');
console.log(t('menu')); // Should show Russian translation
```

---

## Useful Resources

- [Supabase Documentation](https://supabase.com/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

Last Updated: 2025-12-01
