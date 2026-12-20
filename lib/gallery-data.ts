export interface GalleryImage {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
  description: string;
  category: "Portrait" | "Speaker" | "Keynote";
  location: string;
  orientation: "portrait" | "landscape";
  objectPosition: "object-top" | "object-center";
}

export const SITE_URL = "https://bratikmkj.vercel.app";

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "developer-portrait",
    src: "/images/profile/bratik-mukherjee-developer.jpg",
    width: 941,
    height: 1672,
    title: "Developer Portrait",
    caption: "Bratik Mukherjee (Bimbok) — Full Stack Developer & Systems Architect",
    alt: "Bratik Mukherjee (Bimbok) portrait headshot - Full Stack Developer and Systems Architect in Kolkata, India",
    description:
      "Official portrait headshot of Bratik Mukherjee (also known as Bimbok), Full Stack Developer, Systems Architect, and Co-Founder of AlgoScope based in Kolkata, India.",
    category: "Portrait",
    location: "Kolkata, India",
    orientation: "portrait",
    objectPosition: "object-top",
  },
  {
    id: "keynote-speaker",
    src: "/images/profile/bratik-mukherjee-bimbok-speaker.jpg",
    width: 1672,
    height: 941,
    title: "Keynote on Technology & Entrepreneurship",
    caption: "Speaking on engineering mindset and entrepreneurship beyond technical skills",
    alt: "Bratik Mukherjee (Bimbok) delivering a keynote speech on technology, system architecture, and entrepreneurship",
    description:
      "Bratik Mukherjee (Bimbok) delivering a talk discussing why engineers benefit from pairing technical depth with entrepreneurship and product thinking.",
    category: "Speaker",
    location: "Techno Main Salt Lake",
    orientation: "landscape",
    objectPosition: "object-center",
  },
  {
    id: "stage-presentation",
    src: "/images/profile/bratik-mukherjee-keynote.jpg",
    width: 1672,
    height: 941,
    title: "Stage Presentation",
    caption: "Addressing the audience at the university technical talk",
    alt: "Bratik Mukherjee speaking at the podium during a technical presentation at Techno Main Salt Lake",
    description:
      "Bratik Mukherjee addressing students and peers from the podium during a technical debate and presentation event at Techno Main Salt Lake.",
    category: "Keynote",
    location: "Techno Main Salt Lake",
    orientation: "landscape",
    objectPosition: "object-center",
  },
  {
    id: "outdoor-portrait",
    src: "/images/profile/bratik-mukherjee-bimbok.jpg",
    width: 1088,
    height: 1446,
    title: "Evening Portrait",
    caption: "Bratik Mukherjee (Bimbok) — Outdoor portrait in West Bengal",
    alt: "Bratik Mukherjee (Bimbok) outdoor evening portrait in West Bengal, India",
    description:
      "Outdoor evening portrait of Bratik Mukherjee (Bimbok), software developer and systems architect in West Bengal, India.",
    category: "Portrait",
    location: "West Bengal, India",
    orientation: "portrait",
    objectPosition: "object-top",
  },
];
