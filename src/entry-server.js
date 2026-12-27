import { renderToString } from "vue/server-renderer";
import { makeApp } from "./app.js";
import { routes } from "./router.js";

export const pages = routes.map(r => r.path);
export async function render(url) {
  const { app, router } = makeApp();
  await router.push(url);
  await router.isReady();
  return { html: await renderToString(app), meta: router.currentRoute.value.meta };
}
