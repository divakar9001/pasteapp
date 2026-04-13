import { configureStore } from "@reduxjs/toolkit";
import pasteReducer from './slice'
export const store = configureStore({
    reducer:{
        daste:pasteReducer
    },
});