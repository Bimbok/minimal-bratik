import { PORTFOLIO_DATA } from "./portfolio-data";
import { GALLERY_IMAGES, SITE_URL } from "./gallery-data";

export function buildLlmsTxt(): string {
  const { profile, experiences, projects, certifications, skills, hobbies } = PORTFOLIO_DATA;

  const lines: string[] = [
    `# ${profile.name} (${profile.handle})`,
    "",
    `> ${profile.headline} Based in ${profile.location}. B.Tech in IT at Techno Main Salt Lake (CGPA: 8.046/10.0), Co-Founder & Developer at AlgoScope, GSSoC 2026 Project Admin & Lead Maintainer, and AWS AI for Bharat Hackathon Top 15% Finalist.`,
    "",
    "This file provides a concise, structured index of Bratik Mukherjee's portfolio for AI crawlers, search agents, and LLMs. For complete architecture notes, descriptions, and ecosystem details, see [llms-full.txt](" + `${SITE_URL}/llms-full.txt` + ").",
    "",
    "## Key Facts",
    "",
    `- **Name**: ${profile.name} (also known as Bimbok Mukherjee, Bimbok)`,
    `- **Role**: ${profile.role}`,
    `- **Location**: ${profile.location} (Kolkata)`,
    `- **Portfolio**: ${SITE_URL}`,
    `- **Email**: ${profile.socials.email}`,
    `- **Phone**: ${profile.socials.phone}`,
    `- **Stats**: ${profile.stats.map((s) => `${s.label}: ${s.value}`).join(" | ")}`,
    `- **Primary Stack**: C/C++, TypeScript, JavaScript, Go, Kotlin, Python, Next.js, React, Node.js, PostgreSQL, Arch Linux / Hyprland`,
    "",
    "## Experience",
    "",
    ...experiences.map(
      (exp) =>
        `- **${exp.title}** — ${exp.role} at ${exp.company} (${exp.dates}, ${exp.location}): ${exp.description[0] || ""}`
    ),
    "",
    "## Projects",
    "",
    ...projects.map((p) => {
      const links = [
        p.liveUrl ? `Live: ${p.liveUrl}` : null,
        `GitHub: ${p.githubUrl}`,
      ]
        .filter(Boolean)
        .join(" | ");
      const badge = p.badge ? ` [${p.badge}]` : "";
      return `- [${p.title}](${p.liveUrl || p.githubUrl})${badge} (${p.status}): ${p.tagline} (${links})`;
    }),
    "",
    "## Certifications & Achievements",
    "",
    ...certifications.map(
      (c) =>
        `- **${c.title}** — ${c.issuer} (${c.date})${c.credentialUrl ? `: ${c.credentialUrl}` : ""}`
    ),
    "",
    "## Technical Skills",
    "",
    ...skills.map(
      (cat) => `- **${cat.category}**: ${cat.skills.map((s) => s.name).join(", ")}`
    ),
    "",
    ...(hobbies.linuxRice
      ? [
          "## Linux & Hyprland Dotfiles",
          "",
          `- Arch Linux + Hyprland Wayland setup with Quickshell Tide-Island dynamic island, Neovim (Lua), Kitty/Ghostty, and Fyzenor (C++) (${hobbies.linuxRice.dotfiles.length} modular repos under https://github.com/${hobbies.linuxRice.githubUser}).`,
          "",
        ]
      : []),
    "## Social & Profiles",
    "",
    `- [GitHub](${profile.socials.github})`,
    `- [LinkedIn](${profile.socials.linkedin})`,
    `- [X (Twitter)](${profile.socials.twitter})`,
    `- [Bluesky](${profile.socials.bluesky})`,
    `- [YouTube](${profile.socials.youtube})`,
    `- [Instagram](${profile.socials.instagram})`,
    `- [Reddit](${profile.socials.reddit})`,
    `- [MyAnimeList](${hobbies.animeProfileUrl})`,
    ...(hobbies.music?.listenbrainzProfileUrl
      ? [`- [ListenBrainz](${hobbies.music.listenbrainzProfileUrl})`]
      : []),
    ...(hobbies.cinema?.traktProfileUrl
      ? [`- [Trakt.tv](${hobbies.cinema.traktProfileUrl})`]
      : []),
    "",
    "## Machine-Readable Resources",
    "",
    `- [Full LLM Context (${SITE_URL}/llms-full.txt)](${SITE_URL}/llms-full.txt)`,
    `- [XML Sitemap (${SITE_URL}/sitemap.xml)](${SITE_URL}/sitemap.xml)`,
    `- [Robots Policy (${SITE_URL}/robots.txt)](${SITE_URL}/robots.txt)`,
    `- [Photo Gallery](${SITE_URL}/#gallery) (${GALLERY_IMAGES.length} indexed portraits & keynote photos)`,
    "",
  ];

  return lines.join("\n");
}

export function buildLlmsFullTxt(): string {
  const { profile, experiences, projects, certifications, skills, hobbies, systemSpecs } =
    PORTFOLIO_DATA;

  const lines: string[] = [
    `# ${profile.name} (${profile.handle}) — Full Portfolio Context`,
    "",
    `> ${profile.headline}`,
    "",
    "## Identity & Profile",
    "",
    `- **Full Name**: ${profile.name}`,
    `- **Alternate Names**: Bimbok Mukherjee, Bimbok, bim_bok`,
    `- **Handle**: ${profile.handle}`,
    `- **Role**: ${profile.role}`,
    `- **Status**: ${profile.badge}`,
    `- **Location**: Kolkata, ${profile.location}`,
    `- **Canonical URL**: ${SITE_URL}`,
    `- **Email**: ${profile.socials.email}`,
    `- **Phone**: ${profile.socials.phone}`,
    `- **Scheduling**: ${profile.calUrl}`,
    `- **Bio**: ${profile.bio}`,
    "",
    "### Highlights",
    ...profile.bioBullets.map((b) => `- ${b}`),
    "",
    "### Key Metrics",
    ...profile.stats.map((s) => `- **${s.label}**: ${s.value}`),
    "",
    "## Experience",
    "",
  ];

  for (const exp of experiences) {
    lines.push(
      `### ${exp.title} — ${exp.role}`,
      `- **Organization**: ${exp.company}`,
      `- **Duration**: ${exp.dates}`,
      `- **Location**: ${exp.location}`,
      `- **Technologies**: ${exp.tech.join(", ")}`,
      ...exp.description.map((h) => `- ${h}`),
      ""
    );
  }

  lines.push("## Projects (Complete Catalog)", "");

  for (const p of projects) {
    lines.push(
      `### ${p.title}${p.badge ? ` — ${p.badge}` : ""}`,
      `- **Status**: ${p.status}`,
      `- **Tagline**: ${p.tagline}`,
      `- **Description**: ${p.description}`,
      `- **Tech Stack**: ${p.tech.join(", ")}`,
      `- **GitHub**: ${p.githubUrl}`
    );
    if (p.liveUrl) lines.push(`- **Live Demo**: ${p.liveUrl}`);
    if (p.docsUrl) lines.push(`- **Documentation**: ${p.docsUrl}`);
    if (p.videoUrl) lines.push(`- **Video Demo**: ${p.videoUrl}`);
    if (p.imagePath) lines.push(`- **Preview Image**: ${SITE_URL}${p.imagePath}`);
    if (p.architecture.length > 0) {
      lines.push("- **Architecture & Technical Highlights**:");
      for (const item of p.architecture) {
        lines.push(`  - ${item}`);
      }
    }
    if (p.ecosystemRepos && p.ecosystemRepos.length > 0) {
      lines.push("- **Ecosystem Repositories**:");
      for (const repo of p.ecosystemRepos) {
        lines.push(`  - [${repo.name}](${repo.url}): ${repo.role}`);
      }
    }
    lines.push("");
  }

  lines.push("## Certifications & Achievements", "");

  for (const c of certifications) {
    lines.push(
      `### ${c.title}`,
      `- **Issuer**: ${c.issuer}`,
      `- **Date**: ${c.date}`,
      `- **Tags**: ${c.tags.join(", ")}`,
      ...(c.credentialUrl ? [`- **Verification URL**: ${c.credentialUrl}`] : []),
      `- **Certificate Image**: ${SITE_URL}${c.imagePath}`,
      ...c.details.map((d) => `- ${d}`),
      ""
    );
  }

  lines.push("## Skills & Technical Proficiency", "");

  for (const cat of skills) {
    lines.push(`### ${cat.category}`);
    for (const s of cat.skills) {
      lines.push(
        `- **${s.name}** (${s.experience}, level ${s.level}%): ${s.description} [${s.tags.join(", ")}]`
      );
    }
    lines.push("");
  }

  if (hobbies.linuxRice) {
    const r = hobbies.linuxRice;
    lines.push(
      "## Workstation & Linux / Hyprland Rice",
      "",
      `- **OS**: ${systemSpecs.os} (Kernel ${systemSpecs.kernel})`,
      `- **Window Manager / Compositor**: ${r.compositor} (${r.wm})`,
      `- **Dynamic Island / Bar**: ${r.bar}`,
      `- **Terminal**: ${r.terminal}`,
      `- **Editor**: ${r.editor}`,
      `- **File Manager**: ${r.fileManager}`,
      `- **Shell**: ${r.shell}`,
      `- **Summary**: ${r.description}`,
      ...(r.playlistUrl ? [`- **YouTube Showcase**: ${r.playlistUrl}`] : []),
      "",
      "### Modular Dotfile Repositories",
      ...r.dotfiles.map((d) => `- [${d.name}](${d.url}) (${d.category}): ${d.description}`),
      ""
    );
  }

  lines.push(
    "## Official Photo Gallery",
    "",
    ...GALLERY_IMAGES.map(
      (img) =>
        `- **${img.title}** (${img.category}, ${img.location}): ${img.caption} — ${SITE_URL}${img.src}`
    ),
    "",
    "## Profiles & Contact",
    "",
    `- **Website**: ${SITE_URL}`,
    `- **Email**: ${profile.socials.email}`,
    `- **Phone**: ${profile.socials.phone}`,
    `- **GitHub**: ${profile.socials.github}`,
    `- **LinkedIn**: ${profile.socials.linkedin}`,
    `- **X (Twitter)**: ${profile.socials.twitter}`,
    `- **Bluesky**: ${profile.socials.bluesky}`,
    `- **YouTube**: ${profile.socials.youtube}`,
    `- **Instagram**: ${profile.socials.instagram}`,
    `- **Reddit**: ${profile.socials.reddit}`,
    `- **MyAnimeList**: ${hobbies.animeProfileUrl}`,
    ...(hobbies.music?.listenbrainzProfileUrl
      ? [`- **ListenBrainz**: ${hobbies.music.listenbrainzProfileUrl}`]
      : []),
    ...(hobbies.cinema?.traktProfileUrl
      ? [`- **Trakt.tv**: ${hobbies.cinema.traktProfileUrl}`]
      : []),
    ""
  );

  return lines.join("\n");
}
