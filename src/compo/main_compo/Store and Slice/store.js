import { configureStore } from "@reduxjs/toolkit";
import slice from "./slice.js"
const store  = configureStore({
    reducer : {
        slice : slice
    },
})
export default store

