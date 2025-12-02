# Tezkor - Restaurant Delivery App

A comprehensive mobile restaurant delivery application with admin dashboard, built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

### Mobile App Features

#### 1. **User Authentication**
- Phone-based login with OTP verification
- Guest mode for browsing without registration
- Multi-language support (Uzbek, Russian, English)
- User profile with loyalty points and level system

#### 2. **Home Screen**
- Featured daily promotions
- Recommended dishes personalized for users
- Search functionality
- AI-powered help chatbot
- Quick access to cart

#### 3. **Menu & Products**
- Categorized menu items
- Product images and detailed descriptions
- Nutritional information (calories)
- Star ratings and customer reviews
- Promotion indicators with discounted prices

#### 4. **Shopping Cart**
- Add/remove items
- Quantity adjustment
- Real-time total calculation
- Saved preferences

#### 5. **Checkout Process**
- Delivery type selection (delivery/pickup)
- Address management
- Multiple payment methods (cash/card)
- Promo code application
- Order summary with breakdown

#### 6. **Order Tracking**
- Real-time order status updates
- Step-by-step progress (pending → cooking → ready → delivery → done)
- Driver location tracking
- Estimated delivery time
- Direct contact with delivery driver

#### 7. **Table Reservations**
- Date/time selection
- Party size configuration
- Special requests
- QR code confirmation
- Reservation management

#### 8. **QR Menu System**
- Scan QR code at restaurant table
- Automatic table identification
- Direct ordering from table
- In-app payment option
- No waiter needed

#### 9. **AI Chatbot Support**
- 24/7 customer assistance
- Common questions about menu and orders
- Allergen information
- Delivery information
- Promo code updates
- Order status inquiries

#### 10. **User Profile**
- Personal information management
- Order history
- Favorite items
- Saved addresses
- Loyalty program dashboard
- Account settings

### Admin Dashboard

#### 1. **Dashboard Overview**
- Daily order count
- Revenue tracking
- Active users
- Top-selling dishes
- Peak order times
- Recent orders feed

#### 2. **Order Management**
- View all orders with filtering
- Status updates (Pending → Cooking → Ready → Delivery → Done)
- Customer details and delivery address
- Order items and special requests
- Real-time order tracking

#### 3. **Menu Management**
- Add/edit/delete menu items
- Category management
- Price and promotion setup
- Calorie and portion information
- Sales tracking per item
- Image uploads

#### 4. **Reservations**
- View all table reservations
- Calendar view by date
- Table status management
- Confirmation/cancellation
- QR code generation
- Special request notes

#### 5. **Promotions & Discounts**
- Create and manage promo codes
- Set discount percentage or fixed amount
- Minimum order requirements
- Target user segments
- Usage tracking
- Expiry management

#### 6. **Analytics**
- Daily/monthly revenue charts
- Best-selling dishes analysis
- Peak hours identification
- Customer retention rates
- Top customers
- Trends and patterns

## Technology Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

### Backend & Database
- **Supabase** - PostgreSQL database + Auth
- **Row Level Security** - Data protection
- **Real-time Subscriptions** - Live updates

### AI & Features
- **AI Chatbot** - NLP-based customer support
- **Analytics Engine** - Order and revenue tracking
- **Push Notifications** - Order updates
- **Location Services** - Delivery tracking

## Database Schema

### Core Tables
- **users** - User profiles with loyalty system
- **categories** - Menu categories
- **products** - Menu items
- **orders** - Order records
- **order_items** - Items in orders
- **addresses** - User delivery addresses
- **reservations** - Table reservations
- **tables** - Restaurant tables with QR codes
- **reviews** - Customer reviews and ratings
- **promocodes** - Discount codes
- **loyalty_points** - User rewards
- **notifications** - Push notification log

## Security

### Row Level Security (RLS)
- Users can only access their own data
- Admin users have elevated permissions
- Sensitive data encrypted
- Public access for menus and categories

### Authentication
- Phone-based verification
- OTP security
- Session management
- Secure token handling

## Project Structure

```
src/
├── admin/                  # Admin dashboard
│   ├── AdminDashboard.tsx
│   └── views/
│       ├── DashboardView.tsx
│       ├── OrdersView.tsx
│       ├── MenuView.tsx
│       ├── ReservationsView.tsx
│       └── PromotionsView.tsx
├── screens/               # Mobile app screens
│   ├── SplashScreen.tsx
│   ├── LanguageSelectScreen.tsx
│   ├── AuthScreen.tsx
│   ├── HomeScreen.tsx
│   ├── CartScreen.tsx
│   ├── CheckoutScreen.tsx
│   ├── OrderTrackingScreen.tsx
│   ├── ProfileScreen.tsx
│   └── ChatScreen.tsx
├── contexts/              # React contexts
│   ├── AuthContext.tsx
│   ├── LanguageContext.tsx
│   └── CartContext.tsx
├── lib/                   # Utilities
│   └── supabase.ts
├── services/              # Business logic
│   └── aiService.ts
└── App.tsx               # Root component
```

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd tezkor
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
# .env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

4. Start development server
```bash
npm run dev
```

5. Build for production
```bash
npm run build
```

## Mobile App Flow

1. **Splash Screen** → Animated loading
2. **Language Selection** → Choose Uzbek/Russian/English
3. **Authentication** → Phone login or guest mode
4. **Home Screen** → Browse menu, promotions, recommended dishes
5. **Product Details** → View full info, add to cart
6. **Cart** → Review items, adjust quantities
7. **Checkout** → Select delivery type, address, payment method
8. **Order Tracking** → Real-time status updates
9. **Profile** → View history, manage account

## Admin Dashboard Flow

1. **Dashboard** → View key metrics and recent orders
2. **Orders** → Manage and track all orders
3. **Menu** → Add/edit products and categories
4. **Reservations** → Manage table bookings
5. **Promotions** → Create discount campaigns

## AI Chatbot Capabilities

- Product recommendations
- Allergen information
- Delivery details
- Promo code updates
- Order status inquiries
- General FAQ responses
- 24/7 availability

## Multi-Language Support

- **Uzbek (uz)** - Primary language
- **Russian (ru)** - Secondary language
- **English (en)** - International language

All interfaces, menus, and notifications support all three languages.

## Loyalty Program

- **Bronze** - Default level, standard rewards
- **Silver** - 100+ loyalty points earned
- **Gold** - 500+ loyalty points earned
- **Platinum** - 1000+ loyalty points earned

Perks include:
- Discounts on orders
- Free delivery on certain orders
- Birthday special offers
- Priority customer support

## Payment Methods

- **Cash** - Pay to delivery driver
- **Card** - Debit/credit card payment
- **Online** - Integrated payment gateway (future)
- **Wallet** - In-app wallet system (future)

## Delivery Options

- **Home Delivery** - Standard delivery to your address
- **Pickup** - Collect from restaurant
- **Dine-in** - Order from table at restaurant

## Notifications

Push notifications for:
- Order status updates
- Promo code updates
- Loyalty rewards
- Birthday specials
- Restaurant announcements

## Performance Optimizations

- Lazy loading of product images
- Memoized components
- Optimized database queries with indexes
- Real-time subscriptions for live updates
- Efficient state management with contexts

## Accessibility

- Mobile-first responsive design
- High contrast colors
- Keyboard navigation support
- Screen reader friendly
- Touch-optimized interfaces

## Future Enhancements

- AI recommendation engine
- Video menu previews
- Augmented reality food preview
- Social features (sharing, reviews)
- Integration with payment gateways
- Driver app for deliveries
- Advanced analytics dashboard
- Multi-restaurant chain support

## Support

For issues or feature requests, contact:
- Email: support@tezkor.uz
- Phone: +998 (90) 123-45-67
- Chat: In-app AI chatbot

## License

Proprietary - All rights reserved

---

Built with ❤️ for food lovers in Central Asia
