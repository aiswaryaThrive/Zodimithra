// shared/api-response.ts
export interface ApiResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}
