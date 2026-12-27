import "./style.css";
import { makeApp } from "./app.js";

const { app, router } = makeApp();
router.isReady().then(() => {
  // the built pages already contain their HTML; in development #app starts empty
  const root = document.getElementById("app");
  if (!root.firstElementChild) root.textContent = "";
  app.mount(root);
});
