// Single source of truth for all public copy. Mirrors docs/CONTENT.md.
// Rules: no phone number, no location, Meen Motors entries are purpose-only.

export type ProjectStatus =
  | "Shipped"
  | "Deployed"
  | "Personal"
  | "Open source"
  | "Prototype"
  | "Private"
  | "Academic";

export type Project = {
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
  role: "Embedded Systems Engineer and Software Developer",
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
export const contentUpdated = "2026-12-03";

export const seo = {
  title: "Surya Shreevathsa | Embedded Engineer & Freelance Developer",
  description:
    "Surya Shreevathsa K. S. is an embedded systems engineer and full-stack developer open to freelance, contract and full-time work: firmware, web apps, PCBs.",
  summary:
    "Embedded systems engineer and software developer, open to freelance, contract and full-time roles.",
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
  headline: "Embedded systems and software, built to work in the real world.",
  sub: "I write firmware for vehicles and devices, build web software for hospitality businesses, and I can take a hardware idea from schematic to a working board.",
};

export const about =
  "Embedded Systems Engineer at Meen Motors, where I own the electronics and firmware for an electric vehicle prototype. I like work that sits between hardware and software: firmware that has to be safe by default, tools that make hardware easier to test, and the occasional circuit board when a project needs one. Outside that, I run Vara, a small studio that builds booking software and websites for hospitality clients, and I publish open-source developer tools.";

export const skills: { group: string; items: string }[] = [
  {
    group: "Firmware",
    items:
      "C and C++ (modular, PlatformIO), Arduino framework, ESP-IDF, ESP32 and ESP32-S3, Teensy; hardware watchdog recovery; USB serial protocols; structured telemetry",
  },
  {
    group: "Buses and peripherals",
    items: "UART, I2C, SPI, USB CDC, BLE",
  },
  {
    group: "Software",
    items:
      "Python, TypeScript and JavaScript, React, Node and Express, MongoDB, FastAPI, Next.js",
  },
  {
    group: "Tooling",
    items: "Git, Docker, Linux (Ubuntu), Python serial and flashing tools",
  },
  {
    group: "Hardware (supporting)",
    items:
      "KiCad schematic and PCB design, hand soldering, FreeCAD enclosures, bench bring-up and debugging, BOM and sourcing",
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
      "Own the electronics and firmware for the Meen Vel retro EV prototype, from May 2026 as the sole electronics owner.",
      "Write the vehicle controller firmware and the supporting tools that connect the vehicle to an in-car computer.",
      "Take boards from design through fabrication, assembly and in-vehicle testing; keep documentation current so the next build starts from facts.",
      "Work with product, software and mechanical teammates so electronics, mounts and enclosures stay aligned.",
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

export const projects: Project[] = [
  {
    title: "Varalabs booking platform",
    year: "2026",
    status: "Shipped",
    why: "Small hospitality businesses needed online booking and payments without building separate software each time.",
    what: "A multi-property platform with guest and admin dashboards, online payments, sign-in, image and email services, and a shared API behind several live property sites.",
    stack: "React, Express, MongoDB, Razorpay, Google OAuth, Cloudinary",
  },
  {
    title: "CloGem",
    year: "2026",
    status: "Open source",
    why: "Single-model coding assistants miss mistakes; a draft then review then improve loop catches more.",
    what: "A multi-agent coding CLI with a draft, review and improve loop, retrieval over code symbols for cross-file context, and Docker-based test and lint validation.",
    link: {
      label: "View on GitHub",
      href: "https://github.com/surya-shreevathsa11/CloGem",
    },
  },
  {
    title: "PlanOS-Z",
    status: "Prototype",
    why: "Devices that run jobs sent from outside should refuse unsafe or impossible work before anything happens.",
    what: "A runtime in C on Zephyr (ESP32 target) with a Python toolchain. The device re-checks timing, resource and permission rules itself, rejects bad job packs up front, and records a trace that can be replayed and verified.",
    note: "114 host tests and simulator CI; ESP32 cross-builds. Not yet flashed on hardware.",
  },
  {
    title: "ClipGem",
    status: "Personal",
    why: "Short videos should be editable by describing the change.",
    what: "A command-line tool that generates and edits videos of up to 60 seconds from natural-language instructions, using Hyperframes and FFmpeg.",
  },
  {
    title: "Pixii Market Intel",
    status: "Deployed",
    why: "Sellers need a quick view of competitors without manual research.",
    what: "A FastAPI and Next.js app that gathers competitor data and turns it into a written analysis; deployed on Render and Vercel.",
  },
  {
    title: "Meen Vel vehicle controller firmware",
    org: "Meen Motors",
    status: "Private",
    why: "The prototype needed one dependable controller that decides when the car may be driven and keeps its lights and state consistent.",
    what: "Firmware that makes sure only an authorised owner can start the vehicle, keeps drive power off whenever conditions are unsafe, runs the vehicle's lighting, and reports vehicle state to an in-car computer.",
    solves: "Unauthorised starts and unsafe drive-power states.",
  },
  {
    title: "Meen Vel in-car telemetry link",
    org: "Meen Motors",
    status: "Private",
    why: "Vehicle data needs to reach the in-car computer for logging and display.",
    what: "A service that connects the in-car computer to the vehicle controller for logging and display.",
    note: "Not yet deployed on the vehicle.",
  },
  {
    title: "Meen Vel electronics",
    org: "Meen Motors",
    status: "Private",
    why: "The prototype needed purpose-built boards in place of a bench wiring setup.",
    what: "Custom boards for the vehicle, designed in KiCad, fabricated, hand-assembled and fitted with 3D-printed enclosures.",
    note: "Full wiring of the vehicle harness is still in progress.",
  },
  {
    title: "Electric go-kart design",
    year: "2025",
    status: "Academic",
    why: "A college team needed a safe electric drivetrain for a go-kart.",
    what: "Designed a custom battery pack and the high-voltage and low-voltage layout with safety interlocks so high voltage only comes on after the low-voltage side is live; validated performance in simulation; the prototype was built and driven.",
    link: {
      label: "Project report",
      href: "https://drive.google.com/file/d/1vRq0u3y2hUcZshZusirmt7LnI9WqUb_P/view?usp=drivesdk",
    },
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
  { name: "Electric Vehicle Essentials 1 and 2", by: "ASDC (DIY Guru)", year: "2025" },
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
  title: string;
  description: string;
  tags: string;
};

// What Surya offers as freelance / contract work. Each item is backed by
// experience in docs/CONTENT.md (Vara, Varalabs, Meen Motors, personal projects).
export const services: Service[] = [
  {
    id: "hospitality-web",
    title: "Websites and booking software for hospitality and small businesses",
    description:
      "From requirements to launch: a marketing website, or a booking platform with guest and admin dashboards and online payments. This is the work I do through Vara.",
    tags: "React, Express, MongoDB, Razorpay, Google sign-in",
  },
  {
    id: "fullstack",
    title: "Full-stack web apps",
    description:
      "Web apps built end to end, with a React or Next.js front end and a Node, Express or FastAPI back end.",
    tags: "React, Next.js, Node, Express, FastAPI, MongoDB",
  },
  {
    id: "firmware",
    title: "Embedded firmware",
    description:
      "C++ firmware for ESP32 and Teensy boards: UART, I2C, SPI and BLE interfaces, USB serial protocols and watchdog recovery.",
    tags: "C++, PlatformIO, ESP-IDF, UART, I2C, SPI, BLE",
  },
  {
    id: "pcb",
    title: "Custom PCB design and hardware prototyping",
    description:
      "Schematic and board layout in KiCad for prototypes and small runs, with fabrication, hand assembly, 3D-printed enclosures and bench bring-up.",
    tags: "KiCad, hand soldering, FreeCAD enclosures, bench debugging",
  },
  {
    id: "dev-tools",
    title: "Developer tools and automation",
    description:
      "Command-line tools and automation that save repeated work, like CloGem and ClipGem.",
    tags: "Python, TypeScript, Docker, Git",
  },
  {
    id: "seo",
    title: "Technical SEO basics for websites I build",
    description:
      "Metadata, sitemap, structured data and clean page structure.",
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
    a: "Websites and booking software for hospitality and small businesses, full-stack web apps, embedded firmware, custom PCB design and prototyping, developer tools and automation, and technical SEO basics for websites I build.",
  },
  {
    q: "Can you build a booking website with online payments?",
    a: "Yes. I built Varalabs, a booking platform with guest and admin dashboards, online payments and sign-in, and several property websites run on it.",
  },
  {
    q: "Do you work on both hardware and software?",
    a: "Yes. My main work is firmware and software. I also design circuit boards in KiCad and handle fabrication, assembly and testing when a project needs hardware.",
  },
  {
    q: "Can you share details of your Meen Motors vehicle work?",
    a: "Only at a high level. I can explain why each part was built and what it solves. How it was built is confidential.",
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
  depth: "/surya-portrait-depth.png",
  width: 838,
  height: 1056,
  alt: "Flat illustration of Surya Shreevathsa, smiling, in a cream crew-neck sweater; it turns to follow your cursor",
};

export const heroPanel = {
  // rendered as: Hi, I'm <em>Surya</em>. I build <em>firmware and software</em> that works in the real world.
  traits: [
    "Firmware that is safe by default",
    "Web apps from requirements to launch",
    "Schematic to a working board",
  ],
  proof: "Embedded engineer at Meen Motors · Founder of Vara",
  availabilityNote: "Freelance · contract · full-time",
};

export const statement = {
  lines: ["Most products break where", "hardware meets software."],
  dim: "That's where I work.",
};

export const platforms: { name: string; kind: string }[] = [
  { name: "ESP32", kind: "fw" },
  { name: "Teensy", kind: "fw" },
  { name: "Zephyr", kind: "rtos" },
  { name: "KiCad", kind: "pcb" },
  { name: "React", kind: "web" },
  { name: "Next.js", kind: "web" },
  { name: "Node", kind: "api" },
  { name: "FastAPI", kind: "api" },
  { name: "Python", kind: "tools" },
];

export const pillars = [
  {
    title: "What I do",
    text: "Firmware for ESP32 and Teensy boards, full-stack web apps and booking software, and KiCad circuit boards when a project needs hardware.",
  },
  {
    title: "Who it's for",
    text: "Hardware teams that need firmware and bring-up help, and hospitality and small businesses that need a website or a booking system.",
  },
  {
    title: "What you get",
    text: "One person from requirements to launch, with documentation kept current so the next build starts from facts.",
  },
];

// Short names for the big service list, keyed by services[].id
export const serviceShort: Record<string, string> = {
  "hospitality-web": "Web & booking",
  fullstack: "Full-stack apps",
  firmware: "Firmware",
  pcb: "PCB design",
  "dev-tools": "Dev tools",
  seo: "Technical SEO",
};

// Visual treatment and the one big number shown on each project card.
// Only numbers stated elsewhere in this file are used.
export const projectExtras: Record<
  string,
  {
    visual: "browser" | "terminal" | "board" | "video" | "chart" | "car";
    theme: "light" | "dark" | "sand";
    stat?: { value: string; label: string };
  }
> = {
  "Varalabs booking platform": {
    visual: "browser",
    theme: "light",
    stat: { value: "2026", label: "shipped, with live property sites" },
  },
  CloGem: {
    visual: "terminal",
    theme: "dark",
    stat: { value: "3", label: "stages: draft, review, improve" },
  },
  "PlanOS-Z": {
    visual: "terminal",
    theme: "light",
    stat: { value: "114", label: "host tests, with simulator CI" },
  },
  ClipGem: {
    visual: "video",
    theme: "sand",
    stat: { value: "60s", label: "videos, edited by instruction" },
  },
  "Pixii Market Intel": { visual: "chart", theme: "light" },
  "Meen Vel vehicle controller firmware": { visual: "car", theme: "dark" },
  "Meen Vel in-car telemetry link": { visual: "terminal", theme: "sand" },
  "Meen Vel electronics": { visual: "board", theme: "light" },
  "Electric go-kart design": {
    visual: "board",
    theme: "dark",
    stat: { value: "2025", label: "built and driven" },
  },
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
    text: "Firmware, web app or board, built in small pieces and tested on the bench or in the browser as it grows.",
  },
  {
    step: "Step 4",
    title: "Launch & support",
    text: "A calm handover with documentation kept current, so the next build starts from facts.",
  },
];

export const aboutStatement = {
  lead: "I'm Surya.",
  rest: "I like work that sits between hardware and software.",
};

export const tools = [
  "C / C++",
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
