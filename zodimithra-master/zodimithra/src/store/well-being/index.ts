import { wellBeingSlice } from "./slice/well-being-slice";

const wellBeingReducers = {
    wellbeing: wellBeingSlice.reducer,
};

export { wellBeingReducers };
