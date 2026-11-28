import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./features/products/productSlice.js";
import { productApi } from "./services/product.js";

export const store = configureStore({
	reducer: {
		product: productReducer,
		[productApi.reducerPath]: productApi.reducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(productApi.middleware),
});
