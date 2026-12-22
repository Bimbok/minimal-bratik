import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "../lib/theme-context";
import { GALLERY_IMAGES, SITE_URL } from "../lib/gallery-data";
import { PORTFOLIO_DATA } from "../lib/portfolio-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const ALLOWED_HOSTS = new Set([
  "bratikmkj.vercel.app",
  "bimbokmkj.vercel.app",
]);

async function getRequestOrigin(): Promise<string> {
  const headerList = await headers();
  const rawHost = (
    headerList.get("x-forwarded-host") ||
    headerList.get("host") ||
    ""
  )
    .split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "");

  if (ALLOWED_HOSTS.has(rawHost)) {
    return `https://${rawHost}`;
  }
  return SITE_URL;
}

export async function generateMetadata(): Promise<Metadata> {
  const origin = await getRequestOrigin();

  return {
    metadataBase: new URL(origin),
    title: {
      default: "Bratik Mukherjee (Bimbok) | Full Stack & Software Developer — System Architect",
      template: "%s | Bratik Mukherjee (Bimbok)",
    },
    description:
      "Bratik Mukherjee (also known as Bimbok Mukherjee) is a Full-Stack Developer & Systems Architect based in Kolkata, India. Co-Founder of AlgoScope, GSSoC 2026 Lead Maintainer, and AWS Hackathon Top 15% Finalist. Specializing in C/C++, Next.js, React, Node.js, Go, Kotlin, Python, and PostgreSQL.",
    keywords: [
      "Bratik Mukherjee",
      "Bimbok Mukherjee",
      "Bimbok",
      "Bimbok Portfolio",
      "Bratik Mukherjee Portfolio",
      "Bratik Mukherjee Developer",
      "Bimbok Developer",
      "Full Stack Developer Kolkata",
      "Software Developer India",
      "System Architect",
      "AlgoScope Co-Founder",
      "GSSoC 2026 Maintainer",
      "AWS Hackathon Finalist",
      "Techno Main Salt Lake",
      "React.js Developer",
      "Next.js Systems Architect",
      "C++ Linux File Manager",
      "Go Bimagic CLI",
      "Kotlin Android MVVM",
      "Python ChromaDB AI",
      "PostgreSQL Database Architect",
      "Arch Linux Hyprland",
      "Bratik Mukherjee Photos",
      "Bratik Mukherjee Images",
      "Bratik Mukherjee Keynote",
      "Bratik Mukherjee Speaker",
      "Bimbok Photos",
      "Bimbok Images",
      "Bimbok Face",
      "Bratik Mukherjee Face",
    ],
    authors: [{ name: "Bratik Mukherjee (Bimbok)", url: "https://github.com/Bimbok" }],
    creator: "Bratik Mukherjee (Bimbok)",
    publisher: "Bratik Mukherjee",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: "https://avatars.githubusercontent.com/u/132834022?v=4", type: "image/png" },
        { url: "/icon.png", type: "image/png" },
      ],
      shortcut: "https://avatars.githubusercontent.com/u/132834022?v=4",
      apple: "https://avatars.githubusercontent.com/u/132834022?v=4",
    },
    openGraph: {
      title: "Bratik Mukherjee (Bimbok) | Full Stack & Software Developer — System Architect",
      description:
        "Official portfolio of Bratik Mukherjee (Bimbok Mukherjee). Co-Founder of AlgoScope, GSSoC 2026 Maintainer, AWS Hackathon Finalist. Systems & Web Architect specialized in Next.js, C/C++, Go, Kotlin & PostgreSQL.",
      url: origin,
      siteName: "Bratik Mukherjee (Bimbok) Portfolio",
      images: [
        {
          url: `${origin}/images/profile/bratik-mukherjee-developer.jpg`,
          width: 941,
          height: 1672,
          alt: "Bratik Mukherjee (Bimbok) - Full Stack Developer & Systems Architect",
        },
        {
          url: `${origin}/images/profile/bratik-mukherjee-bimbok-speaker.jpg`,
          width: 1672,
          height: 941,
          alt: "Bratik Mukherjee (Bimbok) Keynote Speaker on Technology & Entrepreneurship",
        },
        {
          url: `${origin}/banner.png`,
          width: 1200,
          height: 630,
          alt: "Bratik Mukherjee (Bimbok) Portfolio Banner",
        },
        {
          url: `${origin}/images/profile/bratik-mukherjee-keynote.jpg`,
          width: 1672,
          height: 941,
          alt: "Bratik Mukherjee Presenting Software Engineering Principles",
        },
        {
          url: `${origin}/images/profile/bratik-mukherjee-bimbok.jpg`,
          width: 1088,
          height: 1446,
          alt: "Bratik Mukherjee (Bimbok) Portrait in West Bengal",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Bratik Mukherjee (Bimbok) | Full Stack & Software Developer — System Architect",
      description:
        "Bratik Mukherjee (Bimbok) - Full-Stack Developer & Systems Architect. Co-Founder of AlgoScope, GSSoC 2026 Lead Maintainer, AWS Hackathon Finalist.",
      creator: "@bimbokmkj",
      images: [
        `${origin}/images/profile/bratik-mukherjee-developer.jpg`,
        `${origin}/images/profile/bratik-mukherjee-bimbok-speaker.jpg`,
        `${origin}/banner.png`,
      ],
    },
    alternates: {
      canonical: SITE_URL,
    },
    verification: {
      google: "gFurputTJW0d-GTnJHv-VcLR0X_g7NSB-N2VV71rMno",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const galleryImageObjects = GALLERY_IMAGES.map((img) => ({
    "@type": "ImageObject",
    "@id": `${SITE_URL}${img.src}`,
    url: `${SITE_URL}${img.src}`,
    contentUrl: `${SITE_URL}${img.src}`,
    width: img.width,
    height: img.height,
    name: `Bratik Mukherjee (Bimbok) — ${img.title}`,
    caption: img.caption,
    description: img.description,
    contentLocation: img.location,
    author: { "@id": `${SITE_URL}/#person` },
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Bratik Mukherjee (Bimbok) | Full Stack & Software Developer — System Architect",
        description:
          "Official portfolio of Bratik Mukherjee (Bimbok Mukherjee), Co-Founder at AlgoScope and Systems Architect based in Kolkata, India.",
        mainEntity: { "@id": `${SITE_URL}/#person` },
        hasPart: [
          { "@id": `${SITE_URL}/#gallery` },
          { "@id": `${SITE_URL}/#projects` },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Featured Software & Systems Projects by Bratik Mukherjee (Bimbok)",
        itemListElement: PORTFOLIO_DATA.projects.slice(0, 8).map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.tagline,
            codeRepository: project.githubUrl,
            url: project.liveUrl || project.githubUrl,
            programmingLanguage: project.tech.slice(0, 4),
            author: { "@id": `${SITE_URL}/#person` },
            ...(project.imagePath ? { image: `${SITE_URL}${project.imagePath}` } : {}),
          },
        })),
      },
      {
        "@type": "ImageGallery",
        "@id": `${SITE_URL}/#gallery`,
        url: `${SITE_URL}/#gallery`,
        name: "Bratik Mukherjee (Bimbok) — Official Photo Gallery",
        description:
          "Developer portraits, keynote speeches, and stage presentations of Bratik Mukherjee (Bimbok).",
        author: { "@id": `${SITE_URL}/#person` },
        associatedMedia: galleryImageObjects,
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Bratik Mukherjee",
        alternateName: ["Bimbok Mukherjee", "Bimbok", "bim_bok"],
        givenName: "Bratik",
        familyName: "Mukherjee",
        jobTitle: "Full Stack & Software Developer — System Architect",
        description:
          "Results-driven Full-Stack Developer & Systems Architect based in Kolkata, India. Co-Founder of AlgoScope, GSSoC 2026 Maintainer, AWS Hackathon Finalist.",
        url: SITE_URL,
        image: [
          ...galleryImageObjects,
          {
            "@type": "ImageObject",
            "@id": "https://avatars.githubusercontent.com/u/132834022?v=4",
            url: "https://avatars.githubusercontent.com/u/132834022?v=4",
            caption: "Bratik Mukherjee GitHub Avatar (Bimbok)",
            name: "Bratik Mukherjee GitHub Avatar",
          },
        ],
        email: "bimbokmkj@gmail.com",
        telephone: "+919883593295",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kolkata",
          addressRegion: "West Bengal",
          addressCountry: "India",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Techno Main Salt Lake",
        },
        worksFor: {
          "@type": "Organization",
          name: "AlgoScope",
        },
        sameAs: [
          "https://github.com/Bimbok",
          "https://linkedin.com/in/bimbok",
          "https://x.com/bimbokmkj",
          "https://bsky.app/profile/bimbok.bsky.social",
          "https://www.instagram.com/bimbokmkj/",
          "https://youtube.com/@bimbokmkj",
          "https://www.reddit.com/user/bim_bok/",
        ],
        knowsAbout: [
          "Software Development",
          "System Architecture",
          "React.js",
          "Next.js",
          "TypeScript",
          "C++",
          "Go",
          "Kotlin",
          "Python",
          "PostgreSQL",
          "Linux",
          "D3.js",
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="google-site-verification" content="gFurputTJW0d-GTnJHv-VcLR0X_g7NSB-N2VV71rMno" />
        <link rel="preconnect" href="https://avatars.githubusercontent.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://skillicons.dev" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.lanyard.rest" />
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="LLMs-Full.txt" href="/llms-full.txt" />
        <link rel="icon" href="https://avatars.githubusercontent.com/u/132834022?v=4" />
        <link rel="apple-touch-icon" href="https://avatars.githubusercontent.com/u/132834022?v=4" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[var(--bg-main)] text-[var(--text-primary)] transition-colors duration-200">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
