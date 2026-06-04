import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from './features/shared/layouts/MainLayout';
import HomePage from './features/home/pages/HomePage';
import ListenDashboard from './features/listen/pages/ListenDashboard';
import CategoryPlaylistPage from './features/listen/pages/CategoryPlaylistPage';
import ProfilePage from './features/profile/pages/ProfilePage';
import EditProfilePage from './features/profile/pages/EditProfilePage';
import AstrologyPage from './features/astrology/pages/AstrologyPage';
import CalendarPage from './features/calendar/pages/CalendarPage';
import ToolsPage from './features/tools/pages/ToolsPage';
import PanchangDetailsPage from './features/tools/pages/PanchangDetailsPage';
import ChineseHoroscopePage from './features/tools/pages/ChineseHoroscopePage';
import FreeKundliPage from './features/tools/pages/FreeKundliPage';
import KundliMatchPage from './features/tools/pages/KundliMatchPage';
import MuhurthFinderPage from './features/tools/pages/MuhurthFinderPage';
import LoveCalculatorPage from './features/tools/pages/LoveCalculatorPage';
import VastuCompassPage from './features/tools/pages/VastuCompassPage';
import BabyNameFinderPage from './features/tools/pages/BabyNameFinderPage';
import BabyNamesResultPage from './features/tools/pages/BabyNamesResultPage';
import GemstoneFinderPage from './features/tools/pages/GemstoneFinderPage';
import GemstoneResultPage from './features/tools/pages/GemstoneResultPage';
import ChatListPage from './features/astrology/pages/ChatListPage';
import ChatRoomPage from './features/astrology/pages/ChatRoomPage';
import WellBeingPage from './features/well-being/pages/WellBeingPage';
import LiveSessionsPage from './features/well-being/pages/LiveSessionsPage';
import LiveSessionDetailsPage from './features/well-being/pages/LiveSessionDetailsPage';
import LiveSessionRoomPage from './features/well-being/pages/LiveSessionRoomPage';
import MantraPage from './features/well-being/pages/MantraPage';
import HealingPage from './features/well-being/pages/HealingPage';
import DailyTarotPage from './features/home/pages/specializations/tarot/DailyTarotPage';
import YesOrNoPage from './features/home/pages/specializations/tarot/YesOrNoPage';
import YesOrNoCardsPage from './features/home/pages/specializations/tarot/CardsListPage';
import TarotResultPage from './features/home/pages/specializations/tarot/TarotResultPage';
import EPoojaListPage from './features/well-being/pages/EPoojaListPage';
import EPoojaDetailPage from './features/well-being/pages/EPoojaDetailPage';
import VastuListPage from './features/well-being/pages/VastuListPage';
import VastuDetailPage from './features/well-being/pages/VastuDetailPage';
import BookingSlotPage from './features/well-being/pages/BookingSlotPage';
import BookingDetailPage from './features/well-being/pages/BookingDetailPage';
import MyWalletPage from './features/wallet/pages/MyWalletPage';
import AddMoneyPage from './features/wallet/pages/AddMoneyPage';
import PaymentOptionPage from './features/wallet/pages/PaymentOptionPage';


import PublicRoute from './routes/PublicRoute';
import ProtectedRoute from './routes/ProtectedRoute';

import LoginView from './features/auth/pages/login/views/login-view';
import OtpView from './features/auth/pages/login/views/otp-view';
import OnboardingFlow from './features/auth/pages/onboarding';
import ChooseRole from './features/auth/pages/onboarding/ChooseRole';
import LanguageSelection from './features/auth/pages/onboarding/LanguageSelection';
import NameInput from './features/auth/pages/onboarding/NameInput';
import GenderInput from "./features/auth/pages/onboarding/GenderInput";
import MaritalInput from "./features/auth/pages/onboarding/customer/MaritalInput";
import PlaceInput from "./features/auth/pages/onboarding/customer/PlaceInput";
import TimeInput from "./features/auth/pages/onboarding/customer/TimeInput";
import DobInput from "./features/auth/pages/onboarding/customer/DobInput";
import CardReadingView from "./features/auth/pages/onboarding/customer/CardReadingView";
import PalmInput from "./features/auth/pages/onboarding/customer/palminput";
import LocationInput from "./features/auth/pages/onboarding/LocationInput";
import MobileInput from "./features/auth/pages/onboarding/customer/MobileInput";

import AstroBioInput from "./features/auth/pages/onboarding/astrologer/BioInput";
import AstroExperienceInput from "./features/auth/pages/onboarding/astrologer/ExperienceInput";
import AstroCertifications from "./features/auth/pages/onboarding/astrologer/Certifications";
import ProfilePhotoUpload from "./features/auth/pages/onboarding/ProfilePhotoUpload";
import AstroPricing from "./features/auth/pages/onboarding/astrologer/PricingInput";
import AstroLanguageInput from "./features/auth/pages/onboarding/astrologer/LanguageInput";
import PrivacyPolicy from './features/auth/pages/legal/PrivacyPolicy';
import TermsOfService from './features/auth/pages/legal/TermsOfService';

import SpecializationsPage from './features/home/pages/SpecializationsPage';
import NumerologyServicesPage from './features/home/pages/specializations/NumerologyServicesPage';
import AstrovlogsPage from './features/astrovlogs/pages/AstrovlogsPage';
import ComingSoonPage from './features/shared/pages/ComingSoonPage';
import MangalDoshPage from './features/tools/pages/MangalDoshPage';

import DyaansPage from './features/well-being/pages/DyaansPage';
import ShubhDinFinderPage from './features/tools/pages/ShubhDinFinderPage';
import ShubhDinResultPage from './features/tools/pages/ShubhDinResultPage';
import OrderHistoryPage from './features/orders/pages/OrderHistoryPage';
import OrderDetailPage from './features/orders/pages/OrderDetailPage';
import NumerologyCalculatorPage from './features/tools/pages/NumerologyCalculatorPage';
import PremiumPage from './features/premium/pages/PremiumPage';
import CardsListPage from './features/home/pages/specializations/tarot/CardsListPage';
import { GlobalLoader } from './components/common/GlobalLoader';

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      { path: "/test-page", element: <GlobalLoader fullScreen={true} /> },
      { path: "/login", element: <LoginView /> },
      { path: "/otp-verify", element: <OtpView /> },
      { path: "/privacy-policy", element: <PrivacyPolicy /> },
      { path: "/terms-of-service", element: <TermsOfService /> },
      {
        path: "/onboarding",
        element: <OnboardingFlow />,
        children: [
          { path: "language", element: <LanguageSelection /> },
          { path: "location", element: <LocationInput /> },
          // ---- CUSTOMER FLOW ----
          { path: "name", element: <NameInput /> },
          { path: "dob", element: <DobInput /> },
          { path: "time", element: <TimeInput /> },
          { path: "place", element: <PlaceInput /> },
          { path: "gender", element: <GenderInput /> },
          { path: "relation", element: <MaritalInput /> },
          { path: "mobile", element: <MobileInput /> },
          { path: "profile-photo", element: <ProfilePhotoUpload /> },
          { path: "9", element: <CardReadingView /> },

          // ---- ASTROLOGER FLOW ----
          { path: "astro-1", element: <AstroBioInput /> },
          { path: "astro-2", element: <AstroExperienceInput /> },
          { path: "astro-3", element: <AstroCertifications /> },
          { path: "astro-4", element: <ProfilePhotoUpload /> },
          { path: "astro-5", element: <AstroPricing /> },
          { path: "astro-6", element: <AstroLanguageInput /> },
        ],
      },
    ]
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/',
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: 'home',
            element: <HomePage />,
          },
          { path: 'home/daily-tarot', element: <DailyTarotPage /> },
          { path: 'home/daily-tarot/yes-or-no', element: <YesOrNoPage /> },
          { path: 'home/daily-tarot/cards', element: <CardsListPage /> },
          { path: 'home/daily-tarot/result', element: <TarotResultPage /> },
          { path: 'home/astrovlogs', element: <AstrovlogsPage /> },
          { path: 'home/numerology-calculator', element: <NumerologyCalculatorPage /> },
          { path: 'home/premium', element: <PremiumPage /> },
          {
            path: 'specializations',
            element: <SpecializationsPage />,
          },
          {
            path: 'calendar',
            element: <CalendarPage />,
          },
          {
            path: 'listen',
            element: <ListenDashboard />,
          },
          {
            path: 'listen/:categoryId',
            element: <CategoryPlaylistPage />,
          },
          {
            path: 'astrology',
            element: <AstrologyPage />,
          },
          {
            path: 'tools',
            element: <ToolsPage />,
          },
          {
            path: 'tools/panchang',
            element: <PanchangDetailsPage />,
          },
          {
            path: 'tools/chinese-horoscope',
            element: <ChineseHoroscopePage />,
          },
          {
            path: 'tools/free-kundli',
            element: <FreeKundliPage />,
          },
          {
            path: 'tools/kundli-match',
            element: <KundliMatchPage />,
          },
          {
            path: 'tools/muhurth-finder',
            element: <MuhurthFinderPage />,
          },
          {
            path: 'tools/love-calculator',
            element: <LoveCalculatorPage />,
          },
          {
            path: 'tools/mangal-dosha',
            element: <MangalDoshPage />,
          },
          {
            path: 'tools/vastu-compass',
            element: <VastuCompassPage />,
          },
          {
            path: 'tools/gemstone-finder',
            element: <GemstoneFinderPage />,
          },
          {
            path: 'tools/gemstone-finder/results',
            element: <GemstoneResultPage />,
          },
          {
            path: 'tools/shubh-din',
            element: <ShubhDinFinderPage />,
          },
          {
            path: 'tools/shubh-din/results',
            element: <ShubhDinResultPage />,
          },
          {
            path: 'tools/baby-names',
            element: <BabyNameFinderPage />,
          },
          {
            path: 'tools/baby-names/results',
            element: <BabyNamesResultPage />,
          },
          {
            path: 'astrology/chats',
            element: <ChatListPage />,
          },
          {
            path: 'astrology/chat/:id',
            element: <ChatRoomPage />,
          },
          {
            path: 'well-being',
            element: <WellBeingPage />,
          },
          {
            path: 'well-being/live',
            element: <LiveSessionsPage />,
          },
          {
            path: 'well-being/live/room',
            element: <LiveSessionRoomPage />,
          },
          {
            path: 'well-being/live/:id',
            element: <LiveSessionDetailsPage />,
          },
          {
            path: 'well-being/mantras',
            element: <MantraPage />,
          },
          {
            path: 'well-being/healing',
            element: <HealingPage />,
          },
          {
            path: 'well-being/epooja',
            element: <EPoojaListPage />,
          },
          {
            path: 'well-being/epooja/:id',
            element: <EPoojaDetailPage />,
          },
          {
            path: 'well-being/vastu',
            element: <VastuListPage />,
          },
          {
            path: 'well-being/vastu/:id',
            element: <VastuDetailPage />,
          },
          {
            path: 'well-being/book/:type/:id',
            element: <BookingSlotPage />
          },
          {
            path: 'numerology',
            element: <NumerologyServicesPage />,
          },
          {
            path: 'well-being/book-detail/:type/:id',
            element: <BookingDetailPage />
          },
          {
            path: 'well-being/dyaan',
            element: <DyaansPage />,
          },
          {
            path: 'profile',
            element: <ProfilePage />,
          },
          {
            path: 'profile/edit',
            element: <EditProfilePage />,
          },
          {
            path: 'wallet',
            element: <MyWalletPage />,
          },
          {
            path: 'wallet/add-money',
            element: <AddMoneyPage />,
          },
          {
            path: 'wallet/payment',
            element: <PaymentOptionPage />,
          },
          {
            path: 'coming-soon',
            element: <ComingSoonPage />,
          },
          {
            path: 'orders',
            element: <OrderHistoryPage />,
          },
          {
            path: 'orders/:type/:id',
            element: <OrderDetailPage />,
          },
        ],
      },
    ]
  },
  { path: "*", element: <Navigate to="/login" replace /> }
]);
