"use client";

import { Route } from "react-router-dom";
import { useAdminContent } from "../contexts/AdminContentContext";
import { SingleEditor, type FieldDef } from "../components/SingleEditor";

const aboutFields: FieldDef[] = [
  { key: "mission", label: "Mission", kind: "textarea" },
  { key: "vision", label: "Vision", kind: "textarea" },
  { key: "philosophy", label: "Philosophy", kind: "textarea" },
  { key: "history", label: "History", kind: "textarea" },
];

export function AboutPage() {
  const { about, loading, saveAbout } = useAdminContent();
  return (
    <SingleEditor
      title="About"
      doc={about as unknown as Record<string, any> | null}
      loading={loading}
      save={saveAbout}
      fields={aboutFields}
    />
  );
}

export const AboutRoute = <Route path="about" element={<AboutPage />} />;
