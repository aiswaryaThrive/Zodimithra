import { createSlice } from "@reduxjs/toolkit";

interface ListenState {
    // Add state properties here if needed
}

const initialState: ListenState = {};

export const listenSlice = createSlice({
    name: "listen",
    initialState,
    reducers: {
        // Add reducers here if needed
    },
});

export default listenSlice.reducer;
