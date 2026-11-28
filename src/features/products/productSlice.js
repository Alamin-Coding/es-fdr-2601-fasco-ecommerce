import { createSlice } from "@reduxjs/toolkit";
const initialState = []
const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        addProduct: ()=> {},
        removeProduct: ()=> {},
        deleteProduct: ()=> {},
        updateProduct: ()=> {},
    }
});

export const {addProduct, deleteProduct, removeProduct, updateProduct} = productSlice.actions;
export default productSlice.reducer;

