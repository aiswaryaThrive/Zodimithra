import { baseApi } from "@/config/base-api";
import type { ApiOrder, ApiOrderDetail } from "@/features/orders/types/order-types";

export const ordersApi = baseApi
    .enhanceEndpoints({ addTagTypes: ["Order"] })
    .injectEndpoints({
        endpoints: (builder) => ({
            getMyOrders: builder.query<ApiOrder[], void>({
                query: () => ({ url: "/my-orders", method: "GET" }),
                transformResponse: (res: { data: ApiOrder[] }) => res.data,
                providesTags: ["Order"],
            }),
            getOrderDetail: builder.query<ApiOrderDetail, { type: string; id: string }>({
                query: ({ type, id }) => ({ url: `/orders/${type}/${id}`, method: "GET" }),
                transformResponse: (res: { data: ApiOrderDetail }) => res.data,
                providesTags: (_r, _e, { type, id }) => [{ type: "Order", id: `${type}-${id}` }],
            }),
        }),
    });

export const { useGetMyOrdersQuery, useGetOrderDetailQuery } = ordersApi;
