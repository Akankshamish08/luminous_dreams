# Luminous Dreams – Premium E-commerce Website

A complete, modern, luxurious, and fully responsive e-commerce web application for **Luminous Dreams** — an artisanal lifestyle brand offering **Luxury Scented Candles** and **Handcrafted Handbags**.

---

## 💎 Brand Vision & Design Direction
- **Aesthetic**: Minimalist luxury, warm beige (`#FDFBF7`), cream (`#F7F3EB`), ivory (`#FAF7F2`), champagne gold (`#D4AF37` / `#B89260`), and deep espresso/onyx (`#1A1108`).
- **Typography**: Editorial serif headings (`Cormorant Garamond` & `Playfair Display`) paired with clean modern sans-serif (`Plus Jakarta Sans`).
- **Atmosphere**: Generous whitespace, refined micro-interactions, soft shadows, rounded product cards, and smooth image galleries.

---

## 🛠️ Technology Stack
- **Frontend**: React.js 18 (Vite 6)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Database**: Cloud Firestore
- **Authentication**: Firebase Authentication (Email/Password, User Profiles, Address Management)
- **Storage**: Firebase Storage (Security rules included)
- **Payment Gateway**: Configurable Online Payment (Integrated with Razorpay checkout and fallback simulator) + Cash on Delivery (COD)
- **State Management**: React Context API (`AuthContext`, `ProductContext`, `CartContext`, `WishlistContext`)

---

## 📦 Core Architecture & Feature Matrix

### 1. Storefront Experience
- **Header & Navbar**:
  - Centered brand emblem with "Maison de Luxe" subtitle.
  - Navigation links: Home, Candles, Handbags, About Us, Contact.
  - Live search modal with instant typing suggestions and product cards.
  - Wishlist icon with badge counter.
  - Shopping cart with live item count.
  - User account menu with one-click access to Profile, Order History, Admin Portal, and Sign Out.
  - Responsive mobile drawer menu.
  - Top announcement banner: *"Complimentary Luxury Gift Packaging • Free Express Delivery Over ₹2,500"*.
- **Home Page**:
  - Full-width hero banner: *"Bring Beauty Into Every Moment"* with action buttons and quality proof stats.
  - Two large featured category cards (*"Discover Our Candles"* and *"Explore Our Handbags"*) with high-res lifestyle imagery.
  - Best Sellers carousel/grid with instant Add to Cart and Wishlist toggling.
  - Gifting promotional banner: *"Make Every Moment Special"*.
  - New Arrivals showcase.
  - Brand Story narrative: *"A Little Luxury in Every Detail"*.
  - Customer Testimonials & Reviews with verified purchase badges.
  - Newsletter Subscription with instant Firestore sync.
- **Dedicated Category Pages**:
  - **Candles Page**: Scented candles, decorative ribbed pillars, gift sets, and luxury gold vessel candles.
  - **Handbags Page**: Italian leather totes, crescent shoulder bags, crossbody slings, and evening party clutches.
  - **Search, Filtering & Sorting**: Filter by subcategory, max price range slider, sort by popularity, newest, price low-to-high, and price high-to-low.
- **Product Details Page**:
  - Multi-image gallery with interactive thumbnail switching.
  - Olfactory fragrance notes (e.g. Dark Amber, Madagascar Vanilla, Cedarwood).
  - Size/variant selector (e.g., burn time specifications) & color swatch options.
  - Live stock status indicator (*"In Stock (X units)"*, *"Low Stock"*, *"Out of Stock"*).
  - Quantity selector.
  - Direct *"Buy Now"* flow and *"Add to Shopping Bag"*.
  - Authentic customer review system with submission form and 5-star ratings.
  - Complementary related products recommendation grid.

### 2. Cart, Checkout & Orders
- **Shopping Bag**:
  - Add/remove items, adjust quantities.
  - Dynamic free shipping progress bar (Free delivery threshold: ₹2,500).
  - Discount coupon engine:
    - `LUMINOUS10` – 10% off
    - `WELCOME500` – ₹500 off orders over ₹2,999
    - `LUXURY20` – 20% off orders over ₹4,999
- **Concierge Checkout Flow**:
  - Customer name, email, phone, street address, city, state, and 6-digit PIN code.
  - Saved delivery address picker for logged-in customers.
  - Option to save address to profile.
  - Payment methods:
    1. **Razorpay Online Payment** (Cards, UPI, Netbanking).
    2. **Cash on Delivery (COD)**.
- **Order Confirmation & Tracking**:
  - Unique order reference generator (e.g. `LD-92841`).
  - Auto-updates inventory stock in database.
  - 4-stage tracking timeline (*Confirmed ➔ Processing ➔ Shipped ➔ Delivered*).
  - Automated confirmation email notification trigger.
  - Complete order history page for customers.

### 3. Customer Authentication & Profile
- **Registration & Login** via Firebase Authentication.
- **Password Reset** flow.
- **Customer Profile**:
  - Manage personal details (name, email, phone).
  - Multi-address book (add, delete, set default).
  - One-click role switcher between Customer and Admin modes for seamless testing.

### 4. Admin Management Dashboard
- **Access Route**: `/admin` (Protected by `AdminRoute`).
- **Dashboard Overview**:
  - Key statistics: Total Revenue, Total Orders, Active Catalog Count, Registered Clients.
  - Category share distribution chart.
  - Recent orders pipeline with one-click status inspection.
- **Product Management**:
  - Add, edit, and delete products.
  - Multi-image URL inputs.
  - Category, subcategory, price, discount price, stock, and descriptions.
  - Mark products as Best Seller, Featured, or New Arrival.
- **Order Management**:
  - View all customer orders.
  - Filter by status (Confirmed, Processing, Shipped, Delivered, Cancelled).
  - Update order status dropdown.
  - Detailed customer and destination inspection modal.
- **Customer Management**:
  - View all registered users, contact info, total orders placed, and lifetime spend.
- **Review Management**:
  - View and delete customer reviews.
- **Coupon Management**:
  - Create new percentage or fixed discount coupons.
  - Set minimum order requirement, expiration dates, and active/inactive toggles.

---

## 🔑 Demo Access Credentials

| Role | Email | Password |
|---|---|---|
| **Administrator** | `admin@luminousdreams.com` | `Admin@Luminous2026` |
| **Customer** | `customer@lifestyle.com` | `Customer@2026` |

*Note: You can also use the **"One-Click Demo Credentials"** buttons on the Login page or the **Role Switcher** on the Profile page for instant access.*

---

## 🚀 Running the Project Locally

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 🔒 Firebase Security Rules
Production-ready Firestore rules (`firestore.rules`) and Storage rules (`storage.rules`) are included in the project root to ensure:
- Products, categories, reviews, and coupons are publicly readable.
- Only authenticated admins can create, edit, or delete catalog items, coupons, and orders.
- Customers can only read and manage their own orders and address records.

