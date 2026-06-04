import { AxiosError, type AxiosRequestConfig, type AxiosResponse } from "axios";
import apiClient, { WEBSITE_API_URL } from "./api";
import { type BaseQueryFn, createApi } from "@reduxjs/toolkit/query/react";

export interface AxiosBaseQueryError {
  status: number | undefined;
  data: unknown;
}


const axiosBaseQuery =
  <TData = unknown>(
    { baseUrl }: { baseUrl: string } = { baseUrl: "" }
  ): BaseQueryFn<
    {
      url: string;
      method: AxiosRequestConfig["method"];
      data?: unknown;
      params?: Record<string, unknown>;
      headers?: AxiosRequestConfig["headers"];
    },
    TData,
    AxiosBaseQueryError
  > =>
    async ({ url, method, data, params, headers }) => {
      try {
        const result: AxiosResponse<TData> = await apiClient({
          url: url,
          method,
          data,
          params,
          headers,
        });

        return { data: result.data };
      } catch (axiosError) {
        const err = axiosError as AxiosError;

        return {
          error: {
            status: err.response?.status,
            data: err.response?.data || err.message,
          },
        };
      }
    };

export const baseApi = createApi({
  baseQuery: axiosBaseQuery({
    baseUrl: WEBSITE_API_URL,
  }),
  tagTypes: ["Astrologers", "Auth", "Chat", "Messages", "ZodiacSigns", "AIInsights", "LiveSessions"],
  endpoints: () => ({}),
});
