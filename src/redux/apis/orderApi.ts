import { baseApi } from "./baseApi";

const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createOrder: builder.mutation({
      query: (data) => {
        return {
          url: "/orders",
          method: "POST",
          body: data
        }
      },
      invalidatesTags: ["order", "cart"],
    }),
    getMyOrders: builder.query({
      query: (params) => {
        return {
          url: "/orders/user",
          method: "GET",
          params: {
            fields: "total,createdAt,status,payment_status,order_id",
            ...params,
          },
        }
      },
      providesTags: ["order"],
    }),
    getSingleOrder: builder.query({
      query: (id: string) => {
        return {
          url: `/orders/${id}`,
          method: "GET",
        }
      },
      providesTags: ["order"],
    }),
  }),
})

export const { useGetMyOrdersQuery, useGetSingleOrderQuery, useCreateOrderMutation } = orderApi;