# Ocean Ecommerce Platform - Testing Guide

This guide will help you set up and test the Ocean ecommerce platform locally.

---

## 📋 Prerequisites Checklist

Before you start, you'll need:

- [ ] **Node.js 18+** - [Download from nodejs.org](https://nodejs.org/)
- [ ] **PostgreSQL database** (choose one option below)
- [ ] **Code editor** (VS Code recommended)
- [ ] **Web browser** (Chrome/Edge for best dev tools)

---

## 🚀 Step-by-Step Setup

### Step 1: Install Node.js

1. **Download Node.js**:
   - Visit https://nodejs.org/
   - Download the **LTS version** (18.x or 20.x)
   - Run the installer
   - Accept all defaults

2. **Verify Installation**:
   ```powershell
   node --version
   # Should show: v18.x.x or v20.x.x
   
   npm --version
   # Should show: 9.x.x or 10.x.x
   ```

---

### Step 2: Set Up Database

**Option A: Local PostgreSQL (Recommended for testing)**

1. Download PostgreSQL from https://www.postgresql.org/download/windows/
2. Install with default settings
3. Remember the password you set for the `postgres` user
4. PostgreSQL will run on port 5432

**Option B: Docker (If you have Docker Desktop)**

```powershell
docker run --name ocean-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=ocean_db -p 5432:5432 -d postgres:15
```

**Option C: Cloud Database (Easiest, no local install)**

Free options:
- **Supabase**: https://supabase.com/ (recommended)
- **Railway**: https://railway.app/
- **Neon**: https://neon.tech/

After creating, copy your connection string (looks like: `postgresql://user:pass@host:5432/database`)

---

### Step 3: Install Project Dependencies

Open PowerShell and navigate to the project:

```powershell
cd C:\Users\ADMIN\Desktop\snake_game\ocean

# Install all dependencies (this may take 2-3 minutes)
npm install
```

You should see a progress bar and eventually "added XXX packages".

---

### Step 4: Configure Environment Variables

1. **Copy the example file**:
   ```powershell
   copy .env.example .env
   ```

2. **Edit `.env` file** (use Notepad or your editor):

   **Minimum Required Configuration:**
   ```env
   # Database - CHANGE THIS to your actual database connection
   DATABASE_URL="postgresql://postgres:password@localhost:5432/ocean_db"
   
   # NextAuth - Generate a secret
   NEXTAUTH_SECRET="your-super-secret-key-here-change-this"
   NEXTAUTH_URL="http://localhost:3000"
   
   # App
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

   **To generate a secure secret** (optional but recommended):
   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```

3. **Optional - Stripe (if you want to test checkout later)**:
   - Create account at https://stripe.com/
   - Get test keys from https://dashboard.stripe.com/test/apikeys
   ```env
   STRIPE_PUBLIC_KEY="pk_test_..."
   STRIPE_SECRET_KEY="sk_test_..."
   ```

---

### Step 5: Initialize Database

Run these commands in order:

```powershell
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma migrate dev --name init

# Seed sample data (products, categories, users)
npx prisma db seed
```

**Expected Output:**
```
✓ Created admin user: admin@ocean.com
✓ Created customer user: customer@example.com
✓ Created categories
✓ Created product: Wave Runner Pro Surfboard
✓ Created product: Coral Reef Shortboard
...
🎉 Seeding completed successfully!

📝 Test credentials:
   Admin: admin@ocean.com / admin123
   Customer: customer@example.com / customer123
```

---

### Step 6: Start Development Server

```powershell
npm run dev
```

**Expected Output:**
```
▲ Next.js 14.1.0
- Local:        http://localhost:3000
- Ready in 2.3s
```

---

## ✅ Testing Checklist

### 1. Homepage Test

**URL**: http://localhost:3000

**What to Check:**
- [ ] Page loads without errors
- [ ] Ocean gradient hero section displays
- [ ] "Shop Now" and "Learn More" buttons are visible
- [ ] Three feature icons show (Truck, Shield, Waves)
- [ ] Four category cards display with images
- [ ] Featured products section shows placeholder products
- [ ] Footer displays with social media icons
- [ ] Header shows logo, search bar, cart icon

**Expected Appearance:**
- Deep blue ocean-themed colors
- Smooth hover effects on cards
- Responsive layout (try resizing browser)

---

### 2. Shop Page Test

**URL**: http://localhost:3000/shop

**What to Check:**
- [ ] Product grid displays with 12 products
- [ ] Each product card shows:
  - Product image (or placeholder)
  - Product name
  - Price in USD format
  - "Add to Cart" button
- [ ] Left sidebar shows filters:
  - Category checkboxes (Surfing, Diving, Beachwear, Accessories)
  - Price range slider
- [ ] Sort dropdown works (Newest, Price Low-High, etc.)
- [ ] Clicking a product card navigates (will 404 for now - that's expected)
- [ ] "Load More" button appears if more than 12 products

**Test Filtering:**
1. Check "Surfing" category → Should show 3 surfing products
2. Adjust price slider → Click "Apply Filters"
3. Change sort to "Price: Low to High" → Products reorder

---

### 3. Shopping Cart Test

**URL**: http://localhost:3000/cart

**Initial State:**
- [ ] Shows "Your cart is empty" message
- [ ] Shows shopping bag icon
- [ ] "Continue Shopping" button works

**Adding Items:**
1. Go to `/shop`
2. Click "Add to Cart" on any product
3. Header cart icon should update with count
4. Navigate to `/cart`

**Cart Page Checks:**
- [ ] Product appears in cart with image
- [ ] Product name and price display
- [ ] Quantity controls work:
  - [ ] Click "+" button → quantity increases
  - [ ] Click "-" button → quantity decreases
  - [ ] Price updates automatically
- [ ] "Remove" (X) button works
- [ ] Order summary calculates correctly:
  - Subtotal = quantity × price
  - Shipping = FREE if >$50, else $5.99
  - Tax = 10% of subtotal
  - Total = subtotal + shipping + tax
- [ ] "Proceed to Checkout" button appears
- [ ] "Clear Cart" button empties cart

---

### 4. Component Tests

**Header:**
- [ ] Logo links to homepage
- [ ] Search bar is visible (not functional yet)
- [ ] Cart icon shows item count
- [ ] All navigation links work
- [ ] Responsive on mobile (hamburger menu shows)

**Footer:**
- [ ] All links are present
- [ ] Social media icons visible
- [ ] Newsletter input appears
- [ ] Copyright year is 2025

---

### 5. Database Verification

**Option A: Prisma Studio (Visual Interface)**

```powershell
npx prisma studio
```

Opens at http://localhost:5555

**What to Check:**
- [ ] `Product` table has 12 records
- [ ] `Category` table has 4 records (Surfing, Diving, Beachwear, Accessories)
- [ ] `User` table has 2 records (admin, customer)
- [ ] `ProductImage` table has images linked to products
- [ ] `ProductVariant` table has variants

**Option B: Query Database Directly**

```powershell
# Count products
npx prisma db execute --stdin <<< "SELECT COUNT(*) FROM \"Product\";"

# List categories
npx prisma db execute --stdin <<< "SELECT * FROM \"Category\";"
```

---

### 6. Browser Console Check

1. Open browser DevTools (F12)
2. Check **Console** tab:
   - [ ] No red errors
   - [ ] May see network requests (normal)
   
3. Check **Network** tab:
   - [ ] HTTP status codes are 200 (success)
   - [ ] API calls to `/api/trpc/*` work
   
4. Check **Application** tab → Local Storage:
   - [ ] `ocean-cart-storage` appears after adding items to cart
   - [ ] Contains cart data in JSON format

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot find module 'next'"

**Solution**: Dependencies not installed
```powershell
npm install
```

---

### Issue: "Error: P1001: Can't reach database server"

**Solutions**:
1. Check PostgreSQL is running:
   ```powershell
   # Check if running
   Get-Service postgresql*
   
   # Start if stopped
   Start-Service postgresql-x64-15
   ```

2. Verify `DATABASE_URL` in `.env` is correct
3. Test connection:
   ```powershell
   npx prisma db pull
   ```

---

### Issue: "Prisma Client did not initialize yet"

**Solution**: Generate Prisma Client
```powershell
npx prisma generate
```

---

### Issue: Port 3000 already in use

**Solution**: Kill the process or use different port
```powershell
# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
$env:PORT=3001; npm run dev
```

---

### Issue: Images not loading (404 or broken)

**Expected Behavior**: Images from Unsplash may not load due to CORS or network. This is normal for development.

**Solution**: Images will work better when deployed, or configure Cloudinary later.

---

## 📸 Visual Testing

Take screenshots or verify these visual elements:

**Color Scheme:**
- Primary buttons: Ocean blue (#0A4B78)
- Secondary buttons: Teal (#14B8A6)
- Hover effects: Cards lift slightly (-4px transform)
- Gradients: Blue-to-dark-blue on hero

**Typography:**
- Headers: Bold, clear hierarchy
- Body text: Readable, comfortable spacing
- Font: Inter (should load from Google Fonts)

**Responsiveness:**
Test at these widths:
- Mobile: 375px
- Tablet: 768px
- Desktop: 1024px
- Large: 1440px

---

## ✨ Expected vs. Not Yet Working

### ✅ Should Work:
- Homepage loads
- Product listing displays
- Filters work (category, price, sort)
- Cart add/remove/update
- Cart calculations
- Navigation between pages
- Responsive design
- Data persists in localStorage

### ❌ Not Yet Implemented:
- Product detail page (404)
- User login/registration
- Checkout process
- Stripe payments
- User dashboard
- Admin panel
- Wishlist functionality
- Product reviews
- Search functionality

---

## 🎯 Success Criteria

Your setup is successful if:

1. ✅ Server starts without errors
2. ✅ Homepage displays with ocean theme
3. ✅ Shop page shows 12 products
4. ✅ Can add products to cart
5. ✅ Cart calculates totals correctly
6. ✅ No console errors (warnings OK)
7. ✅ Database has seeded data

---

## 📊 Performance Check

Optional but recommended:

1. Open Chrome DevTools
2. Go to **Lighthouse** tab
3. Click "Generate report"

**Expected Scores:**
- Performance: 80-100
- Accessibility: 90-100
- Best Practices: 90-100
- SEO: 90-100

---

## 🔍 Debug Mode

If something isn't working, enable verbose logging:

```powershell
# Run with debug mode
$env:DEBUG="*"; npm run dev
```

Check the terminal output for detailed logs.

---

## 📝 Testing Workflow

**Quick 5-Minute Test:**
1. Start server: `npm run dev`
2. Open http://localhost:3000
3. Navigate to /shop
4. Add 2-3 items to cart
5. Go to /cart
6. Verify calculations
7. Test quantity controls

**Full Test (15-20 minutes):**
1. Complete quick test above
2. Test all filters and sorting
3. Open Prisma Studio
4. Check browser console
5. Test responsive design
6. Review each page section
7. Verify database records

---

## 🎉 Next Steps After Testing

Once everything works:

1. **Take screenshots** of working pages
2. **Report any issues** you find
3. **Continue development**:
   - Product detail page
   - Authentication pages
   - Checkout flow
   - Admin panel

4. **Or deploy** to see it live:
   ```powershell
   # Deploy to Vercel
   npm i -g vercel
   vercel
   ```

---

## 💡 Tips

- **Hot Reload**: Changes to code auto-refresh the browser
- **Ctrl+C**: Stop the dev server
- **F5**: Refresh browser if something looks stuck
- **F12**: Open DevTools for debugging
- **Clear Cache**: Hard refresh with Ctrl+Shift+R

---

**Happy Testing! 🌊**

If you encounter any issues not covered here, check the browser console and terminal output for error messages.
