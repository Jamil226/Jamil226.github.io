import { createSSRApp } from "vue";
import App from "./App.vue";
import SmartLink from "./components/SmartLink.vue";
import { magnetic, rv } from "./lib/directives.js";
import { makeRouter } from "./router.js";

export function makeApp() {
  const app = createSSRApp(App), router = makeRouter();
  app.use(router).component("SmartLink", SmartLink).directive("rv", rv).directive("magnetic", magnetic);
  return { app, router };
}
