import { baseApi } from "@/config/base-api";
import type { SubscriptionPlan } from "@/types/subscription/subscription-types";


export const SubscriptionApi = baseApi
.enhanceEndpoints({
  addTagTypes: ["auth"]})
  .injectEndpoints({
    endpoints: (builder) => ({
      getSubscriptionPlans: builder.query<SubscriptionPlan[], void>({
        query: () => ({ 
            url: "/subscription-plans", 
            method: "GET"
         }),
      }),  
      subscribe: builder.mutation({
        query: (data) => ({ 
          url: "/subscribe", 
          method: "POST", 
          data 
        }),
      }),

      
    }),
  });

export const { useGetSubscriptionPlansQuery , useSubscribeMutation } = SubscriptionApi;