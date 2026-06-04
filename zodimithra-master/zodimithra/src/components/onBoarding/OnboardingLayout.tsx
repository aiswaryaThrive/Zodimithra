import { Outlet, useLocation } from "react-router-dom";
import AuthStepIndicator from "@/features/auth/components/AuthStepIndicator";
import { GlobalLoader } from "@/components/common/GlobalLoader";

interface OnboardingLayoutProps {
  children?: React.ReactNode;
  onBack?: () => void;
  onNext?: () => void;
  progress?: number;
  isNextDisabled?: boolean;
  /** True while the final registration API call is in-flight */
  isSubmitting?: boolean;
}

const OnboardingLayout: React.FC<OnboardingLayoutProps> = ({
  children,
  onBack,
  onNext,
  progress = 0,
  isNextDisabled = false,
  isSubmitting = false,
}) => {
  const location = useLocation();

  const cardReading = location.pathname === "/onboarding/9";

  if (cardReading) {
    return <>{children ?? <Outlet />}</>;
  }

  // Onboarding has 7 steps (steps 3–9 in the global 9-step flow).
  // progress goes 0→100 across 7 steps, so step index inside onboarding:
  const totalOnboardingSteps = 7;
  const onboardingStepIndex = Math.min(
    Math.max(Math.ceil((progress / 100) * totalOnboardingSteps), 1),
    totalOnboardingSteps
  );
  // Map to the global step number (login=1, otp=2, onboarding starts at 3)
  const globalStep = onboardingStepIndex + 2;

  if (isSubmitting) {
    return <GlobalLoader fullScreen={true} />;
  }

  return (
    <div className="relative flex flex-col items-center min-h-screen w-screen overflow-hidden bg-gradient-to-b from-[#FFEFDE] to-[#EEF5FF] text-text-primary">
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between px-6 pt-[60px] pb-[20px]">
        {onBack ? (
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#D4A017]"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="#4C342C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : <div className="w-10 h-10" />}

        <AuthStepIndicator currentStep={globalStep} />
      </div>

      {/* Floating White Card */}
      <div className="flex-1 w-full px-5 pb-[40px] flex flex-col">
        <div className="flex-1 w-full bg-[#fffbf6] rounded-[28px] shadow-sm p-6 flex flex-col relative overflow-hidden">
          {/* Content Area */}
          <div className="flex-1 w-full overflow-y-auto pb-[20px] scrollbar-hide">
            {children ?? <Outlet />}
          </div>

          {/* Next Button inside the Card */}
          {onNext && (
            <div className="pt-4 mt-auto">
              <button
                onClick={onNext}
                disabled={isNextDisabled}
                className={`w-full h-[48px] font-semibold text-[18px] rounded-lg flex items-center justify-center transition-all duration-200 shadow-md ${isNextDisabled
                  ? "bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed shadow-none"
                  : "bg-gradient-to-r from-[#F1CD67] to-[#DFAC22] text-[#4F3612] hover:opacity-90 active:scale-95"
                  }`}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingLayout;