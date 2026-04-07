import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getDeals } from "@/services/dealServices";

export const fetchDeals = createAsyncThunk(
  "deals/fetchDeals",
  async () => {
    const data = await getDeals();
    return data;
  }
);

const dealsSlice = createSlice({
  name: "deals",
  initialState: {
    data: [],
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDeals.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDeals.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload as any;
      })
      .addCase(fetchDeals.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load deals";
      });
  },
});

export default dealsSlice.reducer;