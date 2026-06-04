import React from "react";
import OnboardingLayout from "@/components/onBoarding/OnboardingLayout";

import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { setUser, logOut } from "@/store/auth/slice/auth-slice";
import { useRegisterUserMutation } from "@/store/auth/api/auth-api";
import { useLazyGetUserDetailsQuery } from "@/store/profile/api/profile-api";

import { toast } from "react-toastify";


const userSteps: string[] = [
  "/onboarding/language",
  "/onboarding/name",
  "/onboarding/dob",
  "/onboarding/time",
  "/onboarding/place",
  "/onboarding/gender",
  "/onboarding/relation",
];

const astrologerSteps: string[] = [
  "/onboarding/language",
  "/onboarding/name",
  "/onboarding/location",
  "/onboarding/astro-1",
  "/onboarding/astro-2",
  "/onboarding/astro-3",
  "/onboarding/astro-5",
  "/onboarding/astro-6",
];

const OnboardingFlow: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const user = useSelector((state: RootState) => state.auth.user);
  const currentPhone = useSelector((state: RootState) => state.auth.currentPhone);
  const isAstrologer = user?.role === "astrologer";


  const astroLastStep = "/onboarding/astro-6";

  const stepsIndex = isAstrologer ? astrologerSteps : userSteps;
  const normalizedPath = location.pathname.replace(/\/$/, ""); // remove trailing slash
  const currentStepIndex = stepsIndex.indexOf(normalizedPath);

  React.useEffect(() => {
    if (location.pathname === "/onboarding" || location.pathname === "/onboarding/") {
      navigate("/onboarding/language", { replace: true });
    }
  }, [location.pathname, navigate]);

  const [registerUser, { isLoading: isRegistering }] = useRegisterUserMutation();
  const [triggerGetUserDetails] = useLazyGetUserDetailsQuery();

  const handleCustomerCompleteOnboarding = async () => {
    if (!user) return;

    const formData = new FormData();
    formData.append("name", user.name ?? "");
    formData.append("gender", user.gender ?? "");
    formData.append("marital_status", user.marital_status ?? "");
    formData.append("date_of_birth", user.date_of_birth ?? "");
    formData.append("birth_time", user.birth_time ?? "");
    formData.append("birth_place", user.birth_place ?? "");
    formData.append("phone", currentPhone || user.phone || "");
    formData.append("onboarding_completed", "1");
    formData.append("role", "customer");
    formData.append("app_language", user.app_language ?? "en");
    if (user.current_location) {
      formData.append("current_location", user.current_location);
    }

    try {
      const response = await registerUser(formData).unwrap();
      const updatedUser = {
        ...response.data,
        token: user?.token ?? "",
        onboardingCompleted: true,
      };
      dispatch(setUser(updatedUser));
      localStorage.setItem("onboardingCompleted", "true");
      await triggerGetUserDetails().unwrap();
      toast.success("User registered successfully!");
      navigate("/home");
    } catch (err: any) {
      console.error("Registration failed:", err);
      toast.error(err?.data?.message || "Registration failed. Please try again.");
    }
  };

  const handleNext = async (): Promise<void> => {
    const currentPath = location.pathname;

    if (isAstrologer && currentPath === astroLastStep) {
      await handleAstroCompleteOnboarding();
      return;
    }

    if (currentStepIndex !== -1 && currentStepIndex < stepsIndex.length - 1) {
      navigate(stepsIndex[currentStepIndex + 1]);
    } else if (currentStepIndex === stepsIndex.length - 1 && !isAstrologer) {
      await handleCustomerCompleteOnboarding();
    } else if (currentStepIndex === -1 && !isAstrologer) {
      navigate("/onboarding/language"); // Fallback if lost
    } else {
      navigate("/");
    }
  };


  const handleBack = (): void => {
    if (currentStepIndex > 0) {
      navigate(stepsIndex[currentStepIndex - 1]);
    } else {
      dispatch(logOut());
      navigate("/login");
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
    formData.append("phone", user.phone ?? "");
    formData.append("onboarding_completed", "1");
    formData.append("role", "astrologer");
    formData.append("bio", user.bio ?? "");
    formData.append("gender", user.gender ?? "");
    formData.append("experience", user.experience ?? "");
    formData.append("specialties", user.specialties ?? "");
    formData.append("qualification", user.qualification ?? "");
    formData.append("price_per_minute", user.price_per_minute ?? user.chat_price ?? "");
    formData.append("chat_price", user.chat_price ?? user.price_per_minute ?? "");
    formData.append("call_price", user.call_price ?? "");
    formData.append("video_price", user.video_price ?? "");
    formData.append("session_type", user.session_type ?? "chat");
    formData.append("app_language", user.app_language ?? "en");

    if (user.current_location) {
      formData.append("current_location", user.current_location);
    }

    if (Array.isArray(user.specialization_ids) && user.specialization_ids.length > 0) {
      user.specialization_ids.forEach((id) => {
        formData.append("specialization_ids[]", id.toString());
      });
    }

    if (Array.isArray(user.language_ids) && user.language_ids.length > 0) {
      user.language_ids.forEach((id) => {
        formData.append("language_ids[]", id.toString());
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

      await triggerGetUserDetails().unwrap();

      toast.success("User registered successfully!");
      navigate("/home");
    } catch (err: any) {
      console.error(" Astrologer registration failed:", err);
      console.error("Error details:", {
        message: err?.message,
        data: err?.data,
        status: err?.status,
      });
      toast.error(err?.data?.message || "Registration failed. Please try again.");
    }
  };


  const [isNextDisabled, setIsNextDisabled] = React.useState(true);

  return (
    <OnboardingLayout
      onNext={handleNext}
      onBack={handleBack}
      progress={progress}
      isNextDisabled={isNextDisabled}
      isSubmitting={isRegistering}
    >
      <Outlet context={{ setIsNextDisabled, onCompleteOnboarding: handleCustomerCompleteOnboarding, onNext: handleNext }} />
    </OnboardingLayout>
  );
};

export default OnboardingFlow;
