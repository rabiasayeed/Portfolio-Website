export const getPath = () => window.location.pathname.replace(/\/$/, "") || "/";
export const navigate = (path) => {
  if (path === window.location.pathname) return;
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
};
