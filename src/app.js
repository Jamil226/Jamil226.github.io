import { createSSRApp } from "vue";
import App from "./App.vue";
import SmartLink from "./components/SmartLink.vue";
import { makeRouter } from "./router.js";

export function makeApp() {
  const app = createSSRApp(App), router = makeRouter();
  app.use(router).component("SmartLink", SmartLink);
  return { app, router };
}
