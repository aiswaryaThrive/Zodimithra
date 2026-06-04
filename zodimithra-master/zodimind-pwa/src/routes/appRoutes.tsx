import { lazy } from "react";
import PublicRoute from "./PublicRoute";

const SplashScreen = lazy(
  () => import("@/features/common/splash-screen/SplashScreen")
);
const LoginView = lazy(
  () => import("@/features/auth/pages/login/views/login-view")
);
const OtpView = lazy(
  () => import("@/features/auth/pages/login/views/otp-view")
);

const GenderInput = lazy(
  () => import("@/features/auth/pages/onboarding/GenderInput")
);
const MaritalInput = lazy(
  () => import("@/features/auth/pages/onboarding/customer/MaritalInput")
);
const PlaceInput = lazy(
  () => import("@/features/auth/pages/onboarding/customer/PlaceInput")
);
const TimeInput = lazy(
  () => import("@/features/auth/pages/onboarding/customer/TimeInput")
);
const DobInput = lazy(
  () => import("@/features/auth/pages/onboarding/customer/DobInput")
);

const ChooseRole = lazy(
  () => import("@/features/auth/pages/onboarding/ChooseRole")
);
const CardReadingView = lazy(
  () => import("@/features/auth/pages/onboarding/customer/CardReadingView")
);
const PalmInput = lazy(
  () => import("@/features/auth/pages/onboarding/customer/palminput")
);
const ProtectedRoute = lazy(() => import("./ProtectedRoute"));
const MainLayout = lazy(() => import("@/layouts/MainLayout"));
const HomePage = lazy(() => import("@/features/home/pages/Home"));

import { Navigate } from "react-router-dom";
import OnboardingFlow from "@/features/auth/pages/onboarding";
import NameInput from "@/features/auth/pages/onboarding/NameInput";
import AstrologerList from "@/features/chat/pages/AstrologerList";
import Sessions from "@/features/sessions/Sessions";
import SessionDetails from "@/features/sessions/SessionDetails";
import AstrologerProfilePage from "@/features/astrologer/profile/astrologer-profile";

import ChatRoom from "@/features/chat/pages/ChatRoom";
import Profile from "@/features/profile/Profile";
import EditProfilePage from "@/features/profile/EditProfile";
import WalletPage from "@/features/wallet/Wallet";
import WellnessPage from "@/features/wellness/wellness-hub";
import TasksPage from "@/features/tasks/tasks";
import FullScreenLayout from "@/layouts/FullScreenLayout";
import LibraryPage from "@/features/library/Library";
import PalmReadingPage from "@/features/services/palm-reading/PalmReading";
import TantricHealingPage from "@/features/services/tantric-healing/TantricHealing";
import AstrologerPage from "@/features/services/service-page/astrologer-page";
import AiChatRoom from "@/features/chat/pages/AIChatRoom";
import LiveSession from "@/features/sessions/Livesession";
import NotificationsPage from "@/features/notification/notifications";
import ContentView from "@/features/wellness/components/content-view";
import SubscriptionPage from "@/features/subscription/subscription";
import AstroBioInput from "@/features/auth/pages/onboarding/astrologer/BioInput";
import AstroExperienceInput from "@/features/auth/pages/onboarding/astrologer/ExperienceInput";
import AstroCertifications from "@/features/auth/pages/onboarding/astrologer/Certifications";
import AstroProfileUpload from "@/features/auth/pages/onboarding/astrologer/ProfilePhotoUpload";
import AstroPricing from "@/features/auth/pages/onboarding/astrologer/PricingInput";
import AstroHome from "@/features/astrologer/home/AstroHome";
import { ChatPage } from "@/features/astrologer/chat/chat-page";
import { ContentPage } from "@/features/astrologer/content/ContentPage";
import { EditContent } from "@/features/astrologer/content/EditContent";
import { EditSession } from "@/features/astrologer/live-session/EditSession";
import { AssignTasksPage } from "@/features/astrologer/tasks/TasksPage";
import { ManageSessions } from "@/features/astrologer/live-session/ManageSession";
export const appRoutes = [
  // Splash
  { path: "/splash", element: <SplashScreen /> },

  // Public routes
  {
    element: <PublicRoute />,
    children: [
      { path: "/login", element: <LoginView /> },
      { path: "/otp-verify", element: <OtpView /> },

      // Onboarding
      {
        path: "/onboarding",
        element: <OnboardingFlow />,
        children: [
          { path: "1", element: <ChooseRole /> },
          { path: "2", element: <NameInput /> },
          { path: "3", element: <GenderInput /> },
          // ---- CUSTOMER FLOW ----
          { path: "4", element: <MaritalInput /> },
          { path: "5", element: <DobInput /> },
          { path: "6", element: <TimeInput /> },
          { path: "7", element: <PlaceInput /> },
          { path: "8", element: <PalmInput /> },
          { path: "9", element: <CardReadingView /> },

          // ---- ASTROLOGER FLOW ----
          { path: "astro-1", element: <AstroBioInput /> },
          { path: "astro-2", element: <AstroExperienceInput /> },
          { path: "astro-3", element: <AstroCertifications /> },
          { path: "astro-4", element: <AstroProfileUpload /> },
          { path: "astro-5", element: <AstroPricing /> },
        ],
      },
    ],
  },

  // Protected routes
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: "/home", element: <HomePage />, roles: ["customer"] },
          { path: "/edit-profile", element: <EditProfilePage /> },
          { path: "/astrologer-home", element: <AstroHome />, roles: ["astrologer"] },
        ],
      },


      { path: '/live-session', element: <LiveSession /> },

      {
        element: <FullScreenLayout />,
        children: [
          { path: "/chat/:id", element: <ChatRoom />, roles: ["customer"] },
          { path: "/library", element: <LibraryPage /> },
          { path: "/palm-reading", element: <PalmReadingPage /> },
          { path: "/tantric-healing", element: <TantricHealingPage /> },
          { path: "/:slug", element: <AstrologerPage /> },
          { path: "/wallet", element: <WalletPage /> },
          { path: "/wellness", element: <WellnessPage /> },
          { path: "/tasks", element: <TasksPage /> },

          { path: "/astrologers", element: <AstrologerList />, roles: ["customer"] },
          { path: "/astrologer", element: <AstrologerProfilePage /> },
          { path: "/sessions", element: <Sessions /> },
          { path: "/session/:id", element: <SessionDetails /> },
          { path: "/astrologer/:id", element: <AstrologerProfilePage /> },
          { path: "/profile", element: <Profile /> },
          { path: "/ai-chat", element: <AiChatRoom /> },
          { path: "/notifications", element: <NotificationsPage /> },
          { path: "/content/:id", element: <ContentView /> },
          { path: "/plans", element: <SubscriptionPage /> },

          // { path: "/astrologer-home", element: <AstroHome />, roles: ["astrologer"] },
          { path: "/chat", element: <ChatPage />, roles: ["Customer"] },
          { path: "/contents", element: <ContentPage /> },
          { path: "/edit-content/:id", element: <EditContent /> },
          { path: "/edit-session/:id", element: <EditSession /> },
          { path: "/task", element: <AssignTasksPage /> },
          { path: "/manage-wellness", element: <ManageSessions /> },


        ],
      },
    ],
  },

  // Fallback
  { path: "*", element: <Navigate to="/splash" replace /> },
];
