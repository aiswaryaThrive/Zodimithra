import { Outlet, useLocation } from "react-router-dom";
import BackButton from "../common/BackButton";

interface OnboardingLayoutProps {
  children?: React.ReactNode; // optional now
  onBack?: () => void;
  onNext?: () => void;
  progress?: number;
}


const OnboardingLayout: React.FC<OnboardingLayoutProps> = ({
  children,
  onBack,
  onNext,
  progress = 0,
}) => {
  const location = useLocation();

  const isRoleSelection = location.pathname === "/onboarding/1";
  const cardReading = location.pathname === "/onboarding/9";


  if (isRoleSelection || cardReading) {
    return <>{children ?? <Outlet />}</>;
  }

  return (
    <div className="relative flex flex-col items-center min-h-screen w-screen overflow-hidden px-6 pt-[100px]"
      style={{
        backgroundImage: `
          radial-gradient(circle at top left, #6ca1a6 0%, #7f8c8d 25%, transparent 60%),
          radial-gradient(circle at 10% 30%, rgba(255,255,255,0.5) 0%, transparent 40%),
          radial-gradient(circle at 50% 140%, #ab331a 30%, transparent 50%),
          radial-gradient(circle at bottom left, rgba(255,255,255,0.2) 20%, transparent 90%),
          linear-gradient(to bottom, #da9d0b 90%)
        `,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}>
      {/* Progress Bar */}
      <div className="absolute top-8 left-0 w-full px-6">
        <div className="w-full bg-white/30 rounded-full h-2">
          <div
            className="bg-white h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Back Button */}
      {onBack && <BackButton top={60} left={24} onClick={onBack} />}

      {/* Page Content */}
      <div className="flex-1 w-full z-10">{children ?? <Outlet />}</div>

      {/* Next Button */}
      {onNext && (
        <div
          onClick={onNext}
          className="mt-[5vh] mb-[5vh] w-full h-[72px] bg-white text-black font-semibold text-[20px] rounded-[18px] flex items-center justify-center cursor-pointer hover:bg-opacity-90 transition-all duration-200 "
        >
          Next
        </div>
      )}
    </div>
  );
};
export default OnboardingLayout;