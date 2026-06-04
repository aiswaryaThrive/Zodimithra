import { createSlice } from "@reduxjs/toolkit";

interface LiveSessionsState {
    // Add state properties here if needed
}

const initialState: LiveSessionsState = {};

export const liveSessionsSlice = createSlice({
    name: "liveSessions",
    initialState,
    reducers: {},
});

export default liveSessionsSlice.reducer;
