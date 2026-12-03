import { useEffect, useState } from "react";

// Pathname-based routing via history.pushState + popstate; no router dependency.
const BASE_PATH = new URL(import.meta.env.BASE_URL, window.location.href)
  .pathname;

export const HOME_PATH = BASE_PATH;
export const ADMIN_PATH = `${BASE_PATH}admin`;

function currentRoute() {
  return /\/admin\/?$/.test(window.location.pathname) ? "admin" : "home";
}

export function navigate(event, path) {
  // Let modified clicks (new tab/window) behave like normal links.
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  window.history.pushState(null, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function useRoute() {
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    const onPopState = () => setRoute(currentRoute());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  return route;
}
