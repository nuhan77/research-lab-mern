export interface GalleryItem {
  id: string;
  src: string;
  caption: string;
  alt?: string;
}

/**
 * Gallery photos shown on the "News & Events" page (subset) and the
 * full /gallery page.
 *
 * NOTE: These are seeded placeholder images so the grid renders right now.
 * To use real photos, drop files into `frontend/public/gallery/` and point
 * `src` at them, e.g. `src: "/gallery/workshop-easys.jpg"`.
 */
export const galleryData: GalleryItem[] = [
  {
    id: "g-1",
    src: "https://picsum.photos/seed/nexus-easys-workshop/1200/800",
    caption: "EASys 2024 — International Workshop on Embedded AI for Sustainable Systems",
    alt: "Attendees at the EASys 2024 embedded AI workshop at Islamic University",
  },
  {
    id: "g-2",
    src: "https://picsum.photos/seed/nexus-iot-deployment/1200/900",
    caption: "Field deployment of the 200-node IoT network for precision agriculture",
    alt: "Researchers installing solar-powered sensor nodes in a field",
  },
  {
    id: "g-3",
    src: "https://picsum.photos/seed/nexus-robotics-bench/1200/800",
    caption: "Tactile-guided manipulation experiments on the lab manipulation bench",
    alt: "Robotic arm with tactile sensing hardware during an experiment",
  },
  {
    id: "g-4",
    src: "https://picsum.photos/seed/nexus-gan-charger/1200/800",
    caption: "350 kW GaN fast-charger prototype on the power-electronics testbed",
    alt: "GaN-based EV fast charger prototype with integrated magnetics",
  },
  {
    id: "g-5",
    src: "https://picsum.photos/seed/smartlab-icra-award/1200/800",
    caption: "Smart Lab team receiving the Best Paper Award at IEEE ICRA 2024",
    alt: "Students and faculty celebrating the ICRA 2024 Best Paper Award",
  },
  {
    id: "g-6",
    src: "https://picsum.photos/seed/nexus-students-research/1200/900",
    caption: "Master's and Hons students during weekly research group meetings",
    alt: "Graduate students working together on research problems",
  },
  {
    id: "g-7",
    src: "https://picsum.photos/seed/nexus-microgrid-lab/1200/800",
    caption: "50 kW hardware-in-the-loop testbed for renewable microgrid research",
    alt: "Power electronics lab with microgrid simulation rig",
  },
  {
    id: "g-8",
    src: "https://picsum.photos/seed/nexus-student-competition/1200/800",
    caption: "Student design competition: TinyML for Agriculture",
    alt: "Student teams presenting their TinyML agriculture prototypes",
  },
  {
    id: "g-9",
    src: "https://picsum.photos/seed/nexus-keynote-talk/1200/800",
    caption: "Keynote sessions from the EASys 2024 guest speakers",
    alt: "Guest speaker presenting during a keynote session",
  },
  {
    id: "g-10",
    src: "https://picsum.photos/seed/nexus-energy-harvesting/1200/900",
    caption: "Energy-harvesting system demonstration on a battery-free node",
    alt: "Engineers demonstrating an energy-harvesting IoT node",
  },
  {
    id: "g-11",
    src: "https://picsum.photos/seed/nexus-collab-partners/1200/800",
    caption: "Partnership meeting with our industry collaborators",
    alt: "Lab team in a discussion with industry partners",
  },
  {
    id: "g-12",
    src: "https://picsum.photos/seed/smartlab-tour/1200/800",
    caption: "Visitors on a tour of the Smart Lab",
    alt: "Group visiting the Smart Lab facilities",
  },
];
