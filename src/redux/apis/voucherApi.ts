import { baseApi } from "./baseApi";

const voucherApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyVouchers: builder.query({
      query: () => ({
        url: "/vouchers/my-vouchers",
        method: "GET",
      }),
      providesTags: ["order"],
    }),
  }),
});

export const { useGetMyVouchersQuery } = voucherApi;
