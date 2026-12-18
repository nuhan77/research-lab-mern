
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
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
import { Gallery } from "@/pages/Gallery";
import { Facilities } from "@/pages/Facilities";
import { FacilityDetail } from "@/pages/FacilityDetail";
import { Contact } from "@/pages/Contact";
import { Join } from "@/pages/Join";
import { NotFound } from "@/pages/NotFound";
import { ContentProvider } from "@/contexts/ContentContext";
import { AdminAuthProvider } from "@/admin/contexts/AdminAuthContext";
import { RequireAdmin } from "@/admin/components/RequireAdmin";
import { AdminContentProvider } from "@/admin/contexts/AdminContentContext";
import { AdminLayout } from "@/admin/components/AdminLayout";
import { DashboardRoute } from "@/admin/pages/DashboardPage";
import { PeopleRoute } from "@/admin/pages/PeoplePage";
import { ProjectsRoute } from "@/admin/pages/ProjectsPage";
import { PublicationsRoute } from "@/admin/pages/PublicationsPage";
import { ResearchAreasRoute } from "@/admin/pages/ResearchAreasPage";
import { NewsRoute } from "@/admin/pages/NewsPage";
import { MessagesRoute } from "@/admin/pages/MessagesPage";
import { AdminsRoute } from "@/admin/pages/AdminsPage";
import { AboutRoute } from "@/admin/pages/AboutPage";
import { HomeRoute } from "@/admin/pages/HomePage";
import { AdminLoginRoute } from "@/admin/pages/AdminLoginPage";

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
          {/* Admin panel (JWT protected) */}
          {AdminLoginRoute}
          <Route
            path="/admin"
            element={
              <AdminAuthProvider>
                <RequireAdmin>
                  <AdminContentProvider>
                    <AdminLayout />
                  </AdminContentProvider>
                </RequireAdmin>
              </AdminAuthProvider>
            }
          >
            {DashboardRoute}
            {PeopleRoute}
            {ProjectsRoute}
            {PublicationsRoute}
            {ResearchAreasRoute}
            {NewsRoute}
            {MessagesRoute}
            {AdminsRoute}
            {AboutRoute}
            {HomeRoute}
          </Route>

          <Route
            path="/"
            element={
              <ContentProvider>
                <Layout />
              </ContentProvider>
            }
          >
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
            <Route path="news-and-events" element={<News />} />
            <Route path="news-and-events/:slug" element={<NewsDetail />} />
            <Route path="news" element={<Navigate to="/news-and-events" replace />} />
            <Route path="news/:slug" element={<Navigate to="/news-and-events" replace />} />
            <Route path="gallery" element={<Gallery />} />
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
