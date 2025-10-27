import { configureStore } from "@reduxjs/toolkit";
import useReducer  from "./useSlice";
import moviesReducer from "./moviesSlice";

const appStore = configureStore(
    {
        reducer: {
            user: useReducer,
            movies: moviesReducer,
        },
    }
);

export default appStore;