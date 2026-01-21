import { configureStore } from "@reduxjs/toolkit";
import { CounterSlice } from "./Features/CounterSLice";


 export const store = configureStore({
    reducer: {
          counter :CounterSlice.reducer
    }
});