import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import WorkPage from "./pages/WorkPage";
import ContactPage from "./pages/ContactPage";
import ProjectDetail from "./pages/ProjectDetail";
import { getPath, navigate } from "./router";
import "./pages/pages.css";

const App = () => {
  const [path, setPath] = useState(getPath());

  useEffect(() => {
    const onNavigate = () => setPath(getPath());
    window.addEventListener("popstate", onNavigate);
    return () => {
      window.removeEventListener("popstate", onNavigate);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [path]);

  const go = (to) => { navigate(to); setPath(getPath()); };
  const projectMatch = path.match(/^\/work\/([^/]+)$/);
  let page;
  if (projectMatch) page = <ProjectDetail slug={projectMatch[1]} onNavigate={go} />;
  else if (path === "/about") page = <AboutPage onNavigate={go} />;
  else if (path === "/work") page = <WorkPage onNavigate={go} />;
  else if (path === "/contact") page = <ContactPage />;
  else page = <Home onNavigate={go} />;

  return (
    <div className="site-shell">
      <Navbar path={path} onNavigate={go} />
      <main className="page-wrap">{page}</main>
      <Footer onNavigate={go} />
    </div>
  );
};

export default App;
