"use client";

/**
 * Public content API — one function per backend endpoint.
 *
 * Only JSON metadata is fetched here. Image fields arrive as Cloudinary URLs
 * (plain strings); the bytes are requested later by the `<img>` that renders
 * them, so a collection fetch never downloads images.
 */
import { request } from "./client";
import type {
  AboutContent,
  GalleryImage,
  HomeContent,
  NewsItem,
  Person,
  Project,
  Publication,
  ResearchArea,
  SiteSettings,
} from "./types";

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const contentApi = {
  settings: () => request<SiteSettings>("/settings"),
  about: () => request<AboutContent>("/about"),
  home: () => request<HomeContent>("/home"),
  researchAreas: () => request<ResearchArea[]>("/research-areas"),
  projects: () => request<Project[]>("/projects"),
  publications: () => request<Publication[]>("/publications"),
  people: () => request<Person[]>("/people"),
  news: () => request<NewsItem[]>("/news"),
  gallery: () => request<GalleryImage[]>("/gallery"),
  submitContact: (payload: ContactPayload) =>
    request<{ ok: boolean; id: string }>("/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
