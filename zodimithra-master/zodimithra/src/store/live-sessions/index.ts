import { liveSessionsSlice } from "./slice/live-sessions-slice";

const liveSessionsReducers = {
    liveSessions: liveSessionsSlice.reducer,
};

export { liveSessionsReducers };
