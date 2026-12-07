
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ThemeProvider } from "@/hooks/useTheme";
import { Layout } from "@/components/Layout";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Research } from "@/pages/Research";
import { ResearchDetail } from "@/pages/ResearchDetail";
import { Projects } from "@/pages/Projects";
import { ProjectDetail } from "@/pages/ProjectDetail";
import { Publications } from "@/pages/Publications";
import { PublicationDetail } from "@/pages/PublicationDetail";
import { People } from "@/pages/People";
import { PersonDetail } from "@/pages/PersonDetail";
import { News } from "@/pages/News";
import { NewsDetail } from "@/pages/NewsDetail";
import { Facilities } from "@/pages/Facilities";
import { FacilityDetail } from "@/pages/FacilityDetail";
import { Contact } from "@/pages/Contact";
import { Join } from "@/pages/Join";
import { NotFound } from "@/pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="research" element={<Research />} />
            <Route path="research/:areaId" element={<ResearchDetail />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:projectId" element={<ProjectDetail />} />
            <Route path="publications" element={<Publications />} />
            <Route path="publications/:pubId" element={<PublicationDetail />} />
            <Route path="people" element={<People />} />
            <Route path="people/:personId" element={<PersonDetail />} />
            <Route path="news" element={<News />} />
            <Route path="news/:slug" element={<NewsDetail />} />
            <Route path="facilities" element={<Facilities />} />
            <Route path="facilities/:facilityId" element={<FacilityDetail />} />
            <Route path="contact" element={<Contact />} />
            <Route path="join" element={<Join />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
