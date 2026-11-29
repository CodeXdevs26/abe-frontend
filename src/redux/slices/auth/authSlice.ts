import { RootState } from "@/app/store";
import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { signOut } from "next-auth/react";

type TAuthType = {
  user: null | { email: string, role: "admin" | "athlete" },
  token: null | string;
}

const initialState: TAuthType = {
  user: null,
  token: null,
}

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setUser: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      // set cookie for middleware access
      // (must stay JS-readable for the Authorization header, so it can't be httpOnly)
      Cookies.set("userAccessToken", token, {
        path: "/",
        sameSite: "lax",
        secure:
          typeof window !== "undefined" &&
          window.location.protocol === "https:",
      });
    },
    logOut: (state) => {
      state.user = null;
      state.token = null;
      // Remove token for cookies
      Cookies.remove("userAccessToken", { path: "/" });
      signOut();
    }
  }
})

export const { setUser, logOut } = authSlice.actions;
export default authSlice.reducer;

export const selectUser = (state: RootState) => state.auth.user;
export const selectToken = (state: RootState) => state.auth.token;