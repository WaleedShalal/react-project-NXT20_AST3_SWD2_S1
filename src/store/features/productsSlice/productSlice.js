import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import apis from "@/services/apis";

const initialState = {
  data: [],
  isLoading: true,
  isError: false,
};

export const fetchAllProducts = createAsyncThunk(
  "products/fetchAllProducts",
  async () => {
    const data = await apis.getAllProductsApi();
    return data;
  }
);

export const productsSlice = createSlice({
  name: "products",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchAllProducts.pending, (state) => {
      console.log("fetchAllProducts.pending", state);
    });
    builder.addCase(fetchAllProducts.fulfilled, (state, action) => {
      console.log("🚀 ~ fulfilled action:", action);
      state.isLoading = false;
      state.data = action.payload;
    });
    builder.addCase(fetchAllProducts.rejected, (state) => {
      console.log("fetchAllProducts.rejected", state);
      state.isLoading = false;
      state.isError = true;
    });
  },
});

const { reducer: productsReducer } = productsSlice;

export default productsReducer;
