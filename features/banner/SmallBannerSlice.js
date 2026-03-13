import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

/* -----------------------------------------
   API BASE URL (Next.js Environment)
------------------------------------------ */

const API_BASE =
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3500"
    : "https://api.100acress.com";

/* -----------------------------------------
   FETCH ACTIVE SMALL BANNERS
------------------------------------------ */

export const fetchActiveSmallBanners = createAsyncThunk(
  "smallBanner/fetchActiveSmallBanners",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE}/api/small-banners/active`);

      if (!response.ok) {
        throw new Error("Failed to fetch small banners");
      }

      const data = await response.json();
      return data.banners || [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/* -----------------------------------------
   FETCH ALL SMALL BANNERS (ADMIN)
------------------------------------------ */

export const fetchAllSmallBanners = createAsyncThunk(
  "smallBanner/fetchAllSmallBanners",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("myToken");

      const response = await fetch(`${API_BASE}/api/admin/small-banners`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch small banners");
      }

      const data = await response.json();
      return data.banners || [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/* -----------------------------------------
   CREATE SMALL BANNER
------------------------------------------ */

export const createSmallBanner = createAsyncThunk(
  "smallBanner/createSmallBanner",
  async (bannerData, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("myToken");

      const formData = new FormData();

      Object.keys(bannerData).forEach((key) => {
        if (bannerData[key] !== null && bannerData[key] !== undefined) {
          formData.append(key, bannerData[key]);
        }
      });

      const response = await fetch(
        `${API_BASE}/api/admin/small-banners/upload`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create banner");
      }

      const data = await response.json();
      return data.smallBanner;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/* -----------------------------------------
   UPDATE SMALL BANNER
------------------------------------------ */

export const updateSmallBanner = createAsyncThunk(
  "smallBanner/updateSmallBanner",
  async ({ id, bannerData }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("myToken");

      const formData = new FormData();

      Object.keys(bannerData).forEach((key) => {
        if (bannerData[key] !== null && bannerData[key] !== undefined) {
          formData.append(key, bannerData[key]);
        }
      });

      const response = await fetch(`${API_BASE}/api/admin/small-banners/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to update banner");
      }

      const data = await response.json();
      return data.smallBanner;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/* -----------------------------------------
   DELETE SMALL BANNER
------------------------------------------ */

export const deleteSmallBanner = createAsyncThunk(
  "smallBanner/deleteSmallBanner",
  async (id, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("myToken");

      const response = await fetch(`${API_BASE}/api/admin/small-banners/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete banner");
      }

      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/* -----------------------------------------
   TOGGLE BANNER STATUS
------------------------------------------ */

export const toggleSmallBannerStatus = createAsyncThunk(
  "smallBanner/toggleSmallBannerStatus",
  async (id, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("myToken");

      const response = await fetch(
        `${API_BASE}/api/admin/small-banners/${id}/toggle`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to toggle status");
      }

      const data = await response.json();
      return data.smallBanner;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/* -----------------------------------------
   SLICE
------------------------------------------ */

const smallBannerSlice = createSlice({
  name: "smallBanner",

  initialState: {
    activeSmallBanners: [],
    allSmallBanners: [],
    currentSmallBanner: null,
    loading: false,
    error: null,
  },

  reducers: {
    clearSmallBanners: (state) => {
      state.activeSmallBanners = [];
      state.allSmallBanners = [];
      state.currentSmallBanner = null;
      state.error = null;
    },

    setCurrentSmallBanner: (state, action) => {
      state.currentSmallBanner = action.payload;
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchActiveSmallBanners.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchActiveSmallBanners.fulfilled, (state, action) => {
        state.loading = false;
        state.activeSmallBanners = action.payload;
      })
      .addCase(fetchActiveSmallBanners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSmallBanners, setCurrentSmallBanner, clearError } =
  smallBannerSlice.actions;

export default smallBannerSlice.reducer;