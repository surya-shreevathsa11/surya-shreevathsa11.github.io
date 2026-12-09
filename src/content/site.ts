// Single source of truth for all public copy. Mirrors docs/CONTENT.md.
// Rules: no phone number, no location. Meen Motors work is described in the
// same detail as the resume (decision 2026-12-09).

export type ProjectStatus =
  | "Shipped"
  | "Deployed"
  | "Personal"
  | "Open source"
  | "Prototype"
  | "Private"
  | "Academic";

export type ProjectGroup = "primary" | "secondary";

export type Project = {
  group: ProjectGroup;
  title: string;
  year?: string;
  org?: string;
  status: ProjectStatus;
  why: string;
  what: string;
  solves?: string;
  stack?: string;
  note?: string;
  link?: { label: string; href: string };
};

export const identity = {
  name: "Surya Shreevathsa K. S.",
  role: "Embedded Systems Engineer",
  email: "suryashreevathsa11@gmail.com",
  linkedin: "https://www.linkedin.com/in/surya-shreevathsa",
  github: "https://github.com/surya-shreevathsa11",
  resumeHref: "/Surya-Shreevathsa-Resume.pdf",
  photo: "/surya-portrait.jpg",
  photoAlt:
    "Portrait of Surya Shreevathsa, smiling, wearing a navy blue blazer over a white shirt",
  languages: "English (fluent), Kannada, Hindi",
  alternateName: "Surya Shreevathsa",
  linkedinHandle: "in/surya-shreevathsa",
  githubHandle: "surya-shreevathsa11",
};

export const availability = "Open to freelance, contract and full-time roles";

// Bump contentUpdated by hand whenever the public content changes. It feeds
// the sitemap lastmod and the ProfilePage dateModified, so it stays honest.
export const siteCreated = "2026-12-03";
export const contentUpdated = "2026-12-09";

export const seo = {
  title: "Surya Shreevathsa | Embedded Engineer & Freelance Developer",
  description:
    "Surya Shreevathsa K. S. is an embedded systems engineer open to freelance, contract and full-time work: firmware, PCBs, vehicle electronics, web and apps.",
  summary:
    "Embedded systems engineer, also building web apps and tools, open to freelance, contract and full-time roles.",
  knowsAbout: [
    "Embedded firmware",
    "C",
    "C++",
    "ESP32",
    "Teensy",
    "PlatformIO",
    "KiCad PCB design",
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "FastAPI",
    "Python",
    "Web development for hospitality businesses",
    "Technical SEO",
  ],
};

export const hero = {
  headline: "Embedded systems, built to work in the real world.",
  sub: "I design the boards and write the firmware for vehicles and devices, from the schematic to a working board in the car.",
};

export const about =
  "Embedded Systems Engineer at Meen Motors, where I own the embedded systems on an electric vehicle prototype: the ECU firmware, the PCBs it runs on, the power system and the harness bring-up. I like work that sits between hardware and software: firmware that has to be safe by default, boards I can hold in my hand, and tools that make hardware easier to test. Alongside that I run Vara, a small studio that builds booking software and websites for hospitality clients, and I publish open-source developer tools.";

export const skills: { group: string; items: string }[] = [
  {
    group: "Firmware",
    items:
      "C and C++ (modular, PlatformIO), Arduino framework, ESP-IDF, Zephyr RTOS, ESP32 and ESP32-S3, Teensy 4.1; hardware watchdog recovery; USB serial protocols; structured telemetry",
  },
  {
    group: "Buses and peripherals",
    items: "UART, I2C, SPI, USB CDC, BLE, Wi-Fi",
  },
  {
    group: "Hardware",
    items:
      "KiCad schematic and PCB design, hand soldering, FreeCAD enclosures, bench bring-up and debugging, BOM and sourcing, power electronics",
  },
  {
    group: "Tooling",
    items: "Git, Docker, Linux (Ubuntu), Python serial and flashing tools",
  },
  {
    group: "Web and apps",
    items:
      "Python, TypeScript and JavaScript, React, Node and Express, MongoDB, FastAPI, Next.js",
  },
];

export const experience: {
  title: string;
  org: string;
  dates: string;
  sub?: string;
  points: string[];
}[] = [
  {
    title: "Embedded Systems Engineer",
    org: "Meen Motors",
    dates: "Oct 2025 to present",
    sub: "Embedded Systems Intern, Jun 2025 to Oct 2025",
    points: [
      "Own the embedded systems on the company EV prototype (from June 2025): vehicle ECU firmware, companion MCU work, PCB design, sensing and PSU boards, steering controls, harness bring-up and hardware docs.",
      "Own the full hardware lifecycle on the vehicle: schematic and KiCad layout, fab house orders, hand soldering, bench bring-up and in-car debugging.",
      "Coordinate power, control and body electronics with mechanical packaging and software so harnesses and board spins stay aligned.",
      "Also support Meen Labs, the product design studio: FreeCAD enclosures that fit real PCBs and hardware, and electronics and embedded help on studio projects.",
    ],
  },
  {
    title: "Freelance Software Engineer and Founder",
    org: "Vara",
    dates: "Jan 2026 to present",
    points: [
      "Founded Vara, a studio for hospitality clients: requirements through launch, SEO and websites.",
      "Built Varalabs, a booking platform (React, Express, MongoDB, Razorpay, Google sign-in) with a live API and several property websites on top of it.",
    ],
  },
  {
    title: "Intern",
    org: "Hindustan Aeronautics Limited (HAL)",
    dates: "Oct 2023 to Nov 2023",
    points: [
      "Observed line-replaceable-unit testing and cockpit avionics validation procedures in a defence manufacturing environment.",
    ],
  },
];

export const projectGroups = {
  primary: {
    title: "Embedded systems",
    intro: "Vehicle electronics, firmware and boards.",
  },
  secondary: {
    title: "Web and apps",
    intro: "Websites, apps and developer tools.",
  },
} as const;

// Order here is the order on the page.
export const projects: Project[] = [
  {
    group: "primary",
    title: "Meen Vel ECU",
    year: "2025 to 2026",
    org: "Meen Motors",
    status: "Prototype",
    why: "The prototype needed one dependable controller that decides when the car may be driven and keeps its lights and state consistent.",
    what: "The main vehicle ECU firmware, written in C++ on a Teensy 4.1 with PlatformIO. It handles the RFID lock, owner presence, a three-factor start and fail-closed propulsion gating, plus charge-state logic, battery state of charge from the ADC, lighting control, steering input over USB, watchdog recovery and NDJSON telemetry.",
    solves: "Unauthorised starts and unsafe drive-power states.",
    stack: "C++, PlatformIO, Teensy 4.1, USB serial, NDJSON",
  },
  {
    group: "primary",
    title: "Meen Vel companion firmware and in-car agent",
    year: "2025 to 2026",
    org: "Meen Motors",
    status: "Prototype",
    why: "The instrument cluster, owner presence and the in-car computer all had to reach the ECU through one controlled path.",
    what: "ESP32-S3 firmware in ESP-IDF for BLE owner presence, a servo-driven speedometer needle, MCP23017 cluster telltales, remote PC wake and OTA updates, talking to the ECU over a framed UART command link. A Python serial agent on the in-car Linux host is the only link to the ECU for telemetry, commands and fob sync, and feeds the telemetry API, backend services and the HUD display.",
    stack: "ESP32-S3, ESP-IDF, BLE, UART, Python, Linux",
  },
  {
    group: "primary",
    title: "Meen Vel dual-battery powertrain",
    year: "2025 to 2026",
    org: "Meen Motors",
    status: "Prototype",
    why: "A 48 V traction pack and a 12 V auxiliary battery have to share one vehicle safely, including while it charges.",
    what: "Defined how the two batteries share the vehicle: the main pack feeds the motor controller through the TSD and relays, and the auxiliary battery feeds the low-voltage loads and the always-on ECU. Designed the 48 V to 13.8 V DC/DC charging path with XHM603 charge control and a relay, added pack and charging current sense into the Teensy, and documented the HV and LV schematics used for the wiring. Brought up the VESC motor controller on the frame with copper-lug HV interconnects and drive-mode start testing.",
    solves:
      "Drive power staying off while the vehicle charges, and the auxiliary battery staying topped up.",
    stack: "48 V, 12 V, DC/DC, relays, current sense, VESC",
  },
  {
    group: "primary",
    title: "Meen Vel ECU hardware, sense board and buck PSU",
    year: "2025 to 2026",
    org: "Meen Motors",
    status: "Prototype",
    why: "The prototype needed purpose-built boards in place of a bench wiring setup.",
    what: "Took the vehicle ECU from block diagram to KiCad PCB, fab, hand solder and a PETG enclosure: always-on VIN, a 13-channel MOSFET gate-drive matrix, level shifting, a BLE footprint and the harness connectors. Also designed a Hall and MCP6021 pack sense board, a fused 48 V to 15 V and 5 V buck that powers the sense rails separately from the ECU, and left and right steering-wheel HMI boards that talk to the ECU over I2C.",
    stack: "KiCad, MOSFET gate drive, MCP6021, MCP23017, I2C, PETG enclosure",
  },
  {
    group: "primary",
    title: "PlanOS-Z",
    year: "2026",
    status: "Prototype",
    why: "Devices that run jobs sent from outside should refuse unsafe or impossible work before anything happens.",
    what: "A job-pack runtime in C on Zephyr RTOS (ESP32 target) with a Python host tool that checks multi-step jobs and accepts or rejects them before anything runs. The device rechecks timing, resource and permission rules itself, runs accepted jobs as a DAG with watchdogs, and writes NDJSON traces that can be replayed and verified.",
    stack: "C, Zephyr RTOS, ESP32, Python",
    note: "114 host tests and simulator CI; ESP32 cross-builds. Not yet flashed on hardware.",
  },
  {
    group: "primary",
    title: "Electric go-kart design",
    year: "2025",
    status: "Academic",
    why: "A college team needed a safe electric drivetrain for a go-kart.",
    what: "Designed a custom 17s13p lithium-ion battery pack and the full high-voltage and low-voltage architecture, with AIR, TSAL and RDS interlocks so high voltage only comes on after the low-voltage side is live. Validated performance in OptimumLap; the prototype was built and driven.",
    stack: "Lithium-ion pack, HV and LV design, interlocks, OptimumLap",
    link: {
      label: "Project report",
      href: "https://drive.google.com/file/d/1vRq0u3y2hUcZshZusirmt7LnI9WqUb_P/view?usp=drivesdk",
    },
  },
  {
    group: "secondary",
    title: "CloGem",
    year: "2026",
    status: "Open source",
    why: "Single-model coding assistants miss mistakes; a draft then review then improve loop catches more.",
    what: "An open-source multi-agent coding CLI with a draft, review and improve loop. It orchestrates Codex and Gemini through CLI and SDK backends, searches the repo with LanceDB and Ctags for cross-file symbols, and validates changes with Docker-based test and lint runs. Written in Python and published on npm.",
    stack: "Python, npm, Docker, LanceDB, Ctags",
    link: {
      label: "View on GitHub",
      href: "https://github.com/surya-shreevathsa11/CloGem",
    },
  },
  {
    group: "secondary",
    title: "Varalabs booking platform",
    year: "2026",
    status: "Shipped",
    why: "Small hospitality businesses needed online booking and payments without building separate software each time.",
    what: "A multi-property platform with guest and admin dashboards, a manager panel, online payments, sign-in, image and email services, and a shared API behind several live property sites.",
    stack: "React, Express, MongoDB, Razorpay, Google OAuth, Cloudinary",
  },
  {
    group: "secondary",
    title: "ClipGem",
    status: "Personal",
    why: "Short videos should be editable by describing the change.",
    what: "A command-line tool that generates and edits videos of up to 60 seconds from text, URLs, images or a local project, using Hyperframes for motion graphics and FFmpeg for instruction-driven edits.",
    stack: "Python, Hyperframes, FFmpeg, Gemini",
  },
  {
    group: "secondary",
    title: "Pixii Market Intel",
    status: "Deployed",
    why: "Sellers need a quick view of competitors without manual research.",
    what: "An Amazon market-intelligence app that estimates monthly revenue from Best Sellers pages, benchmarks a product against competitors and mines reviews for buyer signals, using ScraperAPI for data and Claude for the write-up. FastAPI and Next.js, deployed on Render and Vercel.",
    stack: "FastAPI, Next.js, Claude, ScraperAPI",
  },
];

export const education = [
  {
    title: "B.E. in Electrical and Electronics Engineering",
    org: "The National Institute of Engineering",
    dates: "2021 to 2025",
    note: "Coursework: power electronics, electrical machines, analog and digital electronics, circuits, embedded systems.",
  },
  {
    title: "Class XII (CBSE)",
    org: "Jawahar Navodaya Vidyalaya",
    dates: "2020 to 2021",
  },
];

export const certifications = [
  {
    name: "Embedded Systems Certification Course: Embedded C, 8051, Arduino and Simulation",
    by: "ASDC (DIY Guru)",
    year: "2026",
  },
  {
    name: "Electric Vehicle Essentials 1 and 2",
    by: "ASDC (DIY Guru)",
    year: "2025",
  },
  {
    name: "Electronics and Circuit Design for EV Application",
    by: "ASDC (DIY Guru)",
    year: "2025",
  },
  {
    name: "Introduction to the Internet of Things and Embedded Systems",
    by: "UC Irvine (Coursera)",
    year: "2024",
  },
  {
    name: "Sensor and Sensor Circuit",
    by: "University of Colorado Boulder (Coursera)",
    year: "2023",
  },
];

export const certificateFolder =
  "https://drive.google.com/drive/folders/1eZOGDbgj73Gw2qK7si1yB_-wnQ-SUk27";

export const volunteering = {
  title: "Volunteer",
  org: "Clean Fuels 2022 International Conclave (CREST, NIE)",
  dates: "Sep 2022 to Nov 2022",
  note: "Guest registrations, logistics and clean-fuels awareness sessions.",
};

export const moreWork = {
  text: "More work on GitHub",
  href: "https://github.com/surya-shreevathsa11",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export type Service = {
  id: string;
  group: "primary" | "secondary";
  title: string;
  description: string;
  tags: string;
};

// What Surya offers as freelance / contract work. Each item is backed by
// experience in docs/CONTENT.md (Vara, Varalabs, Meen Motors, personal projects).
export const services: Service[] = [
  {
    id: "firmware",
    group: "primary",
    title: "Embedded firmware",
    description:
      "C and C++ firmware for ESP32 and Teensy boards: UART, I2C, SPI and BLE interfaces, USB serial protocols, watchdog recovery and over-the-air updates.",
    tags: "C++, PlatformIO, ESP-IDF, Zephyr, UART, I2C, SPI, BLE",
  },
  {
    id: "pcb",
    group: "primary",
    title: "Custom PCB design, enclosures and hardware prototyping",
    description:
      "Schematic and board layout in KiCad for prototypes and small runs, with fabrication, hand assembly, parametric FreeCAD enclosures printed in PETG, and bench bring-up.",
    tags: "KiCad, FreeCAD enclosures, hand soldering, bench debugging",
  },
  {
    id: "hospitality-web",
    group: "secondary",
    title: "Websites and booking software for hospitality and small businesses",
    description:
      "From requirements to launch: a marketing website, or a booking platform with guest and admin dashboards and online payments. This is the work I do through Vara.",
    tags: "React, Express, MongoDB, Razorpay, Google sign-in",
  },
  {
    id: "fullstack",
    group: "secondary",
    title: "Full-stack web apps",
    description:
      "Web apps built end to end, with a React or Next.js front end and a Node, Express or FastAPI back end.",
    tags: "React, Next.js, Node, Express, FastAPI, MongoDB",
  },
  {
    id: "dev-tools",
    group: "secondary",
    title: "Developer tools and automation",
    description:
      "Command-line tools and automation that save repeated work, like CloGem and ClipGem.",
    tags: "Python, TypeScript, Docker, Git",
  },
  {
    id: "seo",
    group: "secondary",
    title: "Technical SEO basics for websites I build",
    description: "Metadata, sitemap, structured data and clean page structure.",
    tags: "Metadata, structured data, sitemaps",
  },
];

export const servicesIntro =
  "I am open to freelance and contract projects, and to full-time roles. Here is what I can help with.";

export type Faq = { q: string; a: string };

// Rendered visibly AND emitted as FAQPage JSON-LD from this single array.
export const faq: Faq[] = [
  {
    q: "Are you available for freelance work?",
    a: "Yes. I am open to freelance, contract and full-time roles. Email is the best way to reach me.",
  },
  {
    q: "What kinds of freelance projects do you take on?",
    a: "Embedded firmware and custom PCB design, plus websites and booking software for hospitality and small businesses, full-stack web apps, developer tools and automation, and technical SEO basics for websites I build.",
  },
  {
    q: "Can you build a booking website with online payments?",
    a: "Yes. I built Varalabs, a booking platform with guest and admin dashboards, online payments and sign-in, and several property websites run on it.",
  },
  {
    q: "Do you work on both hardware and software?",
    a: "Yes. On the hardware side: ECU firmware, KiCad boards, bring-up and testing. On the web side: web apps, booking software and developer tools.",
  },
  {
    q: "Can you share details of your Meen Motors vehicle work?",
    a: "Yes. The Projects section covers the ECU firmware, the companion firmware and in-car agent, the dual-battery power system and the ECU hardware. Email me for anything deeper.",
  },
  {
    q: "How can I contact you?",
    a: "Email suryashreevathsa11@gmail.com, or message me on LinkedIn (linkedin.com/in/surya-shreevathsa). My code is on GitHub (github.com/surya-shreevathsa11).",
  },
];

// ---- Redesign content (layout modelled on a split-hero portfolio) ----
// Every claim below is drawn from the content above; keep it that way.

export const portrait = {
  src: "/surya-illustration.webp",
  width: 838,
  height: 1056,
  alt: "Flat illustration of Surya Shreevathsa, smiling, in a cream crew-neck sweater",
};

export const heroPanel = {
  traits: [
    "Firmware and embedded systems",
    "KiCad PCB design and bring-up",
    "Web and apps when a project needs them",
  ],
  proof: "Embedded engineer at Meen Motors · Founder of Vara",
  availabilityNote: "Freelance · contract · full-time",
};

export const statement = {
  lines: ["Boards, firmware and", "the vehicles they run in."],
  dim: "That's my work.",
};

export const platforms: { name: string; kind: string; embedded: boolean }[] = [
  { name: "ESP32", kind: "mcu", embedded: true },
  { name: "Teensy", kind: "mcu", embedded: true },
  { name: "Zephyr", kind: "rtos", embedded: true },
  { name: "PlatformIO", kind: "firmware", embedded: true },
  { name: "KiCad", kind: "pcb", embedded: true },
  { name: "Python", kind: "tools", embedded: false },
  { name: "React", kind: "web", embedded: false },
  { name: "Next.js", kind: "web", embedded: false },
  { name: "FastAPI", kind: "api", embedded: false },
];

export const pillars = [
  {
    title: "What I do",
    text: "Firmware for ESP32 and Teensy boards, KiCad circuit boards from schematic to bring-up, and vehicle electronics. I also build web apps, booking software and developer tools.",
  },
  {
    title: "Who it's for",
    text: "Hardware teams that need firmware and board bring-up, and hospitality and small businesses that need a website or a booking system.",
  },
  {
    title: "What you get",
    text: "One person from requirements to launch, with documentation kept current so the next build starts from facts.",
  },
];

// Short names for the big service list, keyed by services[].id
export const serviceShort: Record<string, string> = {
  firmware: "Firmware",
  pcb: "PCB & enclosures",
  "hospitality-web": "Web & booking",
  fullstack: "Full-stack apps",
  "dev-tools": "Dev tools",
  seo: "Technical SEO",
};

export type CardImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  // "cover" fills the frame (photos); "contain" keeps a finished composition whole
  fit?: "cover" | "contain";
  position?: string;
  bg?: string;
  credit?: string;
};

const DARK = "#1b1a18";

const CARDS = {
  ecu: {
    src: "/work/pcb-ecu.webp",
    alt: "KiCad 3D render of the Meen Vel ECU board: a Teensy 4.1, a row of MOSFETs, and connectors along the edges",
    width: 1560,
    height: 1080,
    fit: "contain",
    bg: DARK,
    credit: "KiCad render of the ECU board",
  },
  buck: {
    src: "/work/pcb-buck.webp",
    alt: "KiCad 3D render of the 48 V to 15 V and 5 V buck converter board with inductors, capacitors, a regulator and green terminal blocks",
    width: 1560,
    height: 1080,
    fit: "contain",
    bg: DARK,
    credit: "KiCad render of the buck board",
  },
  hvlv: {
    src: "/work/hvlv-fragment.webp",
    alt: "A fragment of the HV and LV integration schematic: the main battery, the copper buses, the DC-DC converter and the current sensing into the Teensy, fading out at the edges",
    width: 1560,
    height: 1080,
    fit: "contain",
    bg: DARK,
    credit: "Detail of the HV and LV schematic",
  },
  enclEcu: {
    src: "/work/enclosure-meen-ecu.webp",
    alt: "Render of the Meen Vel ECU enclosure: a wide, low two-part case with an orange lid that has two raised terminal windows",
    width: 1300,
    height: 900,
    fit: "contain",
    bg: DARK,
  },
  enclBuck: {
    src: "/work/enclosure-buck-psu.webp",
    alt: "Render of the buck PSU enclosure: a compact case with an orange lid and rounded corners, with a wire gallery in the side wall",
    width: 1300,
    height: 900,
    fit: "contain",
    bg: DARK,
  },
  enclSense: {
    src: "/work/enclosure-cc-ocv.webp",
    alt: "Render of the current and voltage sense board enclosure: a small square case with an orange flat lid and a wire port in one wall",
    width: 1300,
    height: 900,
    fit: "contain",
    bg: DARK,
  },
  encl300: {
    src: "/work/enclosure-300w-buck.webp",
    alt: "Render of the 300 W buck module enclosure: an orange lid with slit vents over a base with vent slots in the long wall",
    width: 1300,
    height: 900,
    fit: "contain",
    bg: DARK,
  },
  enclRiden: {
    src: "/work/enclosure-riden-buck.webp",
    alt: "Render of the RIDEN XL7015 enclosure: an orange lid with a honeycomb vent pattern on a snap-fit base",
    width: 1300,
    height: 900,
    fit: "contain",
    bg: DARK,
  },
  companion: {
    src: "/work/companion-system.webp",
    alt: "System diagram: an owner phone and the meen-hud app feed the ESP32-S3 companion firmware over BLE and Wi-Fi; it drives the speedometer servo and cluster telltales and talks to the Teensy 4.1 ECU over a UART link; the ECU connects over USB serial to the in-car ecu-agent, which syncs with the meen-backend API and a TimescaleDB that the meen-webserver API reads",
    width: 1560,
    height: 1080,
    fit: "contain",
    bg: DARK,
  },
  goKart: {
    src: "/work/go-kart.webp",
    alt: "A caged off-road kart with a helmeted driver climbing over a log during a run, with spectators behind",
    width: 1100,
    height: 1100,
    fit: "cover",
    position: "50% 55%",
    credit: "Photo: saenieks.netlify.app",
  },
  planos: {
    src: "/work/planos-z-terminal.webp",
    alt: "A terminal running planoszc check: one mission accepted with its per-step timing table, and one rejected because its worst case, 2594 ms, exceeds the 2000 ms deadline",
    width: 1560,
    height: 1080,
    fit: "contain",
    bg: DARK,
  },
  clogem: {
    src: "/work/clogem-terminal.webp",
    alt: "A terminal showing the clogem help screen with its run, resume, setup and key commands",
    width: 1560,
    height: 1080,
    fit: "contain",
    bg: DARK,
  },
  varalabs: {
    src: "/work/varalabs-manager-panel.webp",
    alt: "The Varalabs manager panel on three phone screens: changing a room price, accepting a booking, and a monthly revenue chart",
    width: 1560,
    height: 1080,
    fit: "contain",
    bg: DARK,
  },
  clipgem: {
    src: "/work/clipgem-terminal.webp",
    alt: "A terminal showing the clipgem help screen and example commands for generating and editing short videos",
    width: 1560,
    height: 1080,
    fit: "contain",
    bg: DARK,
  },
  pixii: {
    src: "/work/pixii-market-intel.webp",
    alt: "The Pixii Market Intel home screen in a dark theme, with its Market size snapshot and Competitive diagnostics tools",
    width: 1560,
    height: 1080,
    fit: "contain",
    bg: DARK,
  },
} satisfies Record<string, CardImage>;

// Visual treatment and the one big number shown on each project card.
// Only numbers stated elsewhere in this file are used.
export const projectExtras: Record<
  string,
  {
    theme: "light" | "dark" | "sand";
    stat?: { value: string; label: string };
    image?: CardImage;
  }
> = {
  "Meen Vel ECU": {
    theme: "dark",
    image: CARDS.ecu,
    stat: { value: "3", label: "factors needed to start the car" },
  },
  "Meen Vel companion firmware and in-car agent": {
    theme: "sand",
    image: CARDS.companion,
    stat: { value: "1", label: "agent as the only link to the ECU" },
  },
  "Meen Vel dual-battery powertrain": {
    theme: "dark",
    image: CARDS.hvlv,
    stat: {
      value: "13.8 V",
      label: "DC/DC charging path for the 12 V battery",
    },
  },
  "Meen Vel ECU hardware, sense board and buck PSU": {
    theme: "light",
    image: CARDS.buck,
    stat: { value: "13", label: "MOSFET gate-drive channels" },
  },
  "PlanOS-Z": {
    theme: "light",
    image: CARDS.planos,
    stat: { value: "114", label: "host tests, with simulator CI" },
  },
  "Electric go-kart design": {
    theme: "dark",
    image: CARDS.goKart,
    stat: { value: "17s13p", label: "custom lithium-ion pack" },
  },
  CloGem: {
    theme: "dark",
    image: CARDS.clogem,
    stat: { value: "3", label: "stages: draft, review, improve" },
  },
  "Varalabs booking platform": {
    theme: "light",
    image: CARDS.varalabs,
    stat: { value: "2026", label: "shipped, with live property sites" },
  },
  ClipGem: {
    theme: "sand",
    image: CARDS.clipgem,
    stat: { value: "60s", label: "videos, edited by instruction" },
  },
  "Pixii Market Intel": {
    theme: "light",
    image: CARDS.pixii,
  },
};

// Parametric FreeCAD enclosures, printed in PETG. Facts come from each design's
// README; sizes are the outer bounding box of the exported parts.
export type Enclosure = {
  title: string;
  what: string;
  size: string;
  tags: string;
  image: CardImage;
};

export const enclosureGroup = {
  title: "Enclosures",
  intro: "Designed in FreeCAD around the real boards, printed in PETG.",
};

export const enclosures: Enclosure[] = [
  {
    title: "Meen Vel ECU enclosure",
    what: "A two-part case for the Teensy 4.1 ECU board. It bolts to a panel and keeps every screw terminal reachable with the lid on. I modelled it with the full KiCad board assembly and two 12 V 3010 fans, one for Teensy intake and one for MOSFET exhaust, to check clearances before printing.",
    size: "203 × 147 × 68 mm",
    tags: "FreeCAD, PETG, KiCad assembly",
    image: CARDS.enclEcu,
  },
  {
    title: "Buck PSU enclosure",
    what: "For the 48 V to 15 V and 5 V sensing-board PSU. The board sits on four printed M3 bosses, the pack and 5 V wires leave through wall galleries with the lid on, and the two rail LEDs show through the lid.",
    size: "86 × 88 × 39 mm",
    tags: "FreeCAD, PETG",
    image: CARDS.enclBuck,
  },
  {
    title: "Current and voltage sense board enclosure",
    what: "For the battery sense board that feeds the Teensy. The board sits on printed bosses, one wall port opens at the screw terminal, and flush M4 tabs mount it to a panel under a flat M3 lid.",
    size: "63 × 59 × 29 mm",
    tags: "FreeCAD, PETG",
    image: CARDS.enclSense,
  },
  {
    title: "300 W 20 A buck module enclosure",
    what: "For a step-down module with twin finned heatsinks, modelled from the vendor STEP. Printed standoffs hold it, rounded wire ports sit in front of each screw terminal, and slit arrays in the lid and long walls pass air over the heatsinks.",
    size: "71 × 67 × 41 mm",
    tags: "FreeCAD, PETG",
    image: CARDS.encl300,
  },
  {
    title: "RIDEN XL7015 module enclosure",
    what: "A snap-fit case for a module with no mounting holes: the board rests on two printed rails and four cantilever hooks click over its top edge. A honeycomb vent lid keeps the Vout trimmer reachable through one cell.",
    size: "68 × 51 × 27 mm",
    tags: "FreeCAD, PETG",
    image: CARDS.enclRiden,
  },
];

// Preview image for each service in the services list
export const serviceImages: Record<string, CardImage> = {
  firmware: CARDS.ecu,
  pcb: CARDS.buck,
  "hospitality-web": CARDS.varalabs,
  fullstack: CARDS.pixii,
  "dev-tools": CARDS.clogem,
  seo: CARDS.varalabs,
};

export const processSteps = [
  {
    step: "Step 1",
    title: "Requirements",
    text: "What it must do, what it must never do, and how we will know it works, written down first.",
  },
  {
    step: "Step 2",
    title: "Design",
    text: "Schematics, firmware structure or screens, reviewed with you before anything is built.",
  },
  {
    step: "Step 3",
    title: "Build",
    text: "Boards, firmware or web apps, built in small pieces and tested on the bench or in the browser as they grow.",
  },
  {
    step: "Step 4",
    title: "Launch & support",
    text: "A calm handover with documentation kept current, so the next build starts from facts.",
  },
];

export const aboutStatement = {
  lead: "I'm Surya.",
  lines: ["I design boards and", "write the firmware on them."],
};

export const tools = [
  "C / C++",
  "Teensy 4.1",
  "ESP32-S3",
  "PlatformIO",
  "ESP-IDF",
  "Zephyr",
  "KiCad",
  "FreeCAD",
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "Node / Express",
  "MongoDB",
  "FastAPI",
  "Docker",
  "Linux",
];
