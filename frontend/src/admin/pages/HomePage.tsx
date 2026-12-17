"use client";

import { Route } from "react-router-dom";
import { useAdminContent } from "../contexts/AdminContentContext";
import { SingleEditor, type FieldDef } from "../components/SingleEditor";

const homeFields: FieldDef[] = [
  { key: "heroTitle", label: "Hero Title", kind: "text" },
  { key: "heroSubtitle", label: "Hero Subtitle", kind: "text" },
  { key: "heroDescription", label: "Hero Description", kind: "textarea" },
  { key: "heroImage", label: "Hero Image", kind: "image", uploadScope: "home" },
  { key: "videoUrl", label: "Video URL", kind: "text" },
  { key: "calloutTitle", label: "Callout Title", kind: "text" },
  { key: "calloutDescription", label: "Callout Description", kind: "textarea" },
  { key: "calloutButtonLabel", label: "Callout Button Label", kind: "text" },
  { key: "calloutButtonLink", label: "Callout Button Link", kind: "text" },
  { key: "featuredResearchAreas", label: "Featured Research Areas", kind: "tags" },
  { key: "featuredProjects", label: "Featured Projects", kind: "tags" },
  { key: "featuredPublications", label: "Featured Publications", kind: "tags" },
  { key: "latestNews", label: "Latest News", kind: "tags" },
];

export function HomePage() {
  const { home, loading, saveHome } = useAdminContent();
  return (
    <SingleEditor
      title="Home"
      doc={home as unknown as Record<string, any> | null}
      loading={loading}
      save={saveHome}
      fields={homeFields}
    />
  );
}

export const HomeRoute = <Route path="home" element={<HomePage />} />;
