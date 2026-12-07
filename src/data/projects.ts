import type { Project } from "@/types/portfolio"

export const projects: Project[] = [
  {
    title: "Shahi Palace Restaurant Website",
    slug: "shahi-palace-restaurant-website",
    category: ["Frontend", "Web Development"],
    description:
      `A responsive bilingual restaurant website built and maintained for Shahi Palace,
        featuring reusable UI components, mobile-friendly layouts, menu and business
        information, and automated CI/CD deployment.`,
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "GitHub Actions",
    ],
    links: [
      {
        label: "Live Site",
        href: "https://shahipalace.ca/",
        type: "live",
      },
    ],
    images: ["/projects/shahi-palace-2.webp"],
    featured: false,
    status: "professional",
  },
  {
    title: "Incident Management System",
    slug: "incident-management-system",
    category: ["Full Stack", "Backend"],
    description:
      `A production-style incident tracking platform with ticket workflows, assignment,
       filtering, dashboards, containerized infrastructure, CI/CD, and cloud deployment.`,
    technologies: [
      "React",
      "TypeScript",
      "Flask",
      "MySQL",
      "Docker",
      "AWS",
      "Terraform",
      "EC2",
      "CloudFront",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/UmaidMalik/ticket-management-system",
        type: "github",
      },
      {
        label: "Live Demo",
        href: "https://d1pg4k7q96xzlo.cloudfront.net",
        type: "live",
      },
    ],
    images: ["/projects/incident-management.webp"],
    featured: false,
    status: "open source",
  },
  {
    title: "CHIP-8 Emulator",
    slug: "chip8-emulator",
    category: ["Systems", "Emulation"],
    description:
      `A cross-platform CHIP-8 emulator with instruction decoding, timers, keyboard
      input, SDL3 rendering, automated builds, and packaged releases.`,
    technologies: ["C++23", "SDL3", "CMake", "GitHub Actions"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/UmaidMalik/chip-8",
        type: "github",
      },
      {
        label: "Live Demo",
        href: "https://umaidmalik.github.io/chip-8",
        type: "live",
      },
      {
        label: "Releases",
        href: "https://github.com/UmaidMalik/chip-8/releases",
        type: "release",
      },
    ],
    images: ["/projects/chip-8.webp"],
    featured: false,
    status: "open source",
  },
  {
    title: "Cellular Automata SDL",
    slug: "cellular-automata-sdl",
    category: ["Simulation", "Graphics"],
    description:
      `An interactive GPU-based cellular automata simulator for desktop and the browser,
       with configurable rule presets, neighbourhoods, colour blending, fading trails,
       and an ImGui control interface.`,
    technologies: ["C++", "SDL3", "SDL_gpu", "ImGui", "WebGL 2", "Emscripten"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/UmaidMalik/cellular-automata-sdl",
        type: "github",
      },
      {
        label: "Live Demo",
        href: "https://umaidmalik.github.io/cellular-automata-sdl/",
        type: "live",
      },
    ],
    images: ["/projects/cellular-automata-sdl-readme.png"],
    featured: false,
    status: "open source",
  },
  {
    title: "Interactive OpenGL Scene",
    slug: "opengl-graphics-project",
    category: ["Graphics"],
    description:
      `A completed desktop and browser 3D scene with interactive letter models,
      a playable picture cube, procedural terrain, animated grass, lighting,
      skybox rendering, and first-person exploration.`,
    technologies: ["C++17", "OpenGL", "GLSL", "GLFW", "CMake", "WebGL 2", "Emscripten"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/UmaidMalik/old-opengl-project-refactor",
        type: "github",
      },
      {
        label: "Live Demo",
        href: "https://umaidmalik.github.io/old-opengl-project-refactor/",
        type: "live",
      },
    ],
    images: ["/projects/opengl-letter-scene.jpg"],
    status: "open source",
    featured: false,
  },
  {
    title: "Snake & Rabbit",
    slug: "snake-rabbit",
    category: ["Game", "Graphics"],
    description: `A modern variation of the classic Snake game written in C with raylib.
    The rabbit moves away when the snake approaches, and the game includes keyboard and
    gamepad controls, a speed boost, score tracking, a CRT-style shader, native desktop
    builds, and a WebAssembly browser version.`,
    technologies: [ "C", "raylib", "GLSL", "WebAssembly", "Emscripten", "Premake", "GitHub Actions", "GitHub Pages", ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/UmaidMalik/snake-rabbit",
        type: "github",
      },
      {
        label: "Play Online",
        href: "https://umaidmalik.github.io/snake-rabbit/",
        type: "live",
      },
      {
        label: "Releases",
        href: "https://github.com/UmaidMalik/snake-rabbit/releases",
        type: "release",
      },
    ],
    images: ["/projects/snake-rabbit.webp"],
    status: "open source",
    featured: false,
  },
  {
    title: "Peer-to-Peer File System",
    slug: "peer-to-peer-file-system",
    category: ["Networking", "Backend", "Systems"],
    description:
        `A Java peer-to-peer file-sharing application with separate client and server
        programs, peer discovery, file transfers, and network communication over UDP
        and TCP.`,
    technologies: [
        "Java",
        "TCP",
        "UDP",
        "Sockets",
        "Maven",
    ],
    links: [
        {
        label: "GitHub",
        href: "https://github.com/UmaidMalik/Peer-to-Peer-File-System",
        type: "github",
        },
    ],
    status: "open source",
    featured: false,
  },
  {
    title: "UVMe Sensor Application",
    slug: "uvme-sensor-application",
    category: ["Mobile", "Embedded", "IoT"],
    description:
        `A university team project combining an Android application with
        Arduino-based UV-sensing hardware to display sensor readings and
        support sun-exposure calculations.`,
    technologies: [
        "Java",
        "Android",
        "Arduino",
        "C++",
        "Gradle",
        "Embedded Systems",
    ],
    links: [
        {
        label: "GitHub",
        href: "https://github.com/UmaidMalik/ELEC-COEN-390",
        type: "github",
        },
    ],
    status: "open source",
    images: ["/projects/uvme-1.webp", "/projects/uvme-2.webp"],
    featured: true,
  },
]
