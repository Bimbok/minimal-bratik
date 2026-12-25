export interface ProjectEcosystemRepo {
  name: string;
  role: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  repoPath: string;
  badge?: string;
  tagline: string;
  description: string;
  imagePath?: string;
  architecture: string[];
  ecosystemRepos?: ProjectEcosystemRepo[];
  tech: string[];
  techIcons?: string[];
  logoUrl?: string;
  status: "Live" | "Active" | "Building";
  githubUrl: string;
  cloneUrl?: string;
  secondaryGithubUrl?: string;
  secondaryRepoLabel?: string;
  docsUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  localVideoUrl?: string;
  youtubeId?: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  role: string;
  company: string;
  dates: string;
  location: string;
  description: string[];
  tech: string[];
  logoUrl: string;
  type?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  imagePath: string;
  details: string[];
  tags: string[];
}

export interface AnimeItem {
  id: number;
  title: string;
  titleEnglish?: string;
  titleJapanese?: string;
  imageUrl: string;
  episodesWatched: number;
  totalEpisodes: number;
  score: number;
  status: "watching" | "completed" | "on_hold" | "plan_to_watch";
  isFavorite?: boolean;
  genres: string[];
  year?: number | string;
  url: string;
  synopsis?: string;
  updatedAt?: string;
}

export interface RiceScreenshot {
  id: string;
  title: string;
  category: string;
  description: string;
  imagePath: string;
  tags: string[];
}

export interface DotfileRepo {
  name: string;
  repo: string;
  url: string;
  description: string;
  category: string;
  cloneCmd: string;
}

export interface LinuxRiceData {
  wm: string;
  distro: string;
  shell: string;
  terminal: string;
  editor: string;
  bar: string;
  launcher: string;
  fileManager: string;
  compositor: string;
  description: string;
  githubUser: string;
  videoUrl?: string;
  playlistUrl?: string;
  localVideoUrl?: string;
  youtubeId?: string;
  screenshots: RiceScreenshot[];
  dotfiles: DotfileRepo[];
}

export interface MusicTrack {
  id?: string;
  name: string;
  artist: string;
  album?: string;
  imageUrl?: string;
  url?: string;
  nowPlaying?: boolean;
  playedAt?: string;
  loved?: boolean;
  playcount?: number;
}

export interface MusicArtist {
  name: string;
  playcount?: number;
  imageUrl?: string;
  url?: string;
}

export interface MusicStats {
  scrobbles: number;
  artists: number;
  lovedTracks: number;
  scrobblesThisWeek?: number;
}

export interface MusicData {
  listenbrainzUsername?: string;
  listenbrainzProfileUrl?: string;
  lastfmUsername?: string;
  lastfmProfileUrl?: string;
  avatarUrl?: string;
  stats: MusicStats;
  topTrack?: MusicTrack;
  topTracks?: MusicTrack[];
  lovedTracks?: MusicTrack[];
  nowPlaying?: MusicTrack | null;
  recentTracks: MusicTrack[];
  topArtists?: MusicArtist[];
  topGenres?: string[];
}

export interface TraktHistoryItem {
  id: string | number;
  type: "movie" | "episode";
  title: string;
  showTitle?: string;
  season?: number;
  number?: number;
  year?: number;
  rating?: number;
  posterUrl?: string;
  screenshotUrl?: string;
  watchedAt?: string;
  genres?: string[];
  overview?: string;
  url?: string;
}

export interface TraktStats {
  moviesWatched: number;
  episodesWatched: number;
  showsWatched: number;
  totalHours: number;
}

export interface TraktShowItem {
  id: string | number;
  title: string;
  year?: number;
  plays: number;
  rating?: number;
  posterUrl?: string;
  fanartUrl?: string;
  genres?: string[];
  network?: string;
  url?: string;
}

export interface TraktMovieItem {
  id: string | number;
  title: string;
  year?: number;
  rating?: number;
  posterUrl?: string;
  genres?: string[];
  url?: string;
}

export interface TraktData {
  traktUsername: string;
  traktProfileUrl: string;
  avatarUrl?: string;
  stats: TraktStats;
  nowWatching?: TraktHistoryItem | null;
  featured?: {
    title: string;
    year: number;
    posterUrl: string;
    bannerUrl?: string;
    rating: number;
    genres: string[];
    overview: string;
    url: string;
  };
  recentHistory: TraktHistoryItem[];
  shows?: TraktShowItem[];
  movies?: TraktMovieItem[];
}

export interface HobbyData {
  myAnimeListUsername: string;
  animeProfileUrl: string;
  stats?: {
    daysWatched: number;
    meanScore: number;
    totalEntries: number;
    episodesWatched: number;
    watching: number;
    completed: number;
  };
  anime: AnimeItem[];
  linuxRice?: LinuxRiceData;
  music?: MusicData;
  cinema?: TraktData;
}

export interface SkillCategory {
  category: "Languages" | "Frameworks" | "Tools & Linux";
  icon: string;
  skills: {
    name: string;
    level: number;
    experience: string;
    description: string;
    tags: string[];
    featuredCommand?: string;
  }[];
}

export interface SystemSpecs {
  user: string;
  hostname: string;
  os: string;
  host: string;
  kernel: string;
  uptime: string;
  packages: string;
  shell: string;
  wm: string;
  terminal: string;
  cpu: string;
  memory: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Bratik Mukherjee",
    handle: "bimbok",
    role: "Full Stack & Software Developer — System Architect",
    badge: "Active | Building Scalable Web Platforms, Mobile Apps & Systems",
    headline:
      "Results-driven Full-Stack and Systems Architect. I build scalable web platforms, CLI tools, and native mobile apps.",
    bioBullets: [
      "B.Tech in IT at Techno Main Salt Lake (Avg. CGPA: 8.046/10.0).",
      "Co-Founder & Developer at AlgoScope, GSSoC 2026 Project Admin & AWS Hackathon Top 15% Finalist.",
      "Proficient in C/C++, React.js, Node.js, Go, Kotlin, Python, and PostgreSQL.",
    ],
    bio: "Passionate about system-level programming, database optimization, and high-performance developer tooling.",
    location: "West Bengal, India",
    sshCommand: "ssh connect@bimbok.dev",
    gpgFingerprint: "2B4F 89A1 990C E1E4 F7A9 8B90 4F2E 119A C401 773B",
    calUrl: "https://cal.com/bimbok",
    discordUserId: "1282246489430818827",
    discordUsername: "bimbokmkj",
    socials: {
      github: "https://github.com/Bimbok",
      linkedin: "https://linkedin.com/in/bimbok",
      twitter: "https://x.com/bimbokmkj",
      bluesky: "https://bsky.app/profile/bimbok.bsky.social",
      instagram: "https://www.instagram.com/bimbokmkj/",
      youtube: "https://youtube.com/@bimbokmkj",
      reddit: "https://www.reddit.com/user/bim_bok/",
      email: "bimbokmkj@gmail.com",
      phone: "+91 9883593295",
    },
    stats: [
      { label: "CGPA", value: "8.05 / 10" },
      { label: "Git Commits", value: "2,090+" },
      { label: "Global PRs Reviewed", value: "50+" },
      { label: "Forks Managed", value: "144+" },
    ],
  },

  experiences: [
    {
      id: "algoscope-exp",
      title: "AlgoScope",
      role: "Co-Founder & Full-Stack Developer",
      company: "AlgoScope HQ / Open Source",
      dates: "Oct 2025 – Present",
      location: "West Bengal, India",
      type: "Co-Founder",
      logoUrl: "https://avatars.githubusercontent.com/u/226963205?v=4",
      description: [
        "Programmed an interactive educational platform supporting 12+ searching and sorting algorithms, including Merge Sort, Quick Sort, BFS, and DFS.",
        "Engineered interactive graph visualizations using D3.js to display complex algorithmic execution pathways, improving user engagement time by 30%.",
        "Modeled relational database schema in PostgreSQL for efficient data queries and storage.",
      ],
      tech: ["React.js", "D3.js", "PostgreSQL", "JavaScript", "Tailwind CSS"],
    },
    {
      id: "gssoc-exp",
      title: "GirlScript Summer of Code 2026",
      role: "Project Admin & Lead Maintainer",
      company: "GirlScript / AlgoScope",
      dates: "2026 – Present",
      location: "Remote",
      type: "GSSoC 2026",
      logoUrl: "https://avatars.githubusercontent.com/u/39153675?v=4",
      description: [
        "Managed 98+ global contributors, 50+ streamlining Pull Request (PR) reviews, with 46+ stars issue triaging.",
        "Configured GitHub Actions CI/CD pipelines to scale the open-source repository to 144+ forks.",
      ],
      tech: ["Git", "GitHub Actions", "Open Source", "CI/CD"],
    },
    {
      id: "aws-hackathon-exp",
      title: "AI for Bharat Hackathon By AWS",
      role: "Team Lead (Team Zero Se Restart)",
      company: "creAItr / AWS",
      dates: "Oct 2025 – Present",
      location: "India",
      type: "AWS Top 15%",
      logoUrl: "https://avatars.githubusercontent.com/u/2232217?v=4",
      description: [
        "Spearheaded the creation of CreAItr, an AI-driven platform facilitating content generation and workflow automation for 100+ simulated users.",
        "Deployed full-stack application and advanced to Round 2, placing in top 15% among 500+ competing teams.",
      ],
      tech: ["Python", "Flask", "LLM", "ChromaDB", "AI"],
    },
    {
      id: "systems-dev-exp",
      title: "Systems Architect & Native App Developer",
      role: "Core Systems Developer",
      company: "Fyzenor, bDoci & Bimagic",
      dates: "2024 – 2026",
      location: "West Bengal, India",
      type: "Systems",
      logoUrl: "/linux.svg",
      description: [
        "Developed high-performance terminal file manager (Fyzenor) leveraging C++ and system-level APIs to handle 10,000+ files seamlessly with 40% latency reduction.",
        "Architected offline Kotlin/MVVM knowledge base application (bDoci) with Room SQLite & Base64 P2P data sharing.",
        "Migrated Bash-based automation tool to Go (Bimagic), accelerating script execution speed by over 300% across multiple OS environments.",
      ],
      tech: ["C++", "Kotlin", "Go", "SQLite", "Android MVVM"],
    },
  ] as ExperienceItem[],

  certifications: [
    {
      id: "sih-2025",
      title: "Smart India Hackathon '25 — Certificate of Participation",
      issuer:
        "Ministry of Education (MoE's Innovation Cell, Govt of India) & AICTE",
      date: "September 13, 2025",
      imagePath: "/certificates/sih_2025_certificate.png",
      details: [
        "Participated in Internal Hackathon'25 organized by Techno Main Salt Lake under MoE Innovation Cell & AICTE guidelines.",
        "Built and presented innovative technical project prototype evaluated by academic and industry judges.",
      ],
      tags: [
        "Hackathon",
        "MoE Innovation Cell",
        "AICTE",
        "System Architecture",
      ],
    },
    {
      id: "gfg-aiml-2025",
      title: "GeeksforGeeks AI & Machine Learning Technical Workshop",
      issuer: "GeeksforGeeks (Founder & CEO Sandeep Jain)",
      date: "February 2025",
      credentialUrl:
        "https://media.geeksforgeeks.org/certificates/1745586883/67a7c4ad1ebf9109681d59747c9f4632.pdf",
      imagePath: "/certificates/gfg_aiml_certificate.png",
      details: [
        "Completed intensive technical workshop on Artificial Intelligence and Machine Learning architecture conducted by GeeksforGeeks.",
        "Covered foundational ML algorithms, neural architectures, data preprocessing, and model deployment strategies.",
      ],
      tags: [
        "AI",
        "Machine Learning",
        "GeeksforGeeks",
        "Algorithms",
        "Neural Networks",
      ],
    },
    {
      id: "gfg-c-workshop-2025",
      title: "C Language & Algorithmic Mastery Workshop",
      issuer:
        "GeeksforGeeks Student Chapter & Geekonix (Techno Main Salt Lake / IIC)",
      date: "February 1, 2025",
      imagePath: "/certificates/gfg_c_workshop_certificate.png",
      details: [
        "Participated in advanced C language and computational excellence workshop organized by GFG Student Chapter & Geekonix.",
        "Focused on low-level memory management, pointer arithmetic, data structures, and algorithmic optimization.",
      ],
      tags: [
        "C",
        "Low-Level Programming",
        "Algorithms",
        "Data Structures",
        "GFG",
      ],
    },
    {
      id: "aws-ai-bharat-2026",
      title: "AI for Bharat Hackathon — Certificate of Participation",
      issuer: "Amazon Web Services (AWS), Hack2skill & YourStory",
      date: "March 2026",
      credentialId: "2026H2S04AIFB-P00632",
      imagePath: "/certificates/aws_ai_for_bharat_certificate.png",
      details: [
        "Built and submitted a qualified working prototype leveraging Amazon Web Services (AWS) cloud and Generative AI technologies.",
        "Demonstrated technical execution solving real-world challenges with generative AI models and scalable cloud infrastructure.",
      ],
      tags: [
        "AWS",
        "Generative AI",
        "Hackathon",
        "Hack2skill",
        "YourStory",
        "Cloud Architecture",
      ],
    },
    {
      id: "geekathon-26",
      title: "Geekathon 26 — Certificate of Participation",
      issuer: "Geekonix, Techno Main Salt Lake",
      date: "February 2026",
      imagePath: "/certificates/geekathon_26_certificate.png",
      details: [
        "Participated in Geekathon 26, the premier annual technical hackathon organized by Geekonix at Techno Main Salt Lake.",
        "Built innovative technical solutions and collaborated in high-intensity software engineering sprints.",
      ],
      tags: [
        "Hackathon",
        "Geekonix",
        "Techno Main Salt Lake",
        "Software Engineering",
      ],
    },
    {
      id: "cisco-cybersecurity-2026",
      title: "Introduction to Cybersecurity — Student Level Credential",
      issuer: "Cisco Networking Academy (Director Lynn Bloomer)",
      date: "June 25, 2026",
      imagePath: "/certificates/cisco_cybersecurity_certificate.jpg",
      details: [
        "Achieved student-level credential for completing the Cisco Networking Academy Introduction to Cybersecurity curriculum.",
        "Mastered core principles of threat modeling, common cyber attacks, vulnerability assessment, defense architecture, and operational security.",
      ],
      tags: [
        "Cisco",
        "Cybersecurity",
        "Network Security",
        "Threat Analysis",
        "Defense",
      ],
    },
    {
      id: "udemy-datascience-2025",
      title: "Data Science Mastery 2025: Excel, Python & Tableau",
      issuer: "Udemy / Meritshot Academy",
      date: "April 1, 2025",
      credentialId: "UC-ab4602b8-67b1-4f5b-abad-9a2d261f17ae",
      credentialUrl: "https://ude.my/UC-ab4602b8-67b1-4f5b-abad-9a2d261f17ae",
      imagePath: "/certificates/udemy_datascience_certificate.png",
      details: [
        "Completed 21.5 hours of comprehensive coursework covering Python data analysis, Tableau visualization, and advanced statistics.",
        "Mastered hands-on data cleaning, regression models, exploratory data analysis (EDA), and interactive dashboards.",
      ],
      tags: ["Python", "Data Science", "Tableau", "Excel", "Statistics"],
    },
  ] as CertificationItem[],

  systemSpecs: {
    user: "bratik",
    hostname: "hyprland-workstation",
    os: "Arch Linux x86_64",
    host: "ThinkPad X1 Carbon Gen 11",
    kernel: "Linux 6.12.8-arch1-1",
    uptime: "14 days, 6 hours, 42 mins",
    packages: "1420 (pacman), 18 (flatpak)",
    shell: "zsh 5.9 (x86_64-pc-linux-gnu)",
    wm: "Hyprland (Wayland)",
    terminal: "kitty / tmux 3.4",
    cpu: "13th Gen Intel i7-1370P (20) @ 5.200GHz",
    memory: "24.8GiB / 31.7GiB",
  } as SystemSpecs,

  skills: [
    {
      category: "Languages",
      icon: "Code2",
      skills: [
        {
          name: "TypeScript",
          level: 98,
          experience: "3 Yrs",
          description:
            "Strict typing, AST transformations, complex generics, and full-stack API contracts.",
          tags: ["Node.js", "React", "Next.js", "Compiler API"],
        },
        {
          name: "C++",
          level: 90,
          experience: "2.5 Yrs",
          description:
            "Modern C/C++, RAII, TUI ncurses interfaces, and file system primitives handling 10,000+ files.",
          tags: ["C++17", "CMake", "GDB", "Ncurses"],
        },
        {
          name: "C",
          level: 92,
          experience: "2.5 Yrs",
          description:
            "Systems programming, POSIX process management, custom shells (MyShell), IPC pipelines & AST parsers.",
          tags: ["POSIX", "fork/exec", "Signals", "Memory"],
        },
        {
          name: "Go",
          level: 92,
          experience: "2 Yrs",
          description:
            "Concurrent microservices, CLI tools (Bimagic), multi-threading, and sub-second execution speeds.",
          tags: ["Goroutines", "Channels", "CLI", "Cross-Platform"],
        },
        {
          name: "Kotlin",
          level: 88,
          experience: "2 Yrs",
          description:
            "Native Android development, MVVM architecture, Room Database (SQLite), ViewBinding, and offline sync.",
          tags: ["Android Studio", "MVVM", "Room SQLite", "Material"],
        },
        {
          name: "Java",
          level: 86,
          experience: "2.5 Yrs",
          description:
            "Custom interpreted language design (Sizuka), lexer tokenizers, AST evaluators, and interactive REPLs.",
          tags: ["Compiler Design", "AST", "REPL", "OOP"],
        },
        {
          name: "Python",
          level: 90,
          experience: "3 Yrs",
          description:
            "Data pipelines, AsyncIO, Flask backend, LLM integration, and ChromaDB vector search.",
          tags: ["Flask", "LLM", "ChromaDB", "PyTorch"],
        },
        {
          name: "Bash & POSIX Shell",
          level: 93,
          experience: "2.5 Yrs",
          description:
            "CLI orchestration scripts, multi-stage pipeline runners (run_all.sh, Bimagic), and POSIX subshell scripting.",
          tags: ["Bash", "Zsh", "Shell Scripting", "Automation"],
        },
      ],
    },
    {
      category: "Frameworks",
      icon: "Layers",
      skills: [
        {
          name: "Next.js & React 19",
          level: 96,
          experience: "3 Yrs",
          description:
            "App Router, Server Actions, RSC, Streaming SSR, and optimized client hydration.",
          tags: ["App Router", "RSC", "Turbopack", "Hydration"],
        },
        {
          name: "Node.js & Express",
          level: 95,
          experience: "3 Yrs",
          description:
            "Event loop tuning, worker threads, stream pipelines, and custom HTTP middleware.",
          tags: ["Event Loop", "Streams", "V8", "REST"],
        },
        {
          name: "MongoDB & PostgreSQL",
          level: 92,
          experience: "2.5 Yrs",
          description:
            "Atlas clusters, dynamic document modeling (bDoci), relational schema indexing & aggregation pipelines.",
          tags: ["MongoDB", "PostgreSQL", "Mongoose", "Indexing"],
        },
        {
          name: "Tailwind CSS & D3.js",
          level: 98,
          experience: "2 Yrs",
          description:
            "Interactive algorithm execution visualizations (AlgoScope) and custom design systems.",
          tags: ["D3.js", "PostCSS", "Design Tokens", "Responsive"],
        },
        {
          name: "Framer Motion & Three.js",
          level: 90,
          experience: "1.5 Yrs",
          description:
            "Interactive 3D WebGL scenes (Ping), fluid spring physics transitions (Softy), and micro-interactions.",
          tags: ["Three.js", "Framer Motion", "WebGL", "Anime.js"],
        },
        {
          name: "LLM & Applied AI (LLaMA 3.1)",
          level: 91,
          experience: "2 Yrs",
          description:
            "Meta LLaMA 3.1 405B integration (NyayaAI), ChromaDB semantic vector search (creAItr), NVIDIA AI APIs & prompt engineering.",
          tags: ["LLaMA 3.1", "ChromaDB", "NVIDIA AI", "Vector Search"],
        },
        {
          name: "LangChain & AI Agents",
          level: 92,
          experience: "2 Yrs",
          description:
            "RAG architectures, recursive document splitting, LangChain memory chains, ChromaDB vector indexing, and autonomous agent workflows.",
          tags: ["LangChain", "RAG", "AI Agents", "Vector Stores"],
        },
        {
          name: "WebSockets & Real-Time Telemetry",
          level: 89,
          experience: "2 Yrs",
          description:
            "Full-duplex Socket.IO event channels (Ping), Recharts health telemetry charts (HealthSync), and real-time streams.",
          tags: ["Socket.IO", "Recharts", "WebSockets", "Telemetry"],
        },
      ],
    },
    {
      category: "Tools & Linux",
      icon: "Terminal",
      skills: [
        {
          name: "Neovim & Lua",
          level: 96,
          experience: "3 Yrs",
          description:
            "Custom keymaps, Lazy.nvim setup, LSP client configuration, and Tree-sitter parsers.",
          tags: ["Lua", "LSP", "Treesitter", "Telescope"],
        },
        {
          name: "Obsidian & PKM",
          level: 95,
          experience: "2 Yrs",
          description:
            "Personal Knowledge Management, Zettelkasten note-taking, markdown linking & graph view.",
          tags: ["Obsidian", "Markdown", "Zettelkasten", "PKM"],
        },
        {
          name: "Arch Linux & Hyprland",
          level: 94,
          experience: "3 Yrs",
          description:
            "Custom Wayland environment, dotfiles management, pipewire audio, and pacman hook automation.",
          tags: ["Wayland", "Systemd", "Kernel", "Dotfiles"],
        },
        {
          name: "Git & GitHub Automation",
          level: 95,
          experience: "3 Yrs",
          description:
            "Advanced Git workflows, multi-threaded CLI automation (Bimagic), interactive rebasing & OSS admin.",
          tags: ["Git", "GitHub Actions", "CI/CD", "OSS Admin"],
        },
        {
          name: "CMake & Linux Toolchains",
          level: 90,
          experience: "2 Yrs",
          description:
            "C/C++ compilation pipelines (Fyzenor, MyShell), GDB debugging, Makefiles, and POSIX system calls.",
          tags: ["CMake", "GDB", "Clang", "Toolchains"],
        },
        {
          name: "Docker & Kubernetes",
          level: 88,
          experience: "1.5 Yrs",
          description:
            "Multi-stage Alpine builds, docker-compose setups, K8s manifests, and Helm charts.",
          tags: ["Containers", "Helm", "K3s", "OCI"],
        },
        {
          name: "Microservices & Security Architecture",
          level: 92,
          experience: "2 Yrs",
          description:
            "Multi-service orchestration, SHA-256 cryptographic evidence vaults, 5-tier RBAC access control & HttpOnly JWT security.",
          tags: ["Microservices", "SHA-256", "RBAC", "JWT Security"],
        },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "tide-island-extended",
      title: "Tide Island Extended",
      repoPath: "Bimbok/Tide-island-extended",
      tagline:
        "60 FPS Wayland Dynamic Island, notch & desktop control suite for Hyprland and niri",
      description:
        "An independently developed Wayland desktop shell built with Quickshell, QML, and C++/Qt 6 (~0.1–0.5% idle CPU, ~50–65 MB RAM). Morphs fluidly between a floating Dynamic Island pill and flush MacBook-style top notch into a full control suite with Spotlight search, 10-band DSP equalizer, multi-device audio routing, GPU screen recording, telemetry dashboard, and native lockscreen.",
      imagePath: "/projects/tide-island.jpg",
      logoUrl: "/projects/tide-island-logo.png",
      architecture: [
        "Dual-style morphing Dynamic Island / flush top notch powered by Quickshell, QML & C++/Qt 6 with ~0.1–0.5% idle CPU, zero timer polling, and lazy layer loading (0 MB when closed)",
        "Native C++ 10-band DSP equalizer daemon (tide-equalizer) using peaking biquad filters & PipeWire combined-sink Multi-Audio routing (0 MB RAM when disabled)",
        "Unified Spotlight search (apps, clipboard history, safe math/unit parser without eval()), GPU screen recorder with pidfd & instant replay, and battery conservation controls",
        "Native Wayland lockscreen (tide-island-lock) with PAM auth, live audio visualizer & zoom-blur morphing, plus live hot-reloading Matugen/Pywal palette theming and NixOS/Arch packaging",
      ],
      tech: [
        "C++",
        "Qt 6",
        "QML",
        "Quickshell",
        "Wayland",
        "Hyprland",
        "niri",
        "PipeWire",
        "CMake",
        "Nix",
      ],
      techIcons: ["cpp", "qt", "linux", "arch", "cmake", "nix"],
      status: "Active",
      githubUrl: "https://github.com/Bimbok/Tide-island-extended",
      videoUrl: "https://youtu.be/6C1CMt7nFLE?si=IimDRzHi0nY0C_CU",
      docsUrl: "https://github.com/Bimbok/Tide-island-extended/wiki",
      featured: true,
    },
    {
      id: "fyzenor",
      title: "Fyzenor",
      repoPath: "Bimbok/fyzenor",
      tagline:
        "C++ Based Filemanager for Linux handling 10,000+ files seamlessly",
      description:
        "Developed a high-performance terminal file manager leveraging C++ and system-level APIs to handle 10,000+ files seamlessly with 40% reduced rendering latency.",
      imagePath: "/projects/fyzenor.png",
      logoUrl: "/fyzenor.png",
      architecture: [
        "Modern C++17 filesystem library integration",
        "Asynchronous multi-pane ncurses TUI event loop",
        "Sub-millisecond file tree traversal & preview rendering",
        "Customizable color themes and vim motion keybindings",
      ],
      tech: ["C++", "C++17", "TUI", "Ncurses", "CMake"],
      techIcons: ["cpp", "linux"],
      status: "Live",
      githubUrl: "https://github.com/Bimbok/fyzenor",
      liveUrl: "https://fyzenor.vercel.app",
      videoUrl: "https://youtu.be/6-n4uNivjO4?si=R14uSldiwhA3W-wK",
      youtubeId: "6-n4uNivjO4",
      featured: true,
    },
    {
      id: "algoscope",
      title: "AlgoScope",
      repoPath: "algoscope-hq/AlgoScope",
      tagline:
        "Algorithms, made visible — 12+ searching & sorting algorithm visualizer",
      description:
        "Co-founded interactive educational platform supporting 12+ algorithms, D3.js execution graph pathways (+30% engagement), and PostgreSQL schema.",
      imagePath: "/projects/algoscope.png",
      logoUrl: "https://avatars.githubusercontent.com/u/226963205?v=4",
      architecture: [
        "React state-driven canvas & D3.js execution graph rendering pipeline",
        "Custom algorithm step generator with pause/resume execution",
        "98+ global contributors, 50+ PR reviews, 144+ GitHub forks",
        "PostgreSQL relational database schema modeling",
      ],
      tech: ["JavaScript", "React", "D3.js", "PostgreSQL", "Tailwind CSS"],
      techIcons: ["js", "react", "tailwind"],
      status: "Live",
      githubUrl: "https://github.com/algoscope-hq/AlgoScope",
      liveUrl: "https://algo-scope-virid.vercel.app",
      videoUrl: "https://youtu.be/EET3d5TOtO4?si=x9tze0Uiz00CRZyU",
      youtubeId: "EET3d5TOtO4",
      featured: true,
    },
    {
      id: "vigilo",
      title: "Vigilo",
      repoPath: "vigilo-hq/vigilo-edge-api",
      badge: "Final Year Project",
      tagline:
        "Predictive AI pedestrian crowd intelligence & geofenced flow management ecosystem",
      description:
        "A real-time, privacy-first spatial intelligence platform (Final Year Project) spanning 6 repositories under the vigilo-hq org. Combines edge-accelerated computer vision, 2D ground thermal density heatmaps, 500m proximity-restricted video streaming over reverse WebSocket tunnels, and cross-platform web, admin, and native Android clients.",
      imagePath: "/projects/vigilo.png",
      logoUrl: "/projects/vigilo-logo.png",
      architecture: [
        "On-premise FastAPI edge server running concurrent multi-camera ingestion, YOLO26m detection, and a 21-feature Conflux Random Forest surge risk model",
        "2D perspective-scaled ground thermal density heatmap & BFS spatial clustering separating high-density hulls (6+ people) and gatherings (3–5 people)",
        "Cloud Geo Server with reverse outbound WS tunnel (/ws/edge), Redis/in-memory GEO index, 500m geofence + 15m hysteresis, 60s HMAC stream tokens, and 30s idle reaper",
        "Three dedicated clients: Next.js 16 + WebGL (OGL) passenger dashboard, React + Vite multi-cam control room console, and native Android Jetpack Compose + Skia stream app",
      ],
      ecosystemRepos: [
        {
          name: "vigilo-edge-api",
          role: "YOLO26m + FastAPI multi-cam edge server",
          url: "https://github.com/vigilo-hq/vigilo-edge-api",
        },
        {
          name: "vigilo-geo-server",
          role: "500m geofence router, Redis & WS relay",
          url: "https://github.com/vigilo-hq/vigilo-geo-server",
        },
        {
          name: "vigilo-ai-models",
          role: "YOLO & Conflux RF crowd risk models",
          url: "https://github.com/vigilo-hq/vigilo-ai-models",
        },
        {
          name: "vigilo-user-interface",
          role: "Next.js 16 + WebGL passenger dashboard",
          url: "https://github.com/vigilo-hq/vigilo-user-interface",
        },
        {
          name: "vigilo-user-app",
          role: "Android Jetpack Compose & Skia client",
          url: "https://github.com/vigilo-hq/vigilo-user-app",
        },
        {
          name: "vigilo-admin-interface",
          role: "React + Vite control room & GPS calibration",
          url: "https://github.com/vigilo-hq/vigilo-admin-interface",
        },
      ],
      tech: [
        "Python",
        "FastAPI",
        "YOLO26m",
        "PyTorch",
        "Scikit-Learn",
        "Next.js",
        "React",
        "Kotlin",
        "Jetpack Compose",
        "Redis",
        "WebSockets",
        "Docker",
      ],
      techIcons: ["py", "fastapi", "pytorch", "nextjs", "kotlin", "redis"],
      status: "Active",
      githubUrl: "https://github.com/vigilo-hq",
      cloneUrl: "https://github.com/vigilo-hq/vigilo-edge-api.git",
      featured: true,
    },
    {
      id: "koala",
      title: "Koala",
      repoPath: "Bimbok/Koala",
      tagline:
        "Ultra-lightweight Material 3 PDF viewer & 10-tool document utility for Android (< 1.88 MiB)",
      description:
        "An ultra-fast, minimal PDF viewer and document utility built entirely with Kotlin, Jetpack Compose, and Material 3. Uses the native Android rendering engine with zero external native binaries, dynamic Material You theming, and 10 built-in PDF tools while keeping the optimized release APK under 1.88 MiB.",
      imagePath: "/projects/koala.png",
      logoUrl: "/projects/koala-logo.png",
      architecture: [
        "Zero external native binaries (0 KB) — powered directly by native Android PDF rendering with full R8 minification & resource shrinking (release APK under 1.88 MiB)",
        "Material You dynamic theming & adaptive monochrome icon derived from system wallpaper (Android 12+), targeting API 36 (min API 26)",
        "Direct text selection & link awareness (Android 15+), distraction-free immersive mode, dual vertical/horizontal paging, and 5x pinch-to-zoom",
        "10 built-in utilities: Merge, Split, Image↔PDF (with EXIF orientation), Add Images, Compress, Reorder & Rotate, Remove Pages, Unlock, and RC4 Password Protection",
      ],
      tech: [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "Android",
        "Gradle",
        "R8",
        "PDF",
      ],
      techIcons: ["kotlin", "androidstudio", "gradle"],
      status: "Active",
      githubUrl: "https://github.com/Bimbok/Koala",
      featured: true,
    },
    {
      id: "myob",
      title: "MYOB",
      repoPath: "Bimbok/myob",
      tagline:
        "Next-gen supermarket operating system & high-throughput retail POS with FIFO expiry markdowns",
      description:
        "An enterprise-grade retail management platform (Mind Your Own Business) built with Next.js 16, React 19, TypeScript, Clerk auth, and MongoDB Atlas. Combines sub-10ms barcode checkout, automated FIFO expiry markdowns, multi-tender split payments, customer loyalty CRM, shift reconciliation Z-reports, and offline-first IndexedDB persistence scaling to 50,000+ items.",
      imagePath: "/projects/myob.jpg",
      logoUrl: "/projects/myob-logo.png",
      architecture: [
        "High-throughput Express POS engine with sub-10ms barcode lookup, fractional unit weighing, multi-tender split payments (Cash, UPI, Card) & vector PDF receipt generation",
        "Automated FIFO batch expiry markdown calculator (15% → 30% → 50% → 75%), printable markdown barcode tags, and spoilage/wastage ledger",
        "60 FPS lazy virtualizer + in-memory search paired with unlimited IndexedDB offline caching and chunked streaming MongoDB Atlas synchronization (50,000+ items)",
        "Multi-tenant isolation powered by Clerk authentication, customer CRM & lifetime spend loyalty tracking, automated PO replenishment, and end-of-day Z-reports",
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "MongoDB",
        "Clerk",
        "IndexedDB",
        "Recharts",
      ],
      techIcons: ["nextjs", "react", "ts", "tailwind", "mongodb"],
      status: "Live",
      githubUrl: "https://github.com/Bimbok/myob",
      liveUrl: "https://myob-hq.vercel.app/",
      featured: false,
    },
    {
      id: "sizuka",
      title: "Sizuka",
      repoPath: "Bimbok/sizuka",
      tagline:
        "A custom programming language built in Java with unique syntax & REPL",
      description:
        "A custom interpreted programming language built in Java featuring custom lexer, AST evaluator, dynamic typing, and interactive terminal REPL.",
      architecture: [
        "Hand-written Lexer tokenizer and Abstract Syntax Tree (AST) generator",
        "Scoped symbol table environment for variable binding & closure resolution",
        "Interactive REPL with syntax error diagnostics",
      ],
      tech: ["Java", "Compiler", "Interpreter", "AST", "REPL"],
      techIcons: ["java"],
      status: "Active",
      githubUrl: "https://github.com/Bimbok/sizuka",
      featured: true,
    },
    {
      id: "avis",
      title: "AVIS",
      repoPath: "kodo-kaze/avis",
      tagline:
        "AI-driven stakeholder insight and telemetry intelligence platform",
      description:
        "High-performance intelligence workspace for analyzing customer, investor, and team feedback with real-time sentiment scoring, thematic cluster modeling, and glassmorphic telemetry dashboards.",
      imagePath: "/projects/avis.png",
      logoUrl:
        "https://raw.githubusercontent.com/kodo-kaze/avis/main/public/logo.png",
      architecture: [
        "Synapse-AI intelligence engine for automated sentiment analysis and thematic categorization",
        "Next.js and TypeScript modular full-stack architecture with server actions",
        "Obsidian glassmorphic interface with reactive telemetry chart visualizations",
        "Automated stakeholder reporting pipeline with real-time export capabilities",
      ],
      tech: [
        "TypeScript",
        "Next.js",
        "React",
        "AI",
        "Tailwind CSS",
        "Analytics",
      ],
      techIcons: ["ts", "nextjs", "react", "tailwind"],
      status: "Live",
      githubUrl: "https://github.com/kodo-kaze/avis",
      liveUrl: "https://avis-hq.vercel.app",
      videoUrl: "https://youtu.be/nVr0S31eCDc?si=jxIww0bvymE-Y5Ne",
      youtubeId: "nVr0S31eCDc",
      featured: true,
    },
    {
      id: "bimagic",
      title: "Bimagic",
      repoPath: "bimagic/bimagic-go",
      tagline:
        "Go-powered Git automation CLI wizard, Shell engine & interactive docs suite",
      description:
        "High-performance Git workflow automation CLI tool. Rebuilt in Go for sub-second execution with cross-platform binary distributions, complemented by the original POSIX Shell implementation and dedicated Docusaurus technical documentation portal.",
      imagePath: "/projects/bimagic.png",
      logoUrl: "https://avatars.githubusercontent.com/u/283110310?v=4",
      architecture: [
        "Multi-threaded Go architecture with sub-millisecond Git operation dispatch",
        "Interactive keyboard-driven CLI menu system with ANSI color formatting",
        "Dual engine: Go binary for cross-platform performance & fallback POSIX Shell script",
        "Comprehensive Docusaurus v3 documentation hub deployed on Vercel",
      ],
      tech: ["Go", "Bash", "Shell", "Git", "Docusaurus", "CLI"],
      techIcons: ["go", "bash", "git"],
      status: "Live",
      githubUrl: "https://github.com/bimagic/bimagic-go",
      secondaryGithubUrl: "https://github.com/bimagic/bimagic",
      secondaryRepoLabel: "Shell Version",
      docsUrl: "https://bimagic.vercel.app",
      liveUrl: "https://bimagic.vercel.app",
      featured: false,
    },
    {
      id: "bdoci",
      title: "bDoci (App & Hub)",
      repoPath: "Bimbok/bDoci-app",
      tagline:
        "Native Android documentation app in Kotlin + dynamic MongoDB web portal",
      description:
        "A complete developer documentation ecosystem featuring a native Android Kotlin application with offline SQLite caching, ViewBinding, and dynamic Markdown rendering, integrated with a MongoDB-powered documentation web portal.",
      imagePath: "/projects/bdoci.jpg",
      logoUrl:
        "https://raw.githubusercontent.com/Bimbok/bDoci-app/master/app/src/main/res/drawable/logo.png",
      architecture: [
        "Native Android client built with Kotlin, ViewBinding, and Material Components",
        "Offline-first document caching with local persistence and background sync",
        "Full-stack Express.js REST API & MongoDB Atlas database cluster",
        "Dynamic full-text search, code syntax highlighting, and dual-theme web UI",
      ],
      tech: [
        "Kotlin",
        "Android",
        "MongoDB",
        "Express.js",
        "Node.js",
        "REST API",
      ],
      techIcons: ["kotlin", "androidstudio", "nodejs", "mongodb"],
      status: "Live",
      githubUrl: "https://github.com/Bimbok/bDoci-app",
      secondaryGithubUrl: "https://github.com/Bimbok/documentationHub",
      secondaryRepoLabel: "Web Hub Repo",
      liveUrl: "https://bimbokdocs.vercel.app",
      videoUrl: "https://youtu.be/GQ0UcGhralM?si=kmAozcdHgGiSt1gP",
      youtubeId: "GQ0UcGhralM",
      featured: false,
    },
    {
      id: "myshell",
      title: "MyShell",
      repoPath: "Bimbok/myshell",
      tagline:
        "Feature-rich Unix CLI interpreter in C with Tab completion & arithmetic evaluator",
      description:
        "Custom Unix-like command-line interpreter written in C. Features complete process control (fork/execvp), multi-stage piping, I/O redirection, signal trapping, history navigation, Tab autocompletion, and an integrated recursive-descent math evaluator.",
      imagePath: "/projects/myshell.png",
      logoUrl: "https://skillicons.dev/icons?i=c&theme=dark",
      architecture: [
        "POSIX process lifecycle management via fork(), execvp(), and waitpid()",
        "Multi-stage command pipeline and non-blocking I/O redirection (<, >, >>)",
        "Custom Tab autocompletion engine scanning system PATH and directory binaries",
        "Built-in recursive descent arithmetic evaluator parsing mathematical expressions directly",
      ],
      tech: ["C", "Unix", "POSIX", "Linux", "Systems", "CLI"],
      techIcons: ["c", "linux"],
      status: "Active",
      githubUrl: "https://github.com/Bimbok/myshell",
      featured: false,
    },
    {
      id: "ping",
      title: "Ping",
      repoPath: "aasaan-hainn/Ping",
      tagline:
        "Real-time communication and networking platform for gamers & developers",
      description:
        "A high-concurrency real-time messaging and social network for gamers and developers, featuring instant WebSockets messaging, 3D interactive graphics with Three.js, and MongoDB persistence.",
      imagePath: "/projects/ping.png",
      logoUrl: "/ping-logo.png",
      architecture: [
        "Full-duplex WebSocket communication pipeline powered by Socket.IO",
        "React 18 & Vite SPA architecture with Tailwind CSS and Material UI",
        "Interactive Three.js 3D canvas backgrounds and Anime.js micro-animations",
        "Scalable Express.js backend with MongoDB cluster for chat threads and user profiles",
      ],
      tech: ["React", "Socket.IO", "Node.js", "Express", "MongoDB", "Three.js"],
      techIcons: ["react", "nodejs", "mongodb", "tailwind"],
      status: "Live",
      githubUrl: "https://github.com/aasaan-hainn/Ping",
      liveUrl: "https://ping-murex.vercel.app",
      featured: false,
    },
    {
      id: "creaitr",
      title: "creAItr.",
      repoPath: "aasaan-hainn/creAItr.",
      tagline:
        "AWS Hackathon Top 15% Finalist — AI platform for digital creators & educators",
      description:
        "AI-driven platform facilitating content generation and workflow automation for 100+ simulated users, placing in top 15% among 500+ teams in AWS Hackathon.",
      imagePath: "/projects/creaitr.png",
      logoUrl: "/creAItr.png",
      architecture: [
        "Flask & Python backend with LLM API orchestration",
        "ChromaDB vector database integration for semantic retrieval",
        "Next-gen creator suite with intelligent content analytics",
      ],
      tech: ["Python", "Flask", "LLM", "ChromaDB", "JavaScript", "AI"],
      techIcons: ["py", "js"],
      status: "Live",
      githubUrl: "https://github.com/aasaan-hainn/creAItr.",
      liveUrl: "https://creaitr.arghyadevs.me",
      featured: false,
    },
    {
      id: "softy",
      title: "Softy",
      repoPath: "Bimbok/Softy",
      tagline:
        "Glassmorphic knowledge exploration platform with Markdown, LaTeX & admin suite",
      description:
        "A modern, visually stunning web application for sharing and exploring topics, fun facts, and technical articles. Built with Next.js 15, featuring glassmorphism UI, full-screen video backdrops, Markdown & KaTeX LaTeX mathematical rendering, and a secure MongoDB Atlas admin dashboard.",
      imagePath: "/projects/softy.png",
      architecture: [
        "Next.js 15 App Router architecture with React 19 and Framer Motion micro-animations",
        "Mathematical equation rendering engine powered by KaTeX and Markdown AST parsing",
        "Secure password-protected admin dashboard with real-time topic publication workflows",
        "MongoDB Atlas database cluster modeling articles, collections, and metadata",
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "MongoDB",
        "KaTeX",
      ],
      techIcons: ["nextjs", "react", "ts", "tailwind", "mongodb"],
      status: "Live",
      githubUrl: "https://github.com/Bimbok/Softy",
      liveUrl: "https://softy-fawn.vercel.app",
      featured: false,
    },
    {
      id: "nyayaconnect",
      title: "NyayaConnect",
      repoPath: "kodo-kaze/nyayaconnect",
      tagline:
        "Redefining Judicial Trust — Intelligent Law & Justice Management Platform",
      description:
        "A comprehensive digital justice workflow ecosystem bridging fragmented court systems. Connects citizens, law enforcement, lawyers, and judges through a secure microservices architecture with LLaMA 3.1 AI legal intelligence and SHA-256 cryptographic evidence vaults.",
      imagePath: "/projects/nyayaconnect.png",
      logoUrl: "/projects/nyayaconnect-logo.png",
      architecture: [
        "Modular microservices architecture uniting Node.js Express core backend, Python Flask AI engine, evidence vault, and React 19 frontend",
        "NyayaAI legal intelligence layer powered by Meta LLaMA 3.1 405B via NVIDIA API for IPC/BNS insights, urgency scoring & case summarization",
        "Dedicated SHA-256 cryptographic evidence vault microservice ensuring data integrity and tamper-proof digital chain of custody",
        "5-Tier Role-Based Access Control (RBAC) tailored for Citizens, Police Investigators, Lawyers, Judges, and Court Administrators",
      ],
      tech: [
        "React 19",
        "Vite",
        "Node.js",
        "Express",
        "Python",
        "Flask",
        "LLaMA 3.1",
        "MongoDB",
        "Tailwind CSS",
        "Microservices",
      ],
      techIcons: [
        "react",
        "nodejs",
        "express",
        "py",
        "mongodb",
        "tailwind",
        "vite",
      ],
      status: "Live",
      githubUrl: "https://github.com/kodo-kaze/nyayaconnect",
      liveUrl: "https://nyayaconnect.vercel.app/",
      videoUrl: "https://youtu.be/l6-UArXPgnU?si=qThdGMZaZqNCDo1L",
      youtubeId: "l6-UArXPgnU",
      featured: false,
    },
    {
      id: "healthsync",
      title: "HealthSync",
      repoPath: "aasaan-hainn/HealthSync",
      tagline:
        "Your Health is Our Priority — Patient-Doctor Healthcare & Telemetry Platform",
      description:
        "A full-stack healthcare coordination ecosystem bridging patients and medical professionals. Features real-time appointment scheduling, daily vitals telemetry logging with interactive Recharts trends, digital prescription management, and secure dual-token JWT authentication.",
      imagePath: "/projects/healthsync.png",
      logoUrl: "/projects/healthsync-logo.png",
      architecture: [
        "Full-stack MERN & React 19 architecture with dedicated client and Express.js REST API workspaces",
        "Dual-role portals tailored for Patients (vitals logging, prescription tracking) and Doctors (telemetry monitoring, digital prescriptions)",
        "Interactive Recharts data visualization tracking blood pressure, heart rate, and health metrics over time",
        "Secure dual-token authentication pipeline with short-lived JWTs and HttpOnly SameSite refresh cookies",
      ],
      tech: [
        "React 19",
        "Vite",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
        "Recharts",
        "Socket.IO",
      ],
      techIcons: ["react", "nodejs", "express", "mongodb", "tailwind", "vite"],
      status: "Live",
      githubUrl: "https://github.com/aasaan-hainn/HealthSync",
      liveUrl: "https://healthsync-0n0d.onrender.com/",
      featured: false,
    },
  ] as Project[],

  resumeDriveFiles: [
    {
      id: "1PRPbcnMlDVuROMaDTuqLgVOV4BhmcFHr",
      name: "v5.3 - Fullstack Engineer (Personal)",
      tag: "v5 Fullstack",
      fileTitle: "Bratik_Mukherjee_v5_fullstack_personal.pdf",
    },
    {
      id: "1Ur9MzIff8CflELUV0Vy0ZTIO7FSawNLn",
      name: "v5.2 - Backend Engineer (Personal)",
      tag: "v5 Backend",
      fileTitle: "Bratik_Mukherjee_v5_Backend_Engineer_personal.pdf",
    },
    {
      id: "1NuNE2-qYO0rwXC5zgtahv0SP3L85D50n",
      name: "v5.1 - Frontend Engineer (Personal)",
      tag: "v5 Frontend",
      fileTitle: "Bratik_Mukherjee_v5_frontend_personal.pdf",
    },
    {
      id: "1erKJpKa-twmge63KqwkNIBwbN0qlSrim",
      name: "v5.0 - Data Engineer (Personal)",
      tag: "v5 Data Eng",
      fileTitle: "Bratik_Mukherjee_v5_Data_Engineer_personal.pdf",
    },
    {
      id: "1j3Yr6qxC0tgUjH_ic-MgjUki9AhbvN7-",
      name: "v5.0 - Gameberry Systems (Personal)",
      tag: "v5 Gameberry",
      fileTitle: "Bratik_Mukherjee_v5_Gameberry_personal.pdf",
    },
    {
      id: "1JLD6NOms2y1yPMhHHUrwDBr-LVv5C7Ik",
      name: "v5.0 - Visual Photo Resume (Personal)",
      tag: "v5 Visual",
      fileTitle: "Bratik_Mukherjee_v5_image_personal.pdf",
    },
    {
      id: "1mt_w8KPAfe0l-kb7r8Y7_9LM3hSJotkx",
      name: "v5.0 - College Edition (Photo)",
      tag: "v5 College",
      fileTitle: "Bratik_Mukherjee_v5_image_college.pdf",
    },
    {
      id: "1Gf_oaCumZybqLcL5DHJ-a_pp5Rqo18_V",
      name: "v4.0 - College Data Analytics",
      tag: "v4 Data Analytics",
      fileTitle: "Bratik_Mukherjee_v4_college_data_analytics.pdf",
    },
    {
      id: "1c72XvepCBUx9ePhSgM-NaFPiMm4Zttb-",
      name: "v4.0 - Personal Data Analytics",
      tag: "v4 Personal",
      fileTitle: "Bratik_Mukherjee_v4_persoal_data_analytics.pdf",
    },
    {
      id: "1DfTXgHDBPaRnmmI_rlb4_HvdEgOP3-jl",
      name: "v3.0 - Personal Systems",
      tag: "v3 Personal",
      fileTitle: "Bratik_Mukherjee_v3_personal.pdf",
    },
    {
      id: "1sh9cEbkFnVL0y7kSULVPK4zTKRDAiQJZ",
      name: "v3.0 - College Academic",
      tag: "v3 College",
      fileTitle: "Bratik_Mukherjee_v3_college.pdf",
    },
    {
      id: "1EwrnMX9RF1UCO5V8nXv549N5ko9vydpn",
      name: "v2.0 - Core Fullstack",
      tag: "v2 Legacy",
      fileTitle: "Bratik_Mukherjee_v2.pdf",
    },
    {
      id: "1OLjiuT5jBTkM8xo6AgmVYnIIGlbTfaf4",
      name: "v1.0 - Foundation Resume",
      tag: "v1 Initial",
      fileTitle: "Bratik_Mukherjee_v1_image.pdf",
    },
  ],

  resumeText: `===================================================================
BRATIK MUKHERJEE - FULL STACK & SOFTWARE DEVELOPER — SYSTEM ARCHITECT
Email: bimbokmkj@gmail.com | Phone: +91 9883593295 | West Bengal, India
GitHub: github.com/Bimbok | LinkedIn: linkedin.com/in/bimbok
===================================================================`,

  hobbies: {
    myAnimeListUsername: "Bimbok",
    animeProfileUrl: "https://myanimelist.net/profile/Bimbok",
    stats: {
      daysWatched: 8,
      meanScore: 8.57,
      totalEntries: 23,
      episodesWatched: 477,
      watching: 1,
      completed: 22,
    },
    anime: [
      {
        id: 55888,
        title: "Mushoku Tensei II: Isekai Ittara Honki Dasu Part 2",
        titleEnglish: "Mushoku Tensei: Jobless Reincarnation Season 2 Part 2",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1876/141251.jpg",
        episodesWatched: 1,
        totalEpisodes: 12,
        score: 8,
        status: "watching",
        isFavorite: true,
        genres: ["Adventure", "Drama", "Fantasy"],
        url: "https://myanimelist.net/anime/55888",
      },
      {
        id: 34572,
        title: "Black Clover",
        titleEnglish: "Black Clover",
        imageUrl: "https://cdn.myanimelist.net/images/anime/2/88336.jpg",
        episodesWatched: 170,
        totalEpisodes: 170,
        score: 10,
        status: "completed",
        isFavorite: true,
        genres: ["Action", "Fantasy"],
        url: "https://myanimelist.net/anime/34572",
      },
      {
        id: 28851,
        title: "Koe no Katachi",
        titleEnglish: "A Silent Voice",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1122/96435.jpg",
        episodesWatched: 1,
        totalEpisodes: 1,
        score: 10,
        status: "completed",
        isFavorite: true,
        genres: ["Award Winning", "Drama"],
        url: "https://myanimelist.net/anime/28851",
      },
      {
        id: 45576,
        title: "Mushoku Tensei: Isekai Ittara Honki Dasu Part 2",
        titleEnglish: "Mushoku Tensei: Jobless Reincarnation Part 2",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1028/117777.jpg",
        episodesWatched: 12,
        totalEpisodes: 12,
        score: 10,
        status: "completed",
        isFavorite: true,
        genres: ["Adventure", "Drama", "Fantasy", "Ecchi"],
        url: "https://myanimelist.net/anime/45576",
      },
      {
        id: 52588,
        title: "Kaijuu 8-gou",
        titleEnglish: "Kaiju No. 8",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1370/140362.jpg",
        episodesWatched: 12,
        totalEpisodes: 12,
        score: 9,
        status: "completed",
        isFavorite: true,
        genres: ["Action", "Fantasy", "Sci-Fi"],
        url: "https://myanimelist.net/anime/52588",
      },
      {
        id: 38000,
        title: "Kimetsu no Yaiba",
        titleEnglish: "Demon Slayer: Kimetsu no Yaiba",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
        episodesWatched: 26,
        totalEpisodes: 26,
        score: 9,
        status: "completed",
        isFavorite: true,
        genres: ["Action", "Award Winning", "Supernatural"],
        url: "https://myanimelist.net/anime/38000",
      },
      {
        id: 55701,
        title: "Kimetsu no Yaiba: Hashira Geiko-hen",
        titleEnglish: "Demon Slayer: Kimetsu no Yaiba Hashira Training Arc",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1565/142711.jpg",
        episodesWatched: 8,
        totalEpisodes: 8,
        score: 9,
        status: "completed",
        isFavorite: true,
        genres: ["Action", "Supernatural"],
        url: "https://myanimelist.net/anime/55701",
      },
      {
        id: 51019,
        title: "Kimetsu no Yaiba: Katanakaji no Sato-hen",
        titleEnglish: "Demon Slayer: Kimetsu no Yaiba Swordsmith Village Arc",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1765/135099.jpg",
        episodesWatched: 11,
        totalEpisodes: 11,
        score: 9,
        status: "completed",
        isFavorite: true,
        genres: ["Action", "Supernatural"],
        url: "https://myanimelist.net/anime/51019",
      },
      {
        id: 49926,
        title: "Kimetsu no Yaiba: Mugen Ressha-hen",
        titleEnglish: "Demon Slayer: Kimetsu no Yaiba Mugen Train Arc",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1065/118763.jpg",
        episodesWatched: 7,
        totalEpisodes: 7,
        score: 9,
        status: "completed",
        isFavorite: true,
        genres: ["Action", "Supernatural"],
        url: "https://myanimelist.net/anime/49926",
      },
      {
        id: 47778,
        title: "Kimetsu no Yaiba: Yuukaku-hen",
        titleEnglish:
          "Demon Slayer: Kimetsu no Yaiba Entertainment District Arc",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1908/120036.jpg",
        episodesWatched: 11,
        totalEpisodes: 11,
        score: 9,
        status: "completed",
        isFavorite: true,
        genres: ["Action", "Supernatural"],
        url: "https://myanimelist.net/anime/47778",
      },
      {
        id: 32281,
        title: "Kimi no Na wa.",
        titleEnglish: "Your Name.",
        imageUrl: "https://cdn.myanimelist.net/images/anime/5/87048.jpg",
        episodesWatched: 1,
        totalEpisodes: 1,
        score: 9,
        status: "completed",
        isFavorite: true,
        genres: ["Award Winning", "Drama"],
        url: "https://myanimelist.net/anime/32281",
      },
      {
        id: 22535,
        title: "Kiseijuu: Sei no Kakuritsu",
        titleEnglish: "Parasyte: The Maxim",
        imageUrl: "https://cdn.myanimelist.net/images/anime/3/73178.jpg",
        episodesWatched: 24,
        totalEpisodes: 24,
        score: 9,
        status: "completed",
        isFavorite: true,
        genres: ["Action", "Horror", "Sci-Fi", "Suspense"],
        url: "https://myanimelist.net/anime/22535",
      },
      {
        id: 39535,
        title: "Mushoku Tensei: Isekai Ittara Honki Dasu",
        titleEnglish: "Mushoku Tensei: Jobless Reincarnation",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1530/117776.jpg",
        episodesWatched: 11,
        totalEpisodes: 11,
        score: 9,
        status: "completed",
        isFavorite: true,
        genres: ["Adventure", "Drama", "Fantasy", "Ecchi"],
        url: "https://myanimelist.net/anime/39535",
      },
      {
        id: 52034,
        title: "[Oshi no Ko]",
        titleEnglish: "[Oshi No Ko]",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1812/134736.jpg",
        episodesWatched: 11,
        totalEpisodes: 11,
        score: 9,
        status: "completed",
        isFavorite: true,
        genres: ["Award Winning", "Drama"],
        url: "https://myanimelist.net/anime/52034",
      },
      {
        id: 48585,
        title: "Black Clover: Mahou Tei no Ken",
        titleEnglish: "Black Clover: Sword of the Wizard King",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1337/136363.jpg",
        episodesWatched: 1,
        totalEpisodes: 1,
        score: 8,
        status: "completed",
        isFavorite: false,
        genres: ["Action", "Comedy", "Fantasy"],
        url: "https://myanimelist.net/anime/48585",
      },
      {
        id: 44511,
        title: "Chainsaw Man",
        titleEnglish: "Chainsaw Man",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1806/126216.jpg",
        episodesWatched: 12,
        totalEpisodes: 12,
        score: 8,
        status: "completed",
        isFavorite: false,
        genres: ["Action", "Fantasy"],
        url: "https://myanimelist.net/anime/44511",
      },
      {
        id: 1535,
        title: "Death Note",
        titleEnglish: "Death Note",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1079/138100.jpg",
        episodesWatched: 37,
        totalEpisodes: 37,
        score: 8,
        status: "completed",
        isFavorite: false,
        genres: ["Supernatural", "Suspense"],
        url: "https://myanimelist.net/anime/1535",
      },
      {
        id: 37520,
        title: "Dororo",
        titleEnglish: "Dororo",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1879/100467.jpg",
        episodesWatched: 24,
        totalEpisodes: 24,
        score: 8,
        status: "completed",
        isFavorite: false,
        genres: ["Action", "Adventure", "Fantasy"],
        url: "https://myanimelist.net/anime/37520",
      },
      {
        id: 51179,
        title: "Mushoku Tensei II: Isekai Ittara Honki Dasu",
        titleEnglish: "Mushoku Tensei: Jobless Reincarnation Season 2",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1898/138005.jpg",
        episodesWatched: 12,
        totalEpisodes: 12,
        score: 8,
        status: "completed",
        isFavorite: false,
        genres: ["Adventure", "Drama", "Fantasy"],
        url: "https://myanimelist.net/anime/51179",
      },
      {
        id: 52299,
        title: "Ore dake Level Up na Ken",
        titleEnglish: "Solo Leveling",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1801/142390.jpg",
        episodesWatched: 12,
        totalEpisodes: 12,
        score: 8,
        status: "completed",
        isFavorite: false,
        genres: ["Action", "Adventure", "Fantasy"],
        url: "https://myanimelist.net/anime/52299",
      },
      {
        id: 47194,
        title: "Summertime Render",
        titleEnglish: "Summer Time Rendering",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1120/120796.jpg",
        episodesWatched: 25,
        totalEpisodes: 25,
        score: 8,
        status: "completed",
        isFavorite: false,
        genres: ["Mystery", "Supernatural", "Suspense"],
        url: "https://myanimelist.net/anime/47194",
      },
      {
        id: 42249,
        title: "Tokyo Revengers",
        titleEnglish: "Tokyo Revengers",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1839/122012.jpg",
        episodesWatched: 24,
        totalEpisodes: 24,
        score: 7,
        status: "completed",
        isFavorite: false,
        genres: ["Action", "Drama"],
        url: "https://myanimelist.net/anime/42249",
      },
      {
        id: 40748,
        title: "Jujutsu Kaisen",
        titleEnglish: "Jujutsu Kaisen",
        imageUrl: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
        episodesWatched: 24,
        totalEpisodes: 24,
        score: 6,
        status: "completed",
        isFavorite: false,
        genres: ["Action", "Award Winning", "Supernatural"],
        url: "https://myanimelist.net/anime/40748",
      },
    ],
    linuxRice: {
      wm: "Hyprland (Wayland)",
      distro: "Arch Linux",
      shell: "Fish / Zsh",
      terminal: "Kitty / Ghostty",
      editor: "Neovim (Lua, Lazy.nvim)",
      bar: "Tide-island (Quickshell Dynamic Island) & Waybar",
      launcher: "Rofi Wayland (Theme & App Launcher)",
      fileManager: "Fyzenor (C++) / Thunar",
      compositor: "Hyprland 0.56.2 (Wayland)",
      description:
        "A customized Arch Linux Wayland desktop environment featuring Quickshell Tide-island dynamic island, custom Waybar pills, SwayNC control center with media player, Rofi wallpaper theme selector, and Kitty terminal with fish shell.",
      githubUser: "Bimbok",
      videoUrl: "https://youtu.be/6C1CMt7nFLE?si=Swthz417QdhwBvl4",
      playlistUrl: "https://youtube.com/playlist?list=PLdLisF9QzZiI&si=zx7VxfsdG9rHEsQD",
      localVideoUrl: "/rice/rice-showcase.mp4",
      youtubeId: "6C1CMt7nFLE",
      screenshots: [
        {
          id: "tide-island-expanded",
          title: "Tide-Island Dynamic Island (Expanded Quickshell Bar)",
          category: "Dynamic Island & Status Bar",
          description:
            "Expanded Tide-Island dynamic island built with Quickshell, featuring live weather telemetry (27°C), workspace switcher, CPU & battery metrics, audio sliders, and media player controls on a sunset anime backdrop.",
          imagePath: "/rice/2026-09-26-200554_hyprshot.png",
          tags: ["Quickshell", "Tide-Island", "Dynamic Island", "Hyprland", "Wayland"],
        },
        {
          id: "tide-island-compact",
          title: "Tide-Island Dynamic Island (Compact Capsule Mode)",
          category: "Dynamic Island & UI",
          description:
            "Minimalist compact pill state of Tide-Island dynamic island showing active pinned notifications and clock against aesthetic anime train commute artwork.",
          imagePath: "/rice/2026-09-26-200546_hyprshot.png",
          tags: ["Quickshell", "Tide-Island", "Minimalist", "Hyprland", "Wayland"],
        },
        {
          id: "tide-island-control-center",
          title: "Tide-Island Control Center, Wi-Fi & Bluetooth Flyouts",
          category: "Control Center & Quick Settings",
          description:
            "Tide-Island Quick Settings hub featuring live Wi-Fi network scanner flyout, Bluetooth device management panel, battery power profiles (Eco/Balanced/Performance), Night mode toggles, and dual display & audio sliders.",
          imagePath: "/rice/2026-09-26-202640_hyprshot.png",
          tags: ["Tide-Island", "Quickshell", "Control Center", "Wi-Fi", "Bluetooth", "Wayland"],
        },
        {
          id: "tide-island-media-player",
          title: "Tide-Island Media Player & Audio Visualizer",
          category: "Media & Audio Player",
          description:
            "Floating dynamic island media controller in Tide-Island with album artwork, live audio spectrum visualizer, track progress timeline (1:28 / 3:45), and MPRIS playback controls playing Bilal Saeed's 'Teri Khair Mangdi'.",
          imagePath: "/rice/2026-09-26-203112_hyprshot.png",
          tags: ["Tide-Island", "Media Player", "Quickshell", "MPRIS", "Audio Visualizer"],
        },
        {
          id: "tide-island-weather",
          title: "Tide-Island Weather Forecast & Telemetry Hub",
          category: "Weather & Sensors",
          description:
            "Quickshell weather widget in Tide-Island displaying live local meteorological telemetry for Gobardanga, West Bengal — including temperature (27°C), feels-like index, humidity, wind velocity, sunrise/sunset, and 3-day forecast.",
          imagePath: "/rice/2026-09-26-202858_hyprshot.png",
          tags: ["Tide-Island", "Weather", "Quickshell", "Telemetry", "Widgets"],
        },
        {
          id: "tide-island-calendar",
          title: "Tide-Island Interactive Calendar Widget",
          category: "Widgets & Calendar",
          description:
            "Drop-down monthly calendar widget within Tide-Island featuring quick month navigation, week number tracking (W39), and today's date highlight against clean pastel anime artwork.",
          imagePath: "/rice/2026-09-26-202845_hyprshot.png",
          tags: ["Tide-Island", "Calendar", "Quickshell", "Widgets", "Wayland"],
        },
        {
          id: "tide-island-clipboard",
          title: "Tide-Island Clipboard Manager & Image History",
          category: "Productivity & Clipboard",
          description:
            "Integrated Quickshell clipboard history manager within Tide-Island supporting fuzzy search, 400+ entry history stack, text snippet copying, and inline image thumbnail previews with keyboard navigation.",
          imagePath: "/rice/2026-09-26-203009_hyprshot.png",
          tags: ["Tide-Island", "Clipboard", "Quickshell", "Cliphist", "Productivity"],
        },
        {
          id: "hyprland-monochrome",
          title: "Clean Desktop & Waybar (Monochrome Theme)",
          category: "Desktop & UI",
          description:
            "Clean Hyprland desktop environment featuring top floating Waybar pill with system metrics (workspaces, volume, battery, power) and monochrome anime aesthetic.",
          imagePath: "/rice/2026-08-19-221803_hyprshot.png",
          tags: ["Hyprland", "Waybar", "Wayland", "Arch Linux"],
        },
        {
          id: "hyprland-workspace-multitasking",
          title: "Full Desktop Workspace & Neovim IDE",
          category: "Coding & Multitasking",
          description:
            "Active Hyprland development workspace featuring Neovim React development, floating Python scratchpad, Kitty Fastfetch telemetry, and Excalidraw architecture sketching on dragon aesthetic wallpaper.",
          imagePath: "/rice/2026-08-20-221950_hyprshot.png",
          tags: [
            "Hyprland",
            "Neovim",
            "Fastfetch",
            "Multitasking",
            "Excalidraw",
            "Arch Linux",
          ],
        },
        {
          id: "hyprland-purple",
          title: "Hyprland Purple Desktop Setup",
          category: "Desktop & UI",
          description:
            "Minimalist Hyprland desktop environment with neon purple anime aesthetic and centered floating Waybar status pill.",
          imagePath: "/rice/2026-08-19-221828_hyprshot.png",
          tags: ["Hyprland", "Waybar", "Purple Theme", "Wayland"],
        },
        {
          id: "vesktop-discord",
          title: "Vesktop / Discord Glass Theme",
          category: "Communication & Apps",
          description:
            "Customized Vesktop/Discord client with translucent glass theme, direct messages list, and active online friend status indicator.",
          imagePath: "/rice/2026-08-19-221837_hyprshot.png",
          tags: ["Vesktop", "Discord", "CSS Theme", "Glassmorphism"],
        },
        {
          id: "fastfetch-telemetry",
          title: "Fastfetch & Kitty Terminal Telemetry",
          category: "Terminal & System Info",
          description:
            "Fastfetch system telemetry inside Kitty terminal showing Arch Linux kernel, Hyprland 0.56.2, fish shell, CPU/RAM metrics, and custom anime ASCII mascot.",
          imagePath: "/rice/2026-08-19-221921_hyprshot.png",
          tags: ["Fastfetch", "Kitty", "Fish Shell", "Arch Linux"],
        },
        {
          id: "swaync-control-center",
          title: "SwayNC Control Center & Media Player",
          category: "Control Center & Widgets",
          description:
            "SwayNC sliding notification center with quick toggle tiles (Wi-Fi, Bluetooth, Terminal, Lock), volume/brightness sliders, and active media player widget.",
          imagePath: "/rice/2026-08-19-221927_hyprshot.png",
          tags: ["SwayNC", "Control Center", "Media Player", "Notifications"],
        },
        {
          id: "wlogout-power-menu",
          title: "Wlogout Session & Power Menu",
          category: "Session Management",
          description:
            "Wlogout Wayland session manager with rounded frosted action cards for Shutdown, Logout, Lock, Reboot, Hibernate, and Suspend.",
          imagePath: "/rice/2026-08-19-221936_hyprshot.png",
          tags: ["Wlogout", "Power Menu", "Wayland", "CSS"],
        },
        {
          id: "rofi-theme-selector",
          title: "Rofi Theme & Wallpaper Selector",
          category: "Theme Picker",
          description:
            "Rofi wallpaper & theme selector popup with live search bar and dynamic anime wallpaper thumbnail preview.",
          imagePath: "/rice/2026-08-19-221946_hyprshot.png",
          tags: ["Rofi", "Wallpaper Selector", "Theme Picker", "Wayland"],
        },
        {
          id: "rofi-app-launcher",
          title: "Rofi Wayland Application Launcher",
          category: "App Launcher",
          description:
            "Rofi application launcher with category tabs (Apps, Folders, Windows, Terminal), search bar, and customized app list (Obsidian, btop++, Fyzenor, mpv).",
          imagePath: "/rice/2026-08-19-221950_hyprshot.png",
          tags: ["Rofi", "App Launcher", "Wayland", "Key Navigation"],
        },
        {
          id: "btop-system-monitor",
          title: "btop++ System Monitor & Performance Dashboard",
          category: "System Monitor & CLI",
          description:
            "Full-screen btop++ resource monitor in Kitty terminal tracking 12-core CPU telemetry, RAM/disk allocation, network I/O, and active Hyprland background processes.",
          imagePath: "/rice/2026-08-20-223439_hyprshot.png",
          tags: [
            "btop++",
            "Kitty",
            "System Monitor",
            "Telemetry",
            "Arch Linux",
          ],
        },
      ],
      dotfiles: [
        {
          name: "Tide-island",
          repo: "Bimbok/Tide-island-extended",
          url: "https://github.com/Bimbok/Tide-island-extended.git",
          description:
            "Dynamic Island for Linux desktop built with Quickshell (Forked from enhaoswen/Tide-island with custom feature implementations, media controls & telemetry).",
          category: "Dynamic Island",
          cloneCmd:
            "git clone https://github.com/Bimbok/Tide-island-extended.git ~/.config/quickshell/Tide-island",
        },
        {
          name: "hypr",
          repo: "Bimbok/hypr",
          url: "https://github.com/Bimbok/hypr.git",
          description:
            "Hyprland compositor configuration, keybindings, animations & window rules.",
          category: "Compositor",
          cloneCmd:
            "git clone https://github.com/Bimbok/hypr.git ~/.config/hypr",
        },
        {
          name: "nvim",
          repo: "Bimbok/nvim",
          url: "https://github.com/Bimbok/nvim.git",
          description:
            "Personal Neovim IDE setup in Lua with Lazy.nvim, LSP, Treesitter & Telescope.",
          category: "Editor",
          cloneCmd:
            "git clone https://github.com/Bimbok/nvim.git ~/.config/nvim",
        },
        {
          name: "kitty",
          repo: "Bimbok/kitty",
          url: "https://github.com/Bimbok/kitty.git",
          description:
            "Kitty GPU-accelerated terminal emulator theme, fonts, and window layouts.",
          category: "Terminal",
          cloneCmd:
            "git clone https://github.com/Bimbok/kitty.git ~/.config/kitty",
        },
        {
          name: "fastfetch",
          repo: "Bimbok/fastfetch",
          url: "https://github.com/Bimbok/fastfetch.git",
          description:
            "Clean fastfetch ASCII art, hardware telemetry & system info layout.",
          category: "System Info",
          cloneCmd:
            "git clone https://github.com/Bimbok/fastfetch.git ~/.config/fastfetch",
        },
        {
          name: "tmux",
          repo: "Bimbok/tmux",
          url: "https://github.com/Bimbok/tmux.git",
          description:
            "Tmux configuration with minimal statusline and vim-tmux keybindings.",
          category: "Multiplexer",
          cloneCmd:
            "git clone https://github.com/Bimbok/tmux.git ~/.config/tmux",
        },
        {
          name: "rofi",
          repo: "Bimbok/rofi",
          url: "https://github.com/Bimbok/rofi.git",
          description:
            "Rofi Wayland application launcher, dmenu replacer & custom theme.",
          category: "Launcher",
          cloneCmd:
            "git clone https://github.com/Bimbok/rofi.git ~/.config/rofi",
        },
        {
          name: "yazi",
          repo: "Bimbok/yazi",
          url: "https://github.com/Bimbok/yazi.git",
          description:
            "Yazi terminal file manager configuration, keymaps, and file previewers.",
          category: "File Manager",
          cloneCmd:
            "git clone https://github.com/Bimbok/yazi.git ~/.config/yazi",
        },
        {
          name: "matugen",
          repo: "Bimbok/matugen",
          url: "https://github.com/Bimbok/matugen.git",
          description:
            "Central wallpaper-driven theming engine powered by Matugen — generates Material You palettes and live-reloads 15 active apps across Hyprland, Tide Island, Kitty, Neovim, tmux, Obsidian, Discord, and mpv.",
          category: "Theming",
          cloneCmd:
            "git clone https://github.com/Bimbok/matugen.git ~/.config/matugen",
        },
      ],
    },
    music: {
      listenbrainzUsername: "bimbok",
      listenbrainzProfileUrl: "https://listenbrainz.org/user/bimbok/",
      lastfmUsername: "bimbok",
      lastfmProfileUrl: "https://listenbrainz.org/user/bimbok/",
      stats: {
        scrobbles: 1875,
        artists: 457,
        lovedTracks: 131,
        scrobblesThisWeek: 311,
      },
      topTrack: {
        name: "Haal Kya Hai Dilon Ka",
        artist: "Kishore Kumar",
        album: "Anokhi Ada",
        imageUrl: "https://archive.org/download/mbid-da5cdf80-9ccd-4a87-9661-2c30e744ba64/mbid-da5cdf80-9ccd-4a87-9661-2c30e744ba64-23790553002_thumb250.jpg",
        url: "https://musicbrainz.org/recording/523d9291-108c-46ef-9068-f15b0910574d",
      },
      recentTracks: [
        {
          name: "Hasi (Male Version)",
          artist: "Ami Mishra",
          album: "Hamari Adhuri Kahani",
          imageUrl: "https://archive.org/download/mbid-9f038f45-6e3a-464a-860e-590357494215/mbid-9f038f45-6e3a-464a-860e-590357494215-12040403228_thumb250.jpg",
          url: "https://musicbrainz.org/recording/47a1520a-c583-40c6-b208-1501a33e7e90",
          playedAt: "23 minutes ago",
        },
        {
          name: "Mohe Panghat Pe",
          artist: "Lata Mangeshkar",
          album: "Mughal - E - Azam",
          imageUrl: "https://archive.org/download/mbid-83f4fdbe-7216-404e-b575-fef3f192840f/mbid-83f4fdbe-7216-404e-b575-fef3f192840f-17677696396_thumb250.jpg",
          url: "https://musicbrainz.org/recording/4163277c-9d62-4149-8c60-7115e9b174ba",
          playedAt: "25 minutes ago",
        },
        {
          name: "Ghoomar (From \"Padmaavat\")",
          artist: "Shreya Ghoshal & Swaroop Khan",
          album: "Padmaavat",
          imageUrl: "https://archive.org/download/mbid-d6ee966a-cf74-471c-8744-8bcecfba3e54/mbid-d6ee966a-cf74-471c-8744-8bcecfba3e54-29716342283_thumb250.jpg",
          url: "https://musicbrainz.org/recording/785e02de-7705-497b-8538-1eea8cc0398a",
          playedAt: "29 minutes ago",
        },
        {
          name: "Fitoori",
          artist: "Sanjay Leela Bhansali",
          album: "Bajirao Mastani",
          url: "https://listenbrainz.org/user/bimbok/",
          playedAt: "33 minutes ago",
        },
        {
          name: "Rehbara",
          artist: "Abhijeet Srivastava and Shayra Apoorva",
          album: "Rehbara",
          url: "https://listenbrainz.org/user/bimbok/",
          playedAt: "33 minutes ago",
        },
        {
          name: "Soni Soni (From 'Ishq Vishk Rebound')",
          artist: "Darshan Raval, Jonita Gandhi, Rochak Kohli",
          album: "Ishq Vishk Rebound",
          url: "https://listenbrainz.org/user/bimbok/",
          playedAt: "36 minutes ago",
        },
        {
          name: "Balma",
          artist: "Bhoomi, RK, Naaz, Saaheal",
          album: "Balma",
          url: "https://listenbrainz.org/user/bimbok/",
          playedAt: "39 minutes ago",
        },
        {
          name: "Majboor",
          artist: "Sheheryar Rehan & Zoha Waseem",
          album: "Majboor",
          url: "https://listenbrainz.org/user/bimbok/",
          playedAt: "42 minutes ago",
        },
        {
          name: "Nai Jaana",
          artist: "Abhijeet Srivastava, Jai Dhir, Simran Choudhary",
          album: "Nai Jaana",
          url: "https://listenbrainz.org/user/bimbok/",
          playedAt: "44 minutes ago",
        },
        {
          name: "Sammi Meri Waarr",
          artist: "Muskan Chandalia, NZEEEE, GAGAN",
          album: "Sammi Meri Waarr",
          url: "https://listenbrainz.org/user/bimbok/",
          playedAt: "58 minutes ago",
        },
      ],
      topArtists: [
        { name: "Kishore Kumar", playcount: 49, url: "https://musicbrainz.org/artist/793b8f58-80ab-49b3-b5ae-d94034dab10c" },
        { name: "Mohammed Rafi", playcount: 34, url: "https://musicbrainz.org/artist/28365249-f3fd-44db-8131-32cb170970c4" },
        { name: "Arijit Singh", playcount: 29, url: "https://musicbrainz.org/artist/ed3f4831-e3e0-4dc0-9381-f5649e9df221" },
        { name: "Lata Mangeshkar", playcount: 27, url: "https://musicbrainz.org/artist/aeb71bd8-447d-4415-8ea1-2b7d664f67e1" },
        { name: "Pritam", playcount: 25, url: "https://musicbrainz.org/artist/191b7d5a-6a56-4b95-a1c2-6c3e986cf15d" },
        { name: "A.R. Rahman", playcount: 24, url: "https://musicbrainz.org/artist/e0bba708-0590-48e0-bb15-32e65c531d04" },
      ],
      topGenres: ["Bollywood", "Indian Indie", "Sufi & Acoustic", "Romantic", "Classic Hindi"],
    },
    cinema: {
      traktUsername: "bimbok",
      traktProfileUrl: "https://trakt.tv/users/bimbok",
      avatarUrl: "https://media.trakt.tv/users/18230155/avatar.webp?v=1795001515",
      stats: {
        moviesWatched: 193,
        episodesWatched: 795,
        showsWatched: 44,
        totalHours: 950,
      },
      featured: {
        title: "Stranger Things",
        year: 2016,
        posterUrl: "https://media.trakt.tv/shows/104439/medium/poster.webp",
        bannerUrl: "https://media.trakt.tv/shows/104439/medium/fanart.webp",
        rating: 8.4,
        genres: ["Fantasy", "Sci-Fi", "Mystery", "Horror"],
        overview:
          "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
        url: "https://trakt.tv/shows/stranger-things",
      },
      recentHistory: [
        {
          id: 1000000640506,
          type: "movie",
          title: "Dil Bechara",
          year: 2020,
          rating: 7.0,
          posterUrl: "https://media.trakt.tv/movies/482912/medium/poster.webp",
          screenshotUrl: "https://media.trakt.tv/movies/482912/medium/poster.webp",
          watchedAt: "Just recently",
          overview:
            "Kizie and Manny, two ordinary people brought together by a tragic twist, embark on a bittersweet and extraordinary journey.",
          genres: ["Drama", "Romance"],
          url: "https://trakt.tv/movies/dil-bechara-2020",
        },
        {
          id: 14645053384,
          type: "episode",
          title: "Chapter Nine: The Piggyback",
          showTitle: "Stranger Things",
          season: 4,
          number: 9,
          year: 2022,
          rating: 8.6,
          screenshotUrl: "https://media.trakt.tv/episodes/5681282/medium/screenshot.webp",
          posterUrl: "https://media.trakt.tv/shows/104439/medium/poster.webp",
          watchedAt: "Just recently",
          overview:
            "With selfless hearts and a clash of metal, heroes fight from every corner of the battlefield to save Hawkins — and the world itself.",
          url: "https://trakt.tv/shows/stranger-things/seasons/4/episodes/9",
        },
        {
          id: 14645007175,
          type: "episode",
          title: "The Race of His Life",
          showTitle: "The Flash",
          season: 2,
          number: 23,
          year: 2014,
          rating: 8.1,
          screenshotUrl: "https://media.trakt.tv/episodes/2068520/medium/screenshot.webp",
          posterUrl: "https://media.trakt.tv/shows/60300/medium/poster.webp",
          watchedAt: "Just recently",
          overview:
            "After Zoom reveals his true plan, Barry vows to do whatever it takes to stop him.",
          url: "https://trakt.tv/shows/the-flash-2014/seasons/2/episodes/23",
        },
      ],
    },
  } as HobbyData,
};
