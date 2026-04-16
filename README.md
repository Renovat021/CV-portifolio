# Ocean Ecommerce Platform 🌊

A modern, full-stack ecommerce platform built with Next.js 14, featuring an ocean-inspired aesthetic and production-ready architecture.

![Ocean Store](https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200&h=300&fit=crop)

## ✨ Features

### Core Ecommerce
- 🛍️ **Product Catalog** - Browse products with advanced filtering and sorting
- 🔍 **Search & Filters** - Category, price range, and keyword search
- 🛒 **Shopping Cart** - Persistent cart with optimistic updates
- 💳 **Stripe Checkout** - Secure payment processing with Stripe Elements
- 📦 **Order Management** - Complete order lifecycle tracking
- ⭐ **Reviews & Ratings** - Customer reviews with moderation
- ❤️ **Wishlist** - Save favorites for later

### User Features
- 🔐 **Authentication** - Email/password + Google OAuth via NextAuth.js
- 👤 **User Dashboard** - Order history, addresses, account settings
- 📍 **Address Management** - Multiple shipping/billing addresses

### Admin Panel
- 📊 **Dashboard** - Sales overview and key metrics
- 📦 **Product Management** - Full CRUD operations
- 🛒 **Order Processing** - Update order status, process refunds
- 👥 **Customer Management** - View customer data
- 📈 **Analytics** - Sales charts and reports

### Technical Highlights
- ⚡ **Next.js 14 App Router** - Server-side rendering and static generation
- 🔄 **tRPC** - End-to-end typesafe APIs
- 🗄️ **PostgreSQL + Prisma** - Type-safe database access
- 🎨 **Tailwind CSS + shadcn/ui** - Beautiful, accessible components
- 🌊 **Ocean-Themed Design** - Calm, professional aesthetic
- 📱 **Responsive** - Mobile-first design
-  **SEO Optimized** - Meta tags, structured data, sitemaps

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm 9+
- PostgreSQL database (local or cloud)
- Stripe account (for payments)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ocean
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ocean_db"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-generate-with-openssl"
NEXTAUTH_URL="http://localhost:3000"

# Stripe
STRIPE_PUBLIC_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# OAuth (optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

4. **Initialize the database**
```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed database with sample data
npx prisma db seed
```

5. **Start the development server**
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your app! 🎉

### Test Credentials

After seeding, you can log in with:
- **Admin**: `admin@ocean.com` / `admin123`
- **Customer**: `customer@example.com` / `customer123`

## 🐳 Docker Setup

Run the entire stack with Docker:

```bash
docker-compose up
```

This starts:
- Next.js app on port 3000
- PostgreSQL on port 5432

## 📁 Project Structure

```
ocean/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Sample data
├── src/
│   ├── app/                   # Next.js App Router pages
│   │   ├── (auth)/           # Auth pages (login, register)
│   │   ├── shop/             # Product listing and details
│   │   ├── cart/             # Shopping cart
│   │   ├── checkout/         # Checkout flow
│   │   ├── account/          # User dashboard
│   │   ├── admin/            # Admin panel
│   │   └── api/              # API routes
│   ├── components/
│   │   ├── ui/               # Reusable UI components
│   │   ├── layout/           # Header, Footer, etc.
│   │   └── product/          # Product-specific components
│   ├── lib/                  # Utilities and helpers
│   ├── server/               # tRPC routers and backend logic
│   └── types/                # TypeScript type definitions
├── public/                   # Static assets
└── tests/                    # Test files
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **State Management**: Zustand (cart), React Query (server state)
- **Forms**: React Hook Form + Zod validation

### Backend
- **API**: tRPC (type-safe APIs)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **Payments**: Stripe

### DevOps
- **Containerization**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel (frontend) + Railway/Render (database)
- **Testing**: Jest (unit) + Playwright (E2E)

## 📚 Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server

# Database
npm run db:generate      # Generate Prisma client
npm run db:migrate       # Run migrations
npm run db:seed          # Seed database
npm run db:studio        # Open Prisma Studio

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # Run TypeScript compiler
npm run test             # Run unit tests
npm run test:e2e         # Run E2E tests
```

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `NEXTAUTH_SECRET` | Secret for session encryption | ✅ |
| `NEXTAUTH_URL` | App URL for callbacks | ✅ |
| `STRIPE_PUBLIC_KEY` | Stripe publishable key | ✅ |
| `STRIPE_SECRET_KEY` | Stripe secret key | ✅ |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret | ✅ |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | ❌ |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret | ❌ |

## 🎨 Design System

The Ocean theme uses a calming blue and teal color palette:

- **Primary**: Deep Ocean Blue (`#0A4B78`)
- **Secondary**: Teal Accent (`#14B8A6`)
- **Background**: Clean White
- **Typography**: Inter font family

## 📦 Database Schema

Key models:
- **User** - Authentication and profile
- **Product** - Product catalog with variants
- **Cart** - Shopping cart (persistent)
- **Order** - Order management with status tracking
- **Review** - Product reviews and ratings
- **Category** - Product categorization

See `prisma/schema.prisma` for complete schema.

## 🚀 Deployment

### Vercel (Recommended for Frontend)

1. Push code to GitHub
2. Import project to Vercel
3. Configure environment variables
4. Deploy!

Vercel automatically handles builds and deploys.

### Database Hosting

Choose one:
- **Vercel Postgres** (easiest with Vercel)
- **Railway** (PostgreSQL + auto-deploy)
- **Supabase** (PostgreSQL + additional features)
- **AWS RDS** (production-grade)

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Run with coverage
npm run test -- --coverage
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Icons from [Lucide](https://lucide.dev/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Images from [Unsplash](https://unsplash.com/)

---

**Built with ❤️ and 🌊 by the Ocean Team**
