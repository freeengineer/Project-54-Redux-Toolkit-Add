import { createSlice } from "@reduxjs/toolkit";

const carsSlice = createSlice({
  name: "cars",
  initialState: [],
  reducers: {
    addCar: (state, action) => {
      state.push(action.payload);
    },
    removeCar: (state, action) => {
      return state.filter((car) => car.id !== action.payload.id);
    },
  },
});

export const { addCar, removeCar } = carsSlice.actions;

export default carsSlice.reducer;
