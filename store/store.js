// import { configureStore } from "@reduxjs/toolkit";
// import bannerReducer from "@/features/banner/bannerSlice";

// export const store = configureStore({
//   reducer: {
//     banner: bannerReducer,
//   },
// });
// import { configureStore } from "@reduxjs/toolkit";
// import bannerReducer from "@/features/banner/bannerSlice";
// import smallBannerReducer from "@/features/smallBanner/smallBannerSlice";

// export const store = configureStore({
//   reducer: {
//     banner: bannerReducer,
//     smallBanner: smallBannerReducer,
//   },
// });
import { configureStore } from "@reduxjs/toolkit";
import bannerReducer from "@/features/banner/bannerSlice";
import smallBannerReducer from "@/features/banner/SmallBannerSlice";

export const store = configureStore({
  reducer: {
    banner: bannerReducer,
    smallBanner: smallBannerReducer,
  },
});