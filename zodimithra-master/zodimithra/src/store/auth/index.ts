// slice/index.tsx
import { authSlice } from "./slice/auth-slice";

const authReducers = {
  auth: authSlice.reducer,
};

export { authReducers };
