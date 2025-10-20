import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    incrementByAmount: (state, action) => {
      console.log("🚀 ~ incrementByAmount action:", action);
      state.value += action.payload;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    decrementByAmount: (state, action) => {
      console.log("🚀 ~ decrementByAmount action:", action);
      state.value -= action.payload;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

const { actions, reducer: counterReducer } = counterSlice;

export const {
  increment,
  decrement,
  reset,
  incrementByAmount,
  decrementByAmount,
} = actions;

export default counterReducer;
