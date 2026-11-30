import { RootState } from "@/app/store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { clearAuthCookies, setAccessToken } from "@/utils/authCookies";

type TAuthType = {
  user: null | { email: string; role: string };
  token: null | string;
};

const initialState: TAuthType = {
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setUser: (
      state,
      action: PayloadAction<{ user: TAuthType["user"]; token: string }>
    ) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      // cookie is read by the middleware and the API client
      setAccessToken(token);
    },
    logOut: (state) => {
      state.user = null;
      state.token = null;
      clearAuthCookies();
    },
  },
});

export const { setUser, logOut } = authSlice.actions;
export default authSlice.reducer;

export const selectUser = (state: RootState) => state.auth.user;
export const selectToken = (state: RootState) => state.auth.token;
