import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { authApi } from "../api/auth-api";
import { profileApi } from "@/store/profile/api/profile-api";
import type { User } from "@/types/auth/auth-types";

interface AuthState {
  user: User | null;
  currentPhone: string;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
  onboardingStep?: number;
}

const storedUser = localStorage.getItem("user");
const parsedUser = storedUser ? JSON.parse(storedUser) : null;
if (parsedUser) delete parsedUser.zodiacSign;
// Recover token if it was lost from the user object (e.g. from the old polling bug)
if (parsedUser && !parsedUser.token) {
  const storedToken = localStorage.getItem("token");
  if (storedToken) parsedUser.token = storedToken;
}

const initialState: AuthState = {
  user: parsedUser,
  currentPhone: "",
  onboardingStep: 1,
  isLoading: true,
  isError: false,
  errorMessage: "",
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logOut: (state) => {

      state.user = null;
      state.currentPhone = "";
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      localStorage.removeItem("authToken");
      localStorage.removeItem("onboardingCompleted");


    },
    setCurrentPhone: (state, { payload }) => {
      state.currentPhone = payload;
    },

    setUser: (state, { payload }: { payload: Partial<User> }) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...payload,
        };
      }
      localStorage.setItem("user", JSON.stringify(state.user));

      if (state.user?.token) {
        localStorage.setItem("token", state.user.token);
      }
    },


    setSubscription(state, action) {
      if (state.user) {
        state.user.subscription = action.payload;
      }
    },

    //  setUserRole: (state, { payload }: { payload: string }) => {
    //   state.userRole = payload;
    //   state.user!.role = payload as 'user' | 'astrologer';
    //   localStorage.setItem("userRole", payload);
    // },

    setUserRole: (state, { payload }: { payload: string }) => {
      const normalizedRole = payload === "user" ? "customer" : payload;
      if (state.user) {
        state.user.role = normalizedRole as "customer" | "astrologer";
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setUserName: (state, { payload }: { payload: string }) => {
      if (state.user) {
        state.user.name = payload;
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setUserGender: (state, { payload }: { payload: string }) => {
      if (state.user) {
        state.user.gender = payload;
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setUserMaritalStatus: (state, { payload }: { payload: string }) => {
      if (state.user) {
        state.user.marital_status = payload;
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setUserDOB: (state, { payload }: { payload: string }) => {
      if (state.user) {
        state.user.date_of_birth = payload;
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setUserBirthTime: (state, { payload }: { payload: string }) => {
      if (state.user) {
        state.user.birth_time = payload;
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setUserBirthPlace: (state, { payload }: { payload: string }) => {
      if (state.user) {
        state.user.birth_place = payload;
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setUserCurrentLocation: (state, { payload }: { payload: string }) => {
      if (state.user) {
        state.user.current_location = payload;
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setUserPalmImages: (state, { payload }: { payload: string[] }) => {
      if (state.user) {
        state.user.palm_images = payload;
        // localStorage.setItem("user", JSON.stringify(state.user));
      }
    },
    setAstroBio: (state, { payload }: { payload: string }) => {
      if (state.user) {
        state.user.bio = payload;
      }
    },
    setAstroExperience: (
      state,
      action: PayloadAction<{ experience: string; specialties: string }>
    ) => {
      if (state.user) {
        state.user.experience = action.payload.experience;
        state.user.specialties = action.payload.specialties;
      }
    },
    setAstroQualifications: (
      state,
      action: PayloadAction<{ qualification: string; certificates?: File[] }>
    ) => {
      if (state.user) {
        state.user.qualification = action.payload.qualification;
        state.user.certificates = action.payload.certificates;
      }
    },
    setUserProfileImage: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user.profile_image = action.payload;
      }
    },
    setAstroPricing: (
      state,
      action: PayloadAction<{ price_per_minute: string; session_type: string; chat_price?: string; call_price?: string; video_price?: string }>
    ) => {
      if (state.user) {
        state.user.price_per_minute = action.payload.price_per_minute;
        state.user.session_type = action.payload.session_type;
        state.user.chat_price = action.payload.chat_price ?? action.payload.price_per_minute;
        state.user.call_price = action.payload.call_price;
        state.user.video_price = action.payload.video_price;
      }
    },

    setAstroLanguages: (state, action: PayloadAction<number[]>) => {
      if (state.user) {
        state.user.language_ids = action.payload;
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setAstroSpecializations: (state, action: PayloadAction<number[]>) => {
      if (state.user) {
        console.log("Specializations:", action.payload);
        state.user.specialization_ids = action.payload;
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },
    updateAvailabilityStatus: (state, action) => {
      if (state.user) {
        state.user.availability_status = action.payload;
      }
    },

    setContentStats: (
      state,
      action: PayloadAction<{ published_count: number; drafted_count: number }>
    ) => {
      if (state.user) {
        state.user.contents_published = action.payload.published_count;
        state.user.contents_drafted = action.payload.drafted_count;

        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setAppLanguage: (state, { payload }: { payload: string }) => {
      if (state.user) {
        state.user.app_language = payload;
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

  },

  extraReducers: (builder) => {
    builder.addMatcher(
      authApi.endpoints.verifyOtp.matchFulfilled,
      (state, { payload }) => {
        if (payload?.data) {
          const { zodiacSign: _, ...data } = payload.data as any;
          const user = {
            ...data,
            token: payload.token,
            onboardingCompleted: data.onboarding_completed,
            role: (data.role?.toLowerCase() === "customer"
              ? "customer"
              : "astrologer") as "customer" | "astrologer",
          };
          state.user = user;
          localStorage.setItem("user", JSON.stringify(user));
          localStorage.setItem("token", payload.token);
        }
      }
    );
    builder.addMatcher(
      profileApi.endpoints.getUserDetails.matchFulfilled,
      (state, { payload }) => {
        if (payload?.data) {
          const { zodiacSign: _, ...data } = payload.data as any;
          const { zodiacSign: __, ...prevUser } = (state.user ?? {}) as any;
          const user = {
            ...prevUser,
            ...data,
            token: prevUser.token, // preserve token — getUserDetails response does not return it
            onboardingCompleted: data.onboarding_completed,
            role: (data.role?.toLowerCase() === "customer"
              ? "customer"
              : data.roles?.length
                ? data.roles[0].name.toLowerCase()
                : state.user?.role) as "customer" | "astrologer",
          };
          state.user = user;
          localStorage.setItem("user", JSON.stringify(user));
        }
      }
    );
    builder.addMatcher(
      profileApi.endpoints.updateProfile.matchFulfilled,
      (state, { payload }) => {
        if (payload?.data) {
          const { zodiacSign: _, ...data } = payload.data as any;
          const { zodiacSign: __, ...prevUser } = (state.user ?? {}) as any;
          const user = {
            ...prevUser,
            ...data,
            token: prevUser.token, // preserve token — updateProfile response does not return it
            onboardingCompleted: data.onboarding_completed ?? state.user?.onboardingCompleted,
            role: (data.role?.toLowerCase() === "customer"
              ? "customer"
              : data.roles?.length
                ? data.roles[0].name.toLowerCase()
                : state.user?.role) as "customer" | "astrologer",
          };
          state.user = user;
          localStorage.setItem("user", JSON.stringify(user));
        }
      }
    );
  },
});

export const {
  logOut,
  setCurrentPhone,
  setUser,
  setUserRole,
  setUserName,
  setUserGender,
  setUserMaritalStatus,
  setUserDOB,
  setUserBirthTime,
  setUserBirthPlace,
  setUserCurrentLocation,
  setUserPalmImages,
  setSubscription,
  setAstroBio,
  setAstroExperience,
  setAstroQualifications,
  setUserProfileImage,
  setAstroPricing,
  setAstroSpecializations,
  setAstroLanguages,
  updateAvailabilityStatus,
  setContentStats,
  setAppLanguage
} = authSlice.actions;

export default authSlice.reducer;
