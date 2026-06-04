import React from "react";
import OnboardingLayout from "@/components/onBoarding/OnboardingLayout";

import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { setUser } from "@/store/auth/slice/auth-slice";
import { useRegisterUserMutation } from "@/store/auth/api/auth-api";


const userSteps: string[] = [
  "/onboarding/1",
  "/onboarding/2",
  "/onboarding/3",
  "/onboarding/4",
  "/onboarding/5",
  "/onboarding/6",
  "/onboarding/7",
  "/onboarding/8",
  "/onboarding/9"
];

const astrologerSteps: string[] = [
  "/onboarding/1",
  "/onboarding/2",
  "/onboarding/3",
  "/onboarding/astro-1",
  "/onboarding/astro-2",
  "/onboarding/astro-3",
  "/onboarding/astro-4",
  "/onboarding/astro-5",
];

const OnboardingFlow: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const user = useSelector((state: RootState) => state.auth.user);
  const isAstrologer = user?.role === "astrologer";


  const astroLastStep = "/onboarding/astro-5";

  const stepsIndex = isAstrologer ? astrologerSteps : userSteps;
  const currentStepIndex = stepsIndex.indexOf(location.pathname);

  const [registerUser] = useRegisterUserMutation();

  const handleNext = async (): Promise<void> => {
    const currentPath = location.pathname;

    if (isAstrologer && currentPath === astroLastStep) {
      await handleAstroCompleteOnboarding();
      return;
    }

    if (currentStepIndex < stepsIndex.length - 1) {
      navigate(stepsIndex[currentStepIndex + 1]);
    } else {
      navigate("/");
    }
  };


  const handleBack = (): void => {
    if (currentStepIndex > 0) {
      navigate(stepsIndex[currentStepIndex - 1]);
    } else {
      navigate("/otp-verify");
    }
  };

  const effectiveSteps = stepsIndex.filter((step) => step !== "/onboarding/1");
  const effectiveIndex = effectiveSteps.indexOf(location.pathname);
  const progress =
    effectiveIndex >= 0
      ? ((effectiveIndex + 1) / effectiveSteps.length) * 100
      : 0;

  const handleAstroCompleteOnboarding = async () => {
    if (!user) return;



    const formData = new FormData();

    formData.append("name", user.name ?? "");
    formData.append("role", user.role ?? "astrologer");
    formData.append("phone", user.phone ?? "");
    formData.append("onboarding_completed", "1");
    formData.append("bio", user.bio ?? "");
    formData.append("experience", user.experience ?? "");
    formData.append("specialties", user.specialties ?? "");
    formData.append("qualification", user.qualification ?? "");
    formData.append("price_per_minute", user.price_per_minute ?? "");
    formData.append("session_type", user.session_type ?? "");

    if (Array.isArray(user.specialization_ids) && user.specialization_ids.length > 0) {
      user.specialization_ids.forEach((id) => {
        formData.append("specialization_ids[]", id.toString());
      });
    }


    if (user.profile_image) {

      try {
        const response = await fetch(user.profile_image);
        const blob = await response.blob();
        const file = new File([blob], "profile.png", { type: blob.type });
        formData.append("profile_image", file);
        console.log("Profile image added to FormData:", file.name, file.size, "bytes", file.type);
      } catch (error) {
        console.error("Error converting profile image:", error);
      }
    } else {
      console.warn("⚠️ No profile_image found in user object");
    }



    try {
      console.log("📤 Sending registration request to backend...");
      const response = await registerUser(formData).unwrap();

      const updatedUser = {
        ...response.data,
        token: user?.token ?? "",
        onboardingCompleted: true,
      };
      dispatch(setUser(updatedUser));
      localStorage.setItem("onboardingCompleted", "true");

      if ((response as any).status === "success") {
        navigate("/home");
      } else {
        navigate("/home");
      }
    } catch (err: any) {
      console.error(" Astrologer registration failed:", err);
      console.error("Error details:", {
        message: err?.message,
        data: err?.data,
        status: err?.status,
      });
      alert("Registration failed. Please try again.");
    }
  };


  return (
    <OnboardingLayout
      onNext={handleNext}
      onBack={handleBack}
      // progress={((currentStepIndex + 1) / stepsIndex.length) * 100}
      progress={progress}
    >
      <Outlet />
    </OnboardingLayout>
  );
};

export default OnboardingFlow;
