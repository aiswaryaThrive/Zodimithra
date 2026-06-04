# Zodimithra — Astrology & Wellness Platform

A full-stack **astrology, wellness, and spirituality platform** connecting customers with astrologers, healers, pandits, and spiritual content. Built with **Laravel 12 REST API** backend and a **React 19 PWA** frontend.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | PHP 8.2+, Laravel 12, MySQL, Redis, Laravel Reverb (WebSockets) |
| **Frontend** | React 19, TypeScript 5.8, Vite 7, Tailwind CSS 4, shadcn/ui |
| **State** | Redux Toolkit 2.9, RTK Query, redux-persist |
| **Auth** | Laravel Sanctum (API tokens), OTP-based login |
| **Payments/Wallet** | bavix/laravel-wallet |
| **RBAC** | spatie/laravel-permission |
| **Realtime** | Laravel Reverb (WebSocket broadcasting) |
| **Integrations** | Zoom Meeting SDK, Prokerala Astrology API, Vedika API, FFmpeg |

---

## Project Structure

```
zodimithra/
├── zodiminds-backend/          # Laravel REST API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/    # API (33) + Admin (15) + Web controllers
│   │   │   ├── Middleware/
│   │   │   ├── Requests/       # Form validation
│   │   │   └── Resources/      # API transformers
│   │   ├── Models/             # 62 Eloquent models
│   │   └── Services/           # AI Chat, Zoom, Prokerala, FFmpeg, etc.
│   ├── config/                 # 19 configuration files
│   ├── database/
│   │   ├── migrations/         # 147 migration files
│   │   └── seeders/            # 9 database seeders
│   ├── routes/
│   │   ├── api.php             # 100+ REST API endpoints
│   │   ├── web.php             # Admin panel routes
│   │   └── auth.php            # Auth routes
│   ├── tests/                  # Pest/PHPUnit tests
│   ├── zodi_zodimithra.sql     # MySQL database dump (4.3 MB)
│   ├── composer.json
│   └── package.json            # Vite asset building
│
├── zodimind-pwa/               # React PWA Frontend
│   ├── src/
│   │   ├── components/         # Shared + shadcn/ui components
│   │   ├── features/           # 15 feature modules (auth, chat, home,
│   │   │                       #   library, profile, services, sessions,
│   │   │                       #   subscription, tasks, wallet, wellness...)
│   │   ├── routes/             # Route definitions (30+ routes)
│   │   ├── store/              # Redux store (auth, ai, chat, wallet...)
│   │   ├── types/              # TypeScript interfaces
│   │   └── config/             # Axios client, RTK Query base API
│   ├── package.json
│   └── vite.config.ts
│
└── README.md                   # This file
```

---

## Features

### 👤 Authentication & Onboarding
- **OTP-based login/registration** — Phone OTP verification
- **Multi-step onboarding** — Role selection (Customer / Astrologer), personal details (name, gender, DOB, time/place of birth, palm photo, card reading)
- **Astrologer onboarding** — Bio, experience, certifications, profile photo, pricing setup
- **JWT + Sanctum token auth** — Secure API access

### 🔮 Astrology Services
- **Horoscope** — Daily, weekly, monthly, yearly readings
- **Tarot Cards** — Browse all cards, daily draw, card of the day, yes/no readings
- **Vedic Astro Tarot** — Integrated with Prokerala & Vedika astrology APIs
- **Love Calculator** — Compatibility scoring
- **Shubh Din (Auspicious Day Finder)** — Find favorable dates
- **Nakshatra Finder** — Birth star calculation
- **Baby Name Generator** — Multi-language support (Malayalam, Hindi, Telugu, Bangla, Gujarati, Tamil)
- **Numerology Calculator** — Number analysis

### 💬 Chat & Communication
- **Real-time Astrologer Chat** — Paid per-second chat sessions with WebSocket broadcasting (Laravel Reverb)
- **AI Astrologer Chat** — AI-powered chat conversations
- **Chat Requests & Sessions** — Request-based chat flow

### 🧘 Wellness & Content
- **Wellbeing Hub** — Categorized wellness content
- **Audio Library** — Categorized listen items with play tracking
- **Content Library** — Articles with save/bookmark functionality
- **Astro Vlogs** — Video content with view tracking & streaming
- **Daily Mantras** — Daily mantra delivery
- **Mantra Collection** — Categorized mantras with creator search
- **Dhyana (Audio Therapy)** — Background music, vocal guides, session tracking (start/stop/complete)

### 📅 Booking & Services
- **E-Pooja** — Pooja categories, pooja booking, pandits, ratings
- **Vastu Shastra** — Vastu consultations, rules, booking, pandits
- **Healing Services** — Healer listings, session booking
- **Service Availability & Slots** — Date/slot-based scheduling
- **Events** — Create and manage events
- **Live Sessions (Zoom)** — Zoom Meeting SDK integration, scheduled live sessions
- **Task Assignment** — Astrologers assign tasks, customers update status

### 💰 Wallet & Subscriptions
- **Virtual Wallet** — Deposit, withdraw, transfer, transaction history (bavix/laravel-wallet)
- **Subscription Plans** — Tiered plans with feature access
- **Subscription Management** — Subscribe, usage tracking
- **Astrologer Payouts** — Payout management

### 🛠️ Admin Panel
- **Full CRUD** — Manage astrologers, customers, contents, live sessions, tags, specializations
- **Admin Settings** — Configurable app settings
- **Sub-Management** — Tarot cards, mantras, categories, creators, languages, healing services, poojas, vastu, dhyana, numerology, service availability

### 🎯 Role-Based Access
- **Customer role** — Browse services, book consultations, chat, access content
- **Astrologer role** — Accept chats, manage sessions, assign tasks, payout dashboard
- **Admin role** — Full management panel (Blade-based)

---

## Setup Instructions

### Prerequisites

- PHP 8.2+
- Composer 2.x
- Node.js 20+
- MySQL 8+
- Redis (optional, for queues/cache)
- FFmpeg (for video processing)

### 1. Clone & Navigate

```bash
git clone <repo-url> zodimithra
cd zodimithra
```

### 2. Backend Setup

```bash
cd zodiminds-backend

# Install PHP dependencies
composer install

# Install Node dependencies (for Vite asset building)
npm install

# Copy environment file
cp .env.example .env

# Generate app key
php artisan key:generate

# (Optional) Edit .env with your DB credentials
# DB_DATABASE=zodiminds
# DB_USERNAME=root
# DB_PASSWORD=your_password
```

#### Option A: Import the provided database dump (recommended)

The project includes a complete MySQL dump at `zodiminds-backend/zodi_zodimithra.sql`:

```bash
# Create the database
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS zodiminds"

# Import the dump
mysql -u root -p zodiminds < zodi_zodimithra.sql
```

#### Option B: Run migrations fresh

```bash
php artisan migrate
php artisan db:seed
```

### 3. Frontend Setup

```bash
cd zodimind-pwa

# Install dependencies
npm install
```

### 4. Configure Frontend API URL

Edit `zodimind-pwa/src/config/api.ts`:

```ts
// Toggle between local and production
const islocal = true; // Set to true for local development

// When islocal is true, it uses http://zodiminds-backend.test/api
// When false, it uses https://zodimithra.howincloud.com/api
```

### 5. Run Development Servers

#### Backend (runs all concurrently):

```bash
cd zodiminds-backend
composer run dev
# Starts: php artisan serve (port 8000) + queue:listen + pail (logs) + Vite HMR
```

Or manually:

```bash
php artisan serve              # API → http://localhost:8000
php artisan queue:listen       # Queue worker
npm run dev                    # Vite asset HMR
```

#### Frontend:

```bash
cd zodimind-pwa
npm run dev                    # Vite dev server → http://localhost:5173
```

### 6. Production Build

```bash
# Backend
cd zodiminds-backend && npm run build

# Frontend
cd zodimind-pwa && npm run build
```

---

## Testing

```bash
cd zodiminds-backend

# Run all tests (Pest PHP)
composer run test
# or
php artisan test
# or
./vendor/bin/pest

# Frontend linting
cd zodimind-pwa && npm run lint
```

Tests use an SQLite in-memory database (configured in `phpunit.xml`).

---

## Environment Variables

### Backend (`.env`)

| Variable | Description |
|---|---|
| `DB_DATABASE` | MySQL database name (default: `zodiminds`) |
| `DB_USERNAME` / `DB_PASSWORD` | Database credentials |
| `QUEUE_CONNECTION` | Queue driver (`database` or `redis`) |
| `BROADCAST_CONNECTION` | Broadcast driver (`reverb`, `pusher`, or `log`) |
| `ZOOM_CLIENT_ID` / `ZOOM_CLIENT_SECRET` | Zoom API credentials |
| `ZOOM_MEETING_SDK_KEY` / `ZOOM_MEETING_SDK_SECRET` | Zoom Meeting SDK credentials |
| `PROKERALA_LIVE_CLIENT_ID` / `PROKERALA_LIVE_CLIENT_SECRET` | Prokerala astrology API |
| `RESEND_KEY` | Resend email API key |
| `AWS_*` | AWS S3 credentials (for media storage) |

### Frontend

| Variable | Location | Description |
|---|---|---|
| `WEBSITE_API_URL` | `src/config/api.ts` | Backend API base URL |

---

## API Overview (Key Endpoints)

### Public

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/send-otp` | Send login OTP |
| POST | `/api/verify-otp` | Verify OTP & login |
| GET | `/api/pooja-categories` | List pooja categories |
| GET | `/api/vastu-categories` | List vastu categories |
| GET | `/api/numerology-services` | List numerology services |
| POST | `/api/baby-names/generate` | Generate baby names |

### Authenticated (Sanctum)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/astrologers` | List astrologers |
| GET | `/api/astrologers/{id}` | Astrologer profile |
| GET | `/api/zodiac` | Get zodiac sign |
| GET | `/api/daily-mantra` | Daily mantra |
| GET | `/api/tarot/cards` | All tarot cards |
| GET | `/api/tarot/daily-draw` | Daily tarot draw |
| GET | `/api/tarot/yes-no` | Yes/no tarot reading |
| POST | `/api/love-calculator` | Calculate love compatibility |
| POST | `/api/shubh-din/generate` | Find auspicious dates |
| GET | `/api/horoscope/{type}` | Horoscope (daily/weekly/monthly/yearly) |
| POST | `/api/ai/chat/start` | Start AI chat session |
| GET/POST | `/api/wallet/*` | Wallet operations |
| GET | `/api/subscription-plans` | List subscription plans |
| POST | `/api/healing/book` | Book healing session |
| POST | `/api/poojas/{id}/book` | Book pooja |
| POST | `/api/vastus/{id}/book` | Book vastu consultation |
| POST | `/api/numerology/calculate` | Calculate numerology |
| GET | `/api/chat/*` | Chat operations |
| POST | `/api/profile/update` | Update profile |

---

## Key Backend Packages

| Package | Purpose |
|---|---|
| `laravel/sanctum` | API token authentication |
| `spatie/laravel-permission` | Roles & permissions (RBAC) |
| `bavix/laravel-wallet` | Virtual wallet system |
| `laravel/reverb` | WebSocket broadcasting |
| `pbmedia/laravel-ffmpeg` | Video processing |
| `firebase/php-jwt` | JWT handling |
| `yajra/laravel-datatables` | Admin datatables |
| `pestphp/pest` | Testing framework |

---

## License

Proprietary — All rights reserved.
