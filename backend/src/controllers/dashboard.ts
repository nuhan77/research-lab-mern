import type { Request, Response } from "express";
import { TeamMember } from "../models/TeamMember";
import { Project } from "../models/Project";
import { Publication } from "../models/Publication";
import { ResearchArea } from "../models/ResearchArea";
import { Announcement } from "../models/Announcement";
import { GalleryImage } from "../models/GalleryImage";
import { ContactMessage } from "../models/ContactMessage";
import { asyncHandler } from "../utils/errors";

/** GET /api/admin/dashboard — aggregate counts for the CMS overview. */
export const dashboard = asyncHandler(async (_req: Request, res: Response) => {
  const [
    people,
    peoplePublished,
    projects,
    projectsPublished,
    publications,
    publicationsPublished,
    areas,
    areasPublished,
    news,
    newsPublished,
    gallery,
    galleryPublished,
    unreadMessages,
  ] = await Promise.all([
    TeamMember.countDocuments(),
    TeamMember.countDocuments({ isPublished: true }),
    Project.countDocuments(),
    Project.countDocuments({ isPublished: true }),
    Publication.countDocuments(),
    Publication.countDocuments({ isPublished: true }),
    ResearchArea.countDocuments(),
    ResearchArea.countDocuments({ isPublished: true }),
    Announcement.countDocuments(),
    Announcement.countDocuments({ isPublished: true }),
    GalleryImage.countDocuments(),
    GalleryImage.countDocuments({ isPublished: true }),
    ContactMessage.countDocuments({ isRead: false }),
  ]);

  res.json({
    people: { total: people, published: peoplePublished },
    projects: { total: projects, published: projectsPublished },
    publications: { total: publications, published: publicationsPublished },
    researchAreas: { total: areas, published: areasPublished },
    news: { total: news, published: newsPublished },
    gallery: { total: gallery, published: galleryPublished },
    messages: { unread: unreadMessages },
  });
});
