import type { ApiResponse } from "../shared/api-response";

export type AstrologerSpecialization = string;

export interface Astrologer {
  data: {
    id: number;
    astro_id: number;

    name: string | null;
    email: string | null;
    phone: string | null;

    image: string | null;
    image_url: string;

    role: string;

    gender: string | null;
    bio: string | null;
    experience: number | null;
    verified: boolean | number;
    commission_rate: number | string | null;
    availability_status: string | number | null;
    total_sessions: number | null;
    price_per_minute: number | string | null;
    onboarding_completed: boolean;

    specializations?: AstrologerSpecialization[];

    created_at: string;
    updated_at: string;
  }
}

export interface AstrologerRegistrationResponse {
  data: Astrologer;
  token: string;
  message: string;
}

export interface SendOtpRequestBody {
  phone: string | number;
}

export interface SendOtpResponse extends ApiResponse {
  data: {
    otp: string;
    phone: string;
    user_exists: boolean;
  };
}

export interface VerifyOtpRequestBody {
  phone: string;
  otp: string;
}

export interface AuthSliceState {
  userType: string;
  user?: User;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
  currentPhone: string;
}


export interface VerifyOtpResponse extends ApiResponse {
  data: User;
  token: string;
  user_exists: boolean;
}

// ---- User ----
export interface User {
  id: number;
  name: string;
  email?: string | null;
  phone: string;
  token?: string;
  onboardingCompleted: boolean;
  onboarding_completed: boolean;
  role: "customer" | "astrologer";
  updated_at: string;
  created_at: string;
  gender?: string | null;
  image?: string | null;
  image_url?: string | null;
  marital_status?: string | null;
  date_of_birth?: string | null;
  birth_time?: string | null;
  birth_place?: string | null;
  current_location?: string | null;
  country?: string | null;
  palm_images?: string[];
  subscription: string;
  // Astrologer-specific
  bio?: string;
  experience?: string;
  specialties?: string;
  qualification?: string;
  profile_image?: string; // base64
  price_per_minute?: string;
  chat_price?: string;
  call_price?: string;
  video_price?: string;
  language_ids?: number[];
  specialization_ids?: number[];
  session_type?: string;
  certificates?: File[];
  availability_status?: string;
  contents_published?: number;
  contents_drafted?: number;
  app_language?: string;
  zodiac_sign?: string | null;
}

export interface UserProfile {
  dob?: Date;
  gender?: string;
  zodiac_sign?: string;
  preferences?: string[];
}

export interface AstrologerProfile {
  bio: string;
  expertise: string[];
  years_experience: number;
  rating: number;
  zoom_link?: string;
}

// auth-types.ts
export interface RegNewUserReq {
  name: string;
  gender: string;
  marital_status: string;
  date_of_birth: string;
  birth_time: string;
  birth_place: string;
  palm_images: string[];
  role: string;
  phone: string;
}

export interface RegNewUserResp {
  success: boolean;
  user: User;
  token: string;
}


