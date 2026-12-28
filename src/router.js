import { createMemoryHistory, createRouter, createWebHistory } from "vue-router";
import { content } from "./content.js";
import { focusTarget } from "./lib/ui.js";
import Home from "./views/Home.vue";
import About from "./views/About.vue";
import Blog from "./views/Blog.vue";
import BlogPost from "./views/BlogPost.vue";
import Consultancy from "./views/Consultancy.vue";
import Research from "./views/Research.vue";
import Teaching from "./views/Teaching.vue";
import Development from "./views/Development.vue";
import NotFound from "./views/NotFound.vue";

const NAME = content.profile.name;
const page = (path, component, title, description) => ({ path, component, meta: { title: `${title} | ${NAME}`, description } });

export const routes = [
  { path: "/", component: Home, meta: { title: `${NAME} | AI Engineer & Researcher`, description: "Muhammad Jamil: AI engineer, software developer and research and innovation consultant. Works on healthcare AI, Horizon Europe Health cluster proposals and software for international clients." } },
  page("/about", About, "About", "Biography, experience, education, honours and skills of Muhammad Jamil."),
  page("/blog", Blog, "Blog", "Papers, awards, grants and write-ups by Muhammad Jamil."),
  ...content.posts.filter(p => p.body).map(p => ({ ...page(`/blog/${p.id}`, BlogPost, p.title, p.summary || p.title), props: { post: p } })),
  page("/consultancy", Consultancy, "Consulting", "Professional consultancy services by Muhammad Jamil: Horizon Europe and international proposal writing, LLM and RAG solutions, computer vision, healthcare AI, security for connected systems, web and mobile development, MLOps and training."),
  page("/research", Research, "Research", "Grants and a searchable list of Muhammad Jamil's journal articles, conference papers and work under review, with BibTeX export."),
  page("/teaching", Teaching, "Teaching", "Courses, teaching methodology, supervised final-year projects and academic service of Muhammad Jamil."),
  page("/development", Development, "Development", "Software products and client work developed by Muhammad Jamil with Laravel, Flutter and REST APIs."),
];

export function makeRouter() {
  const router = createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes: [
      ...routes,
      // links from before the clean URLs
      { path: "/index.html", redirect: to => ({ path: "/", query: to.query, hash: to.hash }) },
      { path: "/:name([a-z]+).html", redirect: to => ({ path: `/${to.params.name}`, query: to.query, hash: to.hash }) },
      { path: "/:rest(.*)*", component: NotFound, meta: { title: `Page Not Found | ${NAME}`, description: "Page not found." } },
    ],
    scrollBehavior(to, from, saved) {
      if (saved) return { ...saved, behavior: "instant" };
      if (to.hash || (to.path === from.path && to.fullPath !== from.fullPath)) return false;
      return { top: 0, behavior: "instant" };
    },
  });
  if (!import.meta.env.SSR) {
    router.afterEach((to, from, failure) => {
      document.title = to.meta.title;
      // also runs when the visitor clicks a link to the section they already visited
      if (to.hash) setTimeout(() => focusTarget(decodeURIComponent(to.hash.slice(1))), from.path === to.path ? 0 : 80);
      else if (failure) scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  return router;
}
