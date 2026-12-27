import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue()],
  // built files go to /static so they never mix with public/assets (photo, CV, icons)
  build: { assetsDir: "static", copyPublicDir: !isSsrBuild },
}));
