export type ZoneId =
  | "about"
  | "gallery"
  | "gamedev"
  | "techlab"
  | "arvr"
  | "hq"
  | "github"
  | "contact";

export interface ZoneConfig {
  id: ZoneId;
  code: string;
  navLabel: string;
  title: string;
  subtitle: string;
  accent: string;
  position: [number, number, number];
  interactionRadius: number;
  collisionRadius: number;
  cameraOffset: [number, number, number];
}

export interface ArtPiece {
  id: string;
  title: string;
  filename: string;
  category: "Environments" | "Lighting & Mood" | "Hard-Surface & Props" | "Surreal & Shaders";
  software: string[];
  description: string;
  process: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  status: "Completed" | "Active / Evolving";
  summary: string;
  details: string;
  technologies: string[];
  repoName: string;
  githubUrl: string;
  highlights: string[];
  accent: string;
  image?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "Mentorship" | "Internship" | "Campus & Tech";
  highlights: string[];
  certificateFile?: string;
}

export interface LeadershipRole {
  role: string;
  organization: string;
  focus: string;
  accent: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  accent: string;
  skills: {
    name: string;
    tier: "Applied" | "Production" | "Exploring";
  }[];
}

export const PROFILE = {
  name: "Krishna Prasanth S",
  shortName: "Krishna",
  location: "Thiruvananthapuram, Kerala, India",
  email: "kpts7102@gmail.com",
  linkedin: "https://www.linkedin.com/in/krishna-prasanth-s",
  github: "https://github.com/krishnaprasanth7102",
  githubUsername: "krishnaprasanth7102",
  avatarPhoto: "/profile.jpg",
  philosophy:
    "I love turning ideas into experiences — combining art, technology, creativity, and people.",
  identities: [],
  aboutHeading: "Hey, I'm Krishna!",
  aboutDescription: [
    "I'm a multidisciplinary creative technologist interested in building interactive experiences through 3D art, game development, web technologies, and creative problem-solving.",
    "I enjoy working at the intersection of art and technology. Beyond creating digital experiences, I also enjoy mentoring people, coordinating projects, and helping teams turn ideas into reality.",
  ],
  education: {
    degree: "B.Tech in Information Technology",
    institution: "University College of Engineering Kariavattom, University of Kerala",
    period: "2022–2026",
  },
  interests: [
    "3D Modeling & Digital Art",
    "Blender & 3D Production",
    "Unity & Game Development",
    "Technical Art & Asset Integration",
    "Environment Art",
    "AR / VR & Immersive Experiences",
    "Web Development",
    "Project & Program Coordination",
    "Community Leadership & Mentorship",
  ],
};

export const ZONES: ZoneConfig[] = [
  {
    id: "about",
    code: "01",
    navLabel: "About",
    title: "My Creative Studio",
    subtitle: "Identity, philosophy, education & resume",
    accent: "#73f0ff",
    position: [-10, 0, -9],
    interactionRadius: 4.3,
    collisionRadius: 2.3,
    cameraOffset: [0, 7.5, 10.5],
  },
  {
    id: "gallery",
    code: "02",
    navLabel: "3D Gallery",
    title: "The 3D Forest",
    subtitle: "Blender art, environments, lighting & shaders",
    accent: "#ff5cb8",
    position: [0, 0, -14],
    interactionRadius: 4.6,
    collisionRadius: 2.4,
    cameraOffset: [0, 8, 11],
  },
  {
    id: "gamedev",
    code: "03",
    navLabel: "Projects",
    title: "Game Development Zone",
    subtitle: "Unity Engine, C# mechanics & featured builds",
    accent: "#ff9248",
    position: [11, 0, -8],
    interactionRadius: 4.4,
    collisionRadius: 2.3,
    cameraOffset: [0, 7.5, 10.5],
  },
  {
    id: "techlab",
    code: "04",
    navLabel: "Skills",
    title: "Technical Art Lab",
    subtitle: "Asset pipelines, optimization & skill universe",
    accent: "#c084fc",
    position: [13, 0, 3],
    interactionRadius: 4.4,
    collisionRadius: 2.3,
    cameraOffset: [0, 7.5, 10.5],
  },
  {
    id: "arvr",
    code: "05",
    navLabel: "AR / VR",
    title: "AR / VR Portal",
    subtitle: "AR Foundation, image tracking & spatial tech",
    accent: "#22d3ee",
    position: [8, 0, 12],
    interactionRadius: 4.3,
    collisionRadius: 2.2,
    cameraOffset: [0, 7.5, 10.5],
  },
  {
    id: "hq",
    code: "06",
    navLabel: "Experience",
    title: "Project Headquarters",
    subtitle: "Leadership, coordination & experience timeline",
    accent: "#fb923c",
    position: [-12, 0, 3],
    interactionRadius: 4.5,
    collisionRadius: 2.4,
    cameraOffset: [0, 7.5, 10.5],
  },
  {
    id: "github",
    code: "07",
    navLabel: "GitHub",
    title: "Open Source & Code Lab",
    subtitle: "Public repositories, source code & builds",
    accent: "#a855f7",
    position: [-7, 0, 12],
    interactionRadius: 4.3,
    collisionRadius: 2.2,
    cameraOffset: [0, 7.5, 10.5],
  },
  {
    id: "contact",
    code: "08",
    navLabel: "Contact",
    title: "Contact Portal",
    subtitle: "Collaborations, opportunities & connect",
    accent: "#f472b6",
    position: [0, 0, 15],
    interactionRadius: 4.3,
    collisionRadius: 2.1,
    cameraOffset: [0, 7.5, 10.5],
  },
];

export const ARTWORKS: ArtPiece[] = [
  {
    id: "billboard",
    title: "Moonlit Poster Shelter",
    filename: "billboard.png",
    category: "Environments",
    software: ["Blender", "Cycles", "Volumetric Lighting"],
    description:
      "A stylized night clearing lit by a warm spotlight beneath dense foliage and floating geometric cubes, showcasing film poster art inside a minimalist shelter.",
    process:
      "Modeled structural shelter and foliage canopy, layered floating diamond geometry, and balanced emerald fog with warm overhead spot lighting.",
  },
  {
    id: "skyscaapper",
    title: "Twin Monoliths in Amber Mist",
    filename: "skyscaapper.png",
    category: "Environments",
    software: ["Blender", "Procedural Grid Shader", "Volumetrics"],
    description:
      "Minimalist architectural towers rising through warm sepia atmospheric haze with repetitive facade grid detailing.",
    process:
      "Hard-surface modular tower geometry paired with procedural window grid materials and dense depth-based atmospheric fog.",
  },
  {
    id: "art-222337",
    title: "Golden Grove Knight",
    filename: "Screenshot 2026-05-18 222337.png",
    category: "Lighting & Mood",
    software: ["Blender", "Hard-Surface & Character", "Volumetric Sunbeams"],
    description:
      "An armored knight resting beside a greatsword beneath gnarled forest roots while warm golden god-rays pierce the canopy.",
    process:
      "Combined organic twisted tree forms, fern scatter, stylized plate armor, and directional volumetric light shafts for cinematic storytelling.",
  },
  {
    id: "art-222627",
    title: "Cliffside Solitude",
    filename: "Screenshot 2026-05-18 222627.png",
    category: "Environments",
    software: ["Blender", "Terrain Sculpting", "Particle Scatter"],
    description:
      "A lone figure seated on a sunlit grassy cliff edge overlooking misty valleys and a solitary wind-swept tree.",
    process:
      "Sculpted cliff rock geometry with grass and foliage particle systems, layered cloud cards/volumetrics, and crisp rim sunlight.",
  },
  {
    id: "art-222045",
    title: "Dusk Torii & Bonsai Mist",
    filename: "Screenshot 2026-05-18 222045.png",
    category: "Lighting & Mood",
    software: ["Blender", "Volumetric Fog", "Environment Art"],
    description:
      "A towering Torii archway emerging from violet-amber twilight mist framing a solitary bonsai silhouette on a pedestal.",
    process:
      "Clean architectural curves with warm low-angle rim light interacting with gradient volumetric haze and starlight.",
  },
  {
    id: "art-222327",
    title: "Lantern Boat on Violet Seas",
    filename: "Screenshot 2026-05-18 222327.png",
    category: "Lighting & Mood",
    software: ["Blender", "Ocean Displacement", "Emission Lighting"],
    description:
      "A quiet wooden rowboat carrying a single warm lantern drifting across deep violet waves under a soft moonlit mist.",
    process:
      "Modeled low-poly boat and lantern prop, animated ocean wave surface, and contrasted cool violet fog against an amber point light.",
  },
  {
    id: "art-222539",
    title: "Stone Guardian in Autumn Leaves",
    filename: "Screenshot 2026-05-18 222539.png",
    category: "Hard-Surface & Props",
    software: ["Blender", "Faceted Sculpting", "PBR Materials"],
    description:
      "A low-poly carved stone head resting half-buried in autumn foliage, catching warm directional light across its faceted planes.",
    process:
      "Low-poly planar head modeling with procedural stone micro-bump textures and layered leaf scatter.",
  },
  {
    id: "art-222221",
    title: "CRT Chamber",
    filename: "Screenshot 2026-05-18 222221.png",
    category: "Hard-Surface & Props",
    software: ["Blender", "Hard-Surface", "Emissive Screen Shaders"],
    description:
      "Stacked retro CRT monitors glowing inside a concrete brutalist chamber crisscrossed by dark structural rods.",
    process:
      "Modeled stacked CRT casings with scanline emissive screen shaders inside an architectural shelf environment.",
  },
  {
    id: "art-222739",
    title: "Spherical Turntable Pod",
    filename: "Screenshot 2026-05-18 222739.png",
    category: "Hard-Surface & Props",
    software: ["Blender", "Hard-Surface Modeling", "Glass & Metal PBR"],
    description:
      "A sleek futuristic vinyl turntable housed inside a translucent spherical dome on a minimalist pedestal.",
    process:
      "Precision hard-surface modeling for platter grooves, buttons, and tonearm, rendered with frosted glass transmission and warm studio highlights.",
  },
  {
    id: "art-222854",
    title: "Altar of the Greatsword",
    filename: "Screenshot 2026-05-18 222854.png",
    category: "Hard-Surface & Props",
    software: ["Blender", "Weapon Modeling", "Dramatic Spotlight"],
    description:
      "A heavy greatsword planted upright in a stepped circular stone dais under a dramatic overhead beam.",
    process:
      "Hard-surface blade and hilt modeling on stepped stonework with tight cone spotlighting and rough stone PBR shaders.",
  },
  {
    id: "art-222904",
    title: "Arcane Eye Dagger",
    filename: "Screenshot 2026-05-18 222904.png",
    category: "Hard-Surface & Props",
    software: ["Blender", "Stylized Weapon", "Procedural Eye Shader"],
    description:
      "A stylized dark dagger featuring a cobalt-ringed ocular crossguard against a faceted monochrome backdrop.",
    process:
      "Sharp angular silhouette modeling with metallic grip banding and emissive procedural cobalt shader work.",
  },
  {
    id: "art-222026",
    title: "Sanctum Sunbeam",
    filename: "Screenshot 2026-05-18 222026.png",
    category: "Lighting & Mood",
    software: ["Blender", "Volumetrics", "Composition"],
    description:
      "A cloaked traveler standing in deep shadow before a dome shrine illuminated by a single steep golden shaft of light.",
    process:
      "High-contrast architectural blocking with volumetric dust scattering and dramatic figure-to-scale framing.",
  },
  {
    id: "art-222102",
    title: "Gallery Brick Spotlight",
    filename: "Screenshot 2026-05-18 222102.png",
    category: "Hard-Surface & Props",
    software: ["Blender", "PBR Displacement", "Warm Practical Light"],
    description:
      "A framed geometric mosaic artwork mounted on distressed plaster and exposed brick beneath a warm gallery sconce.",
    process:
      "Layered plaster-over-brick wall materials with bump depth and warm practical bulb falloff.",
  },
  {
    id: "art-222232",
    title: "Barred Moonlight Shafts",
    filename: "Screenshot 2026-05-18 222232.png",
    category: "Lighting & Mood",
    software: ["Blender", "Volumetric God Rays", "Minimalist Lighting"],
    description:
      "Cold cyan moonlight slicing through high barred windows into an obsidian chamber.",
    process:
      "Minimalist room enclosure tuned around volumetric density and crisp shadow projection across the floor plane.",
  },
  {
    id: "art-222240",
    title: "Amber Park Bench",
    filename: "Screenshot 2026-05-18 222240.png",
    category: "Environments",
    software: ["Blender", "Prop Modeling", "Night Lighting"],
    description:
      "A classic wooden park bench illuminated by glowing multi-head amber streetlamps beneath overhanging leaves.",
    process:
      "Modeled wrought-iron bench and ornate lamp post with warm emissive bulbs lighting overhead foliage.",
  },
  {
    id: "art-222251",
    title: "Moonlit Lone Tree",
    filename: "Screenshot 2026-05-18 222251.png",
    category: "Environments",
    software: ["Blender", "Atmosphere", "Foliage"],
    description:
      "An isolated silhouette tree enveloped in cold teal fog underneath a luminous moon.",
    process:
      "Branching canopy silhouette balanced with multi-layered mist shaders and back-lit rim highlights.",
  },
  {
    id: "art-222348",
    title: "Crimson Shadow Pin",
    filename: "Screenshot 2026-05-18 222348.png",
    category: "Surreal & Shaders",
    software: ["Blender", "Hard-Shadow Lighting", "Stylized Scene"],
    description:
      "A minimalist sunlit hall with an angled needle casting a stark shadow over a stylized crimson pool.",
    process:
      "Architectural backdrop lit with crisp sun angle and high-contrast matte shaders.",
  },
  {
    id: "art-222527",
    title: "Ascending Staircase",
    filename: "Screenshot 2026-05-18 222527.png",
    category: "Surreal & Shaders",
    software: ["Blender", "Architectural Array", "Noir Lighting"],
    description:
      "A lone silhouette climbing an endless monochrome staircase lit by cool overhead moonlight.",
    process:
      "Arrayed step geometry with grazing directional light emphasizing long geometric shadows.",
  },
  {
    id: "art-222555",
    title: "Gothic Scale Relic",
    filename: "Screenshot 2026-05-18 222555.png",
    category: "Hard-Surface & Props",
    software: ["Blender", "Sculpting", "Brick & Metal PBR"],
    description:
      "A sculpted metallic visage suspending brass balance scales between stone balconies.",
    process:
      "Sculpted central relief with chain-link array modeling and brick facade shading.",
  },
  {
    id: "art-222609",
    title: "Lunar Ridge Silhouette",
    filename: "Screenshot 2026-05-18 222609.png",
    category: "Environments",
    software: ["Blender", "Landscape", "Night Sky"],
    description:
      "Dark jagged mountain silhouettes framed against a deep midnight sky and full moon.",
    process:
      "Displaced ridge terrain with subtle atmospheric gradient and moon surface shader.",
  },
  {
    id: "art-222618",
    title: "Volumetric Cloud Study",
    filename: "Screenshot 2026-05-18 222618.png",
    category: "Surreal & Shaders",
    software: ["Blender", "Principled Volume", "Procedural Noise"],
    description:
      "A standalone volumetric cloud study catching warm key light against a deep indigo backdrop.",
    process:
      "Noise-driven 3D volume density shaders calibrated for soft edge scattering and self-shadowing.",
  },
  {
    id: "art-222643",
    title: "Door in the Dandelion Field",
    filename: "Screenshot 2026-05-18 222643.png",
    category: "Environments",
    software: ["Blender", "Foliage Scatter", "Mood Lighting"],
    description:
      "A solitary paneled wooden door standing amid wild grass and yellow dandelions at twilight.",
    process:
      "Modeled weathered door prop surrounded by scattered grass blades and dandelion blooms under low golden light.",
  },
  {
    id: "art-222731",
    title: "Threshold of Light",
    filename: "Screenshot 2026-05-18 222731.png",
    category: "Lighting & Mood",
    software: ["Blender", "Minimalism", "Monochrome Lighting"],
    description:
      "A cloaked silhouette pausing at the edge of a towering luminous doorway in stark monochrome.",
    process:
      "Clean geometric threshold paired with high-intensity area emission and long soft ground shadows.",
  },
  {
    id: "art-222748",
    title: "Overcast Crag Terrain",
    filename: "Screenshot 2026-05-18 222748.png",
    category: "Environments",
    software: ["Blender", "Procedural Terrain", "Rock Shaders"],
    description:
      "Procedural rocky mountain valley study exploring craggy surface micro-displacement and mist.",
    process:
      "Multi-octave procedural displacement terrain shaded with slope-based rock roughness and cool mist.",
  },
  {
    id: "art-222756",
    title: "Crimson Spiral Colonnade",
    filename: "Screenshot 2026-05-18 222756.png",
    category: "Lighting & Mood",
    software: ["Blender", "Architectural Array", "Atmospheric Color"],
    description:
      "Tiered red arched walkways spiraling upwards behind a solitary warrior silhouette.",
    process:
      "Radial array colonnade architecture layered with deep crimson atmospheric depth.",
  },
  {
    id: "art-222829",
    title: "Distant Valley Lights",
    filename: "Screenshot 2026-05-18 222829.png",
    category: "Environments",
    software: ["Blender", "Landscape", "Emissive Scatter"],
    description:
      "A dark mountain overlook gazing down at distant glowing amber settlement lights in a misty valley.",
    process:
      "Large-scale displaced mountain silhouettes with scattered pinpoint emissive light clusters.",
  },
  {
    id: "art-222837",
    title: "Iridescent Flow Portrait",
    filename: "Screenshot 2026-05-18 222837.png",
    category: "Surreal & Shaders",
    software: ["Blender", "Procedural Shader Nodes", "Dual Lighting"],
    description:
      "A sculpted profile surface wrapped in organic marble-wave procedural patterns lit by teal and ember tones.",
    process:
      "Procedural wave/noise distortion shader nodes driving color ramps and bump variation across facial topology.",
  },
  {
    id: "art-222847",
    title: "Chromatic Divide",
    filename: "Screenshot 2026-05-18 222847.png",
    category: "Surreal & Shaders",
    software: ["Blender", "Abstract Composition", "Transmission Materials"],
    description:
      "An abstract crimson-and-cobalt plane bisected by a torn iridescent ridge and frosted translucent bars.",
    process:
      "Displaced seam mesh with multicolored procedural shading and frosted glass bar overlays.",
  },
  {
    id: "untitled-forest",
    title: "Emerald Cube Clearing",
    filename: "Untitled.png",
    category: "Environments",
    software: ["Blender", "Volumetrics", "Stylized Scene"],
    description:
      "Clean architectural shelter variation set beneath glowing emerald skies and suspended geometric diamonds.",
    process:
      "Iterative lighting and mood variation of the forest shelter scene without poster graphics.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "charizard-ar",
    name: "Charizard AR",
    category: "Unity / Augmented Reality",
    status: "Completed",
    summary:
      "Interactive mobile AR application developed using Unity 6, C#, and AR Foundation. Uses real-time camera image tracking to detect target markers and anchor a fully animated 3D Charizard with dynamic flight animations in physical space.",
    details:
      "Built with Unity Engine 6, C#, and AR Foundation to recognize target markers via camera stream and anchor an interactive 3D Charizard model with touch interactions and Animator state transitions.",
    technologies: ["Unity 6", "C#", "AR Foundation", "Image Tracking", "XR Origin", "3D Rigging"],
    repoName: "CharizardAR",
    githubUrl: "https://github.com/krishnaprasanth7102/CharizardAR",
    highlights: [
      "Target image tracking & spatial anchor placement in physical space",
      "Animator state machine controlling Entry, Hover, and Jump states",
      "Optimized mobile AR rendering pipeline and touch interactions",
    ],
    accent: "#ff9248",
    image: "/projects/charizard-ar.jpg",
  },
  {
    id: "haunted-house",
    name: "Haunted House: 3D Stealth Game",
    category: "Unity / 3D Game Dev",
    status: "Completed",
    summary:
      "Atmospheric isometric 3D stealth thriller game crafted in Unity 6. Players sneak through an eerie mansion, evading gargoyle sentries with dynamic field-of-view alert cones, interactive trigger zones, and spatial audio.",
    details:
      "Engineered in Unity 6 featuring custom stealth mechanics, enemy vision cone meshes, trigger volumes, UI fader canvas transitions, and modular gothic environment level architecture.",
    technologies: ["Unity 6", "C#", "Stealth AI", "Vision Cone FOV", "Post-Processing", "Spatial Audio"],
    repoName: "Haunted-House",
    githubUrl: "https://github.com/krishnaprasanth7102/Haunted-House.git",
    highlights: [
      "Dynamic field-of-view (FOV) alert cones & sentry line-of-sight detection",
      "Full mansion level design with trigger zones, colliders & escape conditions",
      "Candlelit point lighting, atmospheric fog, and 3D spatial sound cues",
    ],
    accent: "#cc0000",
    image: "/projects/haunted-house-2.jpg",
  },
  {
    id: "car-scene",
    name: "Car Scene: Physics Vehicle Prototype",
    category: "Unity / Physics Simulation",
    status: "Completed",
    summary:
      "3D physics-based vehicle simulation and driving prototype built with Unity 6. Features realistic vehicle acceleration, steering physics with Rigidbody dynamics, obstacle evasion, and responsive controls.",
    details:
      "Custom C# PlayerController handling real-time movement vectors, speed tuning, and turn acceleration against a modular obstacle course and panoramic mountain skybox.",
    technologies: ["Unity 6", "C#", "Rigidbody Physics", "New Input System", "Obstacle Course"],
    repoName: "Car-scean",
    githubUrl: "https://github.com/krishnaprasanth7102/Car-scean.git",
    highlights: [
      "Rigidbody-based vehicle physics with mass, friction, and torque control",
      "Configurable player controller script tuning speed (12.98) and turn rates",
      "Modular roadway scene design with obstacle collisions and mountain skybox",
    ],
    accent: "#22d3ee",
    image: "/projects/car-scene.jpg",
  },
  {
    id: "portfolio-project",
    name: "Portfolio 3D Project",
    category: "Next.js / Creative Web",
    status: "Active / Evolving",
    summary:
      "Modern interactive developer portfolio engineered with Next.js, React, Tailwind CSS, and TypeScript. Highlights 3D artwork, live GitHub repositories, interactive Unity builds, and responsive dark aesthetics.",
    details:
      "Custom multi-section interactive architecture with live GitHub synchronization, dynamic filtering, lightbox inspection modals, and optimized performance.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GitHub API"],
    repoName: "portfolio",
    githubUrl: "https://github.com/krishnaprasanth7102/portfolio",
    highlights: [
      "Live GitHub repository synchronization with responsive filter and search",
      "Dedicated interactive Unity showcase with gameplay inspection modals",
      "Fast server-side rendering and polished black/red/white design system",
    ],
    accent: "#cc0000",
  },
  {
    id: "gamesmith",
    name: "GameSmith",
    category: "AI / Game Development / Web Platform",
    status: "Completed",
    summary:
      "AI-powered game development platform integrating intelligent development workflows, a 3D asset marketplace, and collaborative team project management.",
    details:
      "Full-stack creative web platform combining game production workflows, asset discovery, AI-assisted tooling, and team coordination in a unified dashboard.",
    technologies: ["Next.js", "React", "Firebase", "AI Technologies", "Web Architecture"],
    repoName: "gamesmith",
    githubUrl: "https://github.com/krishnaprasanth7102/gamesmith",
    highlights: [
      "Intelligent AI-assisted game development workflow tools",
      "Integrated digital asset marketplace for creators",
      "Collaborative project management powered by Firebase & Next.js",
    ],
    accent: "#73f0ff",
  },
  {
    id: "luck-ex",
    name: "Lock Extension (Luck-Ex)",
    category: "Browser Extension / Productivity",
    status: "Completed",
    summary:
      "Productivity browser extension crafted to curb digital distractions through customizable website access controls and focus timer sessions.",
    details:
      "Lightweight Chrome extension built with JavaScript and extension APIs to help developers and students maintain focus by restricting distracting URLs.",
    technologies: ["JavaScript", "Chrome Extension APIs", "HTML/CSS", "State Persistence"],
    repoName: "Luck-Ex",
    githubUrl: "https://github.com/krishnaprasanth7102/Luck-Ex",
    highlights: [
      "Rule-based website access control to curb digital distractions",
      "Clean popup UI with lightweight browser state persistence",
      "Zero background bloat and instantaneous client-side execution",
    ],
    accent: "#c084fc",
  },
  {
    id: "brain-rot-translator",
    name: "Brain Rot Translator",
    category: "Web Application / NLP Tool",
    status: "Completed",
    summary:
      "Viral web utility and translation tool that converts plain English sentences into modern internet slang and Gen-Z brainrot dialect with instant clipboard copying.",
    details:
      "Interactive single-page application built with modern web tooling featuring real-time translation mappings, dynamic dictionary expansions, and responsive UI.",
    technologies: ["TypeScript", "React", "Tailwind CSS", "Text Processing", "Web APIs"],
    repoName: "brain-rot-translator",
    githubUrl: "https://github.com/krishnaprasanth7102/brain-rot-translator",
    highlights: [
      "Real-time text parser and slang lexicon dictionary mapping",
      "Instant translation with one-click clipboard copy utility",
      "Clean modern UI optimized for rapid mobile and desktop interaction",
    ],
    accent: "#f43f5e",
  },
  {
    id: "friexy",
    name: "Friexy",
    category: "Web Platform / Social App",
    status: "Active / Evolving",
    summary:
      "Social connectivity and interactive networking web platform designed with modern UI components, real-time activity feeds, and sleek user experience.",
    details:
      "Full-stack web application designed for social interaction, community building, and seamless modern web communication.",
    technologies: ["React", "TypeScript", "Node.js", "Tailwind CSS", "RESTful APIs"],
    repoName: "Friexy",
    githubUrl: "https://github.com/krishnaprasanth7102/Friexy",
    highlights: [
      "Interactive social UI components and responsive layout",
      "Modern user experience with real-time profile and feed interactions",
      "Modular scalable frontend architecture with clean state management",
    ],
    accent: "#a855f7",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "mulearn-mentor",
    role: "Blender Mentor",
    organization: "µLearn Foundation",
    period: "Mentorship",
    type: "Mentorship",
    highlights: [
      "Mentoring aspiring 3D artists across modeling, UV mapping, texturing, lighting, and rendering",
      "Teaching practical Blender production workflows",
      "Reviewing student 3D projects and providing actionable technical feedback",
    ],
  },
  {
    id: "mulearn-intern-2",
    role: "Blender Designer Intern",
    organization: "µLearn Foundation",
    period: "May 2024 – August 2024",
    type: "Internship",
    highlights: [
      "Optimized 3D asset creation for production readiness",
      "Clean modeling and topology practices",
      "Materials, lighting, rendering, and reliable on-time delivery",
    ],
    certificateFile: "/pdfs/Krishna%20Prasanth%20S%20-%20Blender%20Designer%20(3).pdf",
  },
  {
    id: "mulearn-intern-1",
    role: "Blender Designer Intern",
    organization: "µLearn Foundation",
    period: "November 2023 – April 2024",
    type: "Internship",
    highlights: [
      "3D modeling and asset creation in Blender",
      "Texturing, material setup, and lighting",
      "Rendering and asset optimization across creative briefs",
    ],
    certificateFile: "/pdfs/Krishna%20Prasanth%20S%20%20-%20Blender%20Designer%20.pdf",
  },
  {
    id: "beyondexams",
    role: "Campus Ambassador & Web Development Intern",
    organization: "BeyondExams",
    period: "February 2023 – March 2023",
    type: "Campus & Tech",
    highlights: [
      "Web development support including building portfolio-driven experiences",
      "Mentoring 15+ students to build their first web-dev project",
      "Student outreach, educational seminars, and team collaboration",
    ],
    certificateFile: "/pdfs/Krishna%20Prasanth_work_ex_letter%20(1).pdf",
  },
];

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    role: "Technical Co-Lead",
    organization: "IEEE",
    focus: "Technical initiative coordination, event execution & student mentorship",
    accent: "#73f0ff",
  },
  {
    role: "Technical Co-Lead",
    organization: "TinkerHub",
    focus: "Hands-on technical workshops, peer learning & maker culture",
    accent: "#ff9248",
  },
  {
    role: "Community Lead",
    organization: "µLearn",
    focus: "Community management, student engagement & collaborative growth",
    accent: "#c084fc",
  },
  {
    role: "Web Lead",
    organization: "µLearn",
    focus: "Web technology initiatives, guidance & project coordination",
    accent: "#22d3ee",
  },
  {
    role: "Mentor & Webmaster",
    organization: "FOSS Club",
    focus: "Open-source mentorship, web stewardship & community events",
    accent: "#ff5cb8",
  },
  {
    role: "Placement Coordinator",
    organization: "Campus Placement Cell",
    focus: "Communication, scheduling, student coordination & time management",
    accent: "#fb923c",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "3d-art",
    title: "3D & Digital Art",
    accent: "#ff5cb8",
    skills: [
      { name: "Blender", tier: "Production" },
      { name: "3D Modeling", tier: "Production" },
      { name: "Low-Poly Modeling", tier: "Production" },
      { name: "Hard-Surface Modeling", tier: "Applied" },
      { name: "High-Poly Modeling", tier: "Applied" },
      { name: "UV Unwrapping", tier: "Applied" },
      { name: "PBR Texturing", tier: "Applied" },
      { name: "Materials & Shaders", tier: "Production" },
      { name: "Lighting & Mood", tier: "Production" },
      { name: "Rendering", tier: "Production" },
      { name: "Environment Art", tier: "Production" },
      { name: "Asset Optimization", tier: "Applied" },
    ],
  },
  {
    id: "gamedev",
    title: "Game Development & AR",
    accent: "#ff9248",
    skills: [
      { name: "Unity Engine", tier: "Applied" },
      { name: "C#", tier: "Applied" },
      { name: "AR Foundation", tier: "Applied" },
      { name: "Asset Integration", tier: "Applied" },
      { name: "Materials & Textures", tier: "Applied" },
      { name: "Basic Game Mechanics", tier: "Applied" },
      { name: "Collision Systems", tier: "Applied" },
      { name: "Landscape & Terrain", tier: "Applied" },
    ],
  },
  {
    id: "webdev",
    title: "Web Development",
    accent: "#73f0ff",
    skills: [
      { name: "JavaScript", tier: "Applied" },
      { name: "React.js", tier: "Applied" },
      { name: "Next.js", tier: "Applied" },
      { name: "React Native", tier: "Exploring" },
      { name: "Node.js", tier: "Exploring" },
      { name: "Firebase", tier: "Applied" },
      { name: "Supabase", tier: "Exploring" },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    accent: "#c084fc",
    skills: [
      { name: "JavaScript", tier: "Applied" },
      { name: "Python", tier: "Applied" },
      { name: "C#", tier: "Applied" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    accent: "#22d3ee",
    skills: [
      { name: "Blender", tier: "Production" },
      { name: "Unity", tier: "Applied" },
      { name: "Git", tier: "Applied" },
      { name: "GitHub", tier: "Applied" },
      { name: "VS Code", tier: "Production" },
      { name: "Android Studio", tier: "Exploring" },
      { name: "Canva", tier: "Applied" },
      { name: "Vercel", tier: "Applied" },
    ],
  },
  {
    id: "people",
    title: "Project & People Skills",
    accent: "#fb923c",
    skills: [
      { name: "Project Coordination", tier: "Production" },
      { name: "Program Coordination", tier: "Applied" },
      { name: "Leadership", tier: "Production" },
      { name: "Mentoring", tier: "Production" },
      { name: "Communication", tier: "Production" },
      { name: "Teamwork", tier: "Production" },
      { name: "Time Management", tier: "Applied" },
      { name: "Problem Solving", tier: "Applied" },
      { name: "Creative Thinking", tier: "Production" },
    ],
  },
];

export const CREDENTIAL_DOCS = [
  {
    title: "Blender Designer Internship (Phase II)",
    issuer: "µLearn Foundation",
    period: "May 1, 2024 – August 31, 2024",
    description:
      "Official internship completion certificate noting strong work ethic, professionalism, expertise, and consistent on-time delivery.",
    file: "/pdfs/Krishna%20Prasanth%20S%20-%20Blender%20Designer%20(3).pdf",
  },
  {
    title: "Blender Designer Internship (Phase I)",
    issuer: "µLearn Foundation",
    period: "November 1, 2023 – April 30, 2024",
    description:
      "Internship certificate recognizing dedication, Blender expertise, and professional adaptability.",
    file: "/pdfs/Krishna%20Prasanth%20S%20%20-%20Blender%20Designer%20.pdf",
  },
  {
    title: "Work Experience Certificate",
    issuer: "BeyondExams",
    period: "February 1, 2023 – March 25, 2023",
    description:
      "Certificate highlighting portfolio website development, mentoring 15+ students on web projects, and leading awareness seminars.",
    file: "/pdfs/Krishna%20Prasanth_work_ex_letter%20(1).pdf",
  },
];

