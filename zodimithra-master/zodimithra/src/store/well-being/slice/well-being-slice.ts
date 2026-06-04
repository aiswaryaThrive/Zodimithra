import { createSlice } from "@reduxjs/toolkit";

interface WellBeingState {
    // Add state properties here if needed
}

const initialState: WellBeingState = {};

export const wellBeingSlice = createSlice({
    name: "wellbeing",
    initialState,
    reducers: {
        // Add reducers here if needed
    },
});

export default wellBeingSlice.reducer;
