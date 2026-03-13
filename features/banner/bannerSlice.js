import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const isDevelopment = process.env.NODE_ENV !== "production";
const apiBase =
  process.env.NEXT_PUBLIC_API_BASE ||
  (isDevelopment ? "http://localhost:3500" : "https://api.100acress.com");

// Fetch active banners for public site
export const fetchActiveBanners = createAsyncThunk(
  "banner/fetchActiveBanners",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${apiBase}/api/banners/active`);
      if (!res.ok) {
        throw new Error(`Failed to fetch banners (${res.status})`);
      }
      const data = await res.json();
      console.log("fetchActiveBanners data:", data);
      return data.banners || [];
    } catch (err) {
      console.error("fetchActiveBanners error:", err);
      return rejectWithValue(err?.message || "Failed to fetch banners");
    }
  }
);

// (Optional) admin list of all banners – keeps API shape ready
export const fetchAllBanners = createAsyncThunk(
  "banner/fetchAllBanners",
  async (_, { rejectWithValue }) => {
    try {
      const token =
        typeof window !== "undefined"
          ? window.localStorage.getItem("myToken")
          : null;

      const res = await fetch(`${apiBase}/api/admin/banners`, {
        headers: {
          Authorization: `Bearer ${token || ""}`,
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) {
        throw new Error(`Failed to fetch all banners (${res.status})`);
      }
      const data = await res.json();
      console.log("fetchAllBanners data:", data);
      return data.banners || [];
    } catch (err) {
      console.error("fetchAllBanners error:", err);
      return rejectWithValue(err?.message || "Failed to fetch banners");
    }
  }
);

const bannerSlice = createSlice({
  name: "banner",
  initialState: {
    activeBanners: [],
    allBanners: [],
    currentBanner: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearBanners(state) {
      state.activeBanners = [];
      state.allBanners = [];
      state.currentBanner = null;
      state.error = null;
      state.loading = false;
    },
    setCurrentBanner(state, action) {
      state.currentBanner = action.payload || null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Active banners
      .addCase(fetchActiveBanners.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveBanners.fulfilled, (state, action) => {
        state.loading = false;
        state.activeBanners = action.payload || [];
      })
      .addCase(fetchActiveBanners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch banners";
      })
      // All banners (admin)
      .addCase(fetchAllBanners.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllBanners.fulfilled, (state, action) => {
        state.loading = false;
        state.allBanners = action.payload || [];
      })
      .addCase(fetchAllBanners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch banners";
      });
  },
});

export const { clearBanners, setCurrentBanner, clearError } =
  bannerSlice.actions;

export default bannerSlice.reducer;


