import { listenSlice } from "./slice/listen-slice";

const listenReducers = {
    listen: listenSlice.reducer,
};

export { listenReducers };
