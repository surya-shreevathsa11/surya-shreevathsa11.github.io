# Public content sheet (source of truth for the site)

Rules applied to everything below (revised after review: school and event names are shown without city or district):
- No phone number anywhere. Only contact is email plus LinkedIn and GitHub.
- No location shown (the user did not opt in to showing a city).
- Meen Motors work is described as why / what / what it solves only. No part numbers, pin maps, voltages, board internals, architecture or firmware structure.
- Do not claim vehicle CAN or FreeRTOS. Do not present open or blocked work as shipped.
- Emphasis: embedded firmware and software first, hardware lighter.

## Identity
- Name: Surya Shreevathsa K. S.
- Role line: Embedded Systems Engineer and Software Developer
- Email: suryashreevathsa11@gmail.com
- LinkedIn: https://www.linkedin.com/in/surya-shreevathsa
- GitHub: https://github.com/surya-shreevathsa11
- Photo: IMG_8328.JPG (portrait, shown in hero)
- Languages: English (fluent), Kannada, Hindi

## Hero
Headline: Embedded systems and software, built to work in the real world.
Sub: I write firmware for vehicles and devices, build web software for hospitality businesses, and I can take a hardware idea from schematic to a working board.
Buttons: Download resume | Email me

## About
Embedded Systems Engineer at Meen Motors, where I own the electronics and firmware for an electric vehicle prototype. I like work that sits between hardware and software: firmware that has to be safe by default, tools that make hardware easier to test, and the occasional circuit board when a project needs one. Outside that, I run Vara, a small studio that builds booking software and websites for hospitality clients, and I publish open-source developer tools.

## Skills (software and firmware first)
- Firmware: C and C++ (modular, PlatformIO), Arduino framework, ESP-IDF, ESP32 and ESP32-S3, Teensy; hardware watchdog recovery; USB serial protocols; structured telemetry
- Buses and peripherals: UART, I2C, SPI, USB CDC, BLE
- Software: Python, TypeScript and JavaScript, React, Node and Express, MongoDB, FastAPI, Next.js
- Tooling: Git, Docker, Linux (Ubuntu), Python serial and flashing tools
- Hardware (supporting): KiCad schematic and PCB design, hand soldering, FreeCAD enclosures, bench bring-up and debugging, BOM and sourcing

## Experience
1. Embedded Systems Engineer, Meen Motors. Oct 2025 to present (Embedded Systems Intern, Jun 2025 to Oct 2025)
   - Own the electronics and firmware for the Meen Vel retro EV prototype, from May 2026 as the sole electronics owner.
   - Write the vehicle controller firmware and the supporting tools that connect the vehicle to an in-car computer.
   - Take boards from design through fabrication, assembly and in-vehicle testing; keep documentation current so the next build starts from facts.
   - Work with product, software and mechanical teammates so electronics, mounts and enclosures stay aligned.
2. Freelance Software Engineer and Founder, Vara. Jan 2026 to present
   - Founded Vara, a studio for hospitality clients: requirements through launch, SEO and websites.
   - Built Varalabs, a booking platform (React, Express, MongoDB, Razorpay, Google sign-in) with a live API and several property websites on top of it.
3. Intern, Hindustan Aeronautics Limited (HAL). Oct 2023 to Nov 2023
   - Observed line-replaceable-unit testing and cockpit avionics validation procedures in a defence manufacturing environment.

## Projects
Order: software and firmware first, then Meen (purpose only), then hardware and academic.

1. Varalabs booking platform (2026)
   - Why: small hospitality businesses needed online booking and payments without building separate software each time.
   - What: a multi-property platform with guest and admin dashboards, online payments, sign-in, image and email services, and a shared API behind several live property sites.
   - Stack: React, Express, MongoDB, Razorpay, Google OAuth, Cloudinary.
2. CloGem (2026, open source)
   - Why: single-model coding assistants miss mistakes; a draft then review then improve loop catches more.
   - What: a multi-agent coding CLI with a draft, review and improve loop, retrieval over code symbols for cross-file context, and Docker-based test and lint validation.
   - Link: https://github.com/surya-shreevathsa11/CloGem
3. PlanOS-Z (personal project)
   - Why: devices that run jobs sent from outside should refuse unsafe or impossible work before anything happens.
   - What: a runtime in C on Zephyr (ESP32 target) with a Python toolchain. The device re-checks timing, resource and permission rules itself, rejects bad job packs up front, and records a trace that can be replayed and verified.
   - Status: 114 host tests and simulator CI; ESP32 cross-builds. Not yet flashed on hardware.
4. ClipGem (personal project)
   - Why: short videos should be editable by describing the change.
   - What: a command-line tool that generates and edits videos of up to 60 seconds from natural-language instructions, using Hyperframes and FFmpeg.
5. Pixii Market Intel (personal project)
   - Why: sellers need a quick view of competitors without manual research.
   - What: a FastAPI and Next.js app that gathers competitor data and turns it into a written analysis; deployed on Render and Vercel.
6. Meen Vel vehicle controller firmware (Meen Motors)
   - Why: the prototype needed one dependable controller that decides when the car may be driven and keeps its lights and state consistent.
   - What: firmware that makes sure only an authorised owner can start the vehicle, keeps drive power off whenever conditions are unsafe, runs the vehicle's lighting, and reports vehicle state to an in-car computer.
   - Solves: unauthorised starts and unsafe drive-power states.
7. Meen Vel in-car telemetry link (Meen Motors, private)
   - Why: vehicle data needs to reach the in-car computer for logging and display.
   - What: a service that connects the in-car computer to the vehicle controller for logging and display. Not yet deployed on the vehicle.
8. Meen Vel electronics (Meen Motors, hardware)
   - Why: the prototype needed purpose-built boards in place of a bench wiring setup.
   - What: custom boards for the vehicle, designed in KiCad, fabricated, hand-assembled and fitted with 3D-printed enclosures.
   - Note: full wiring of the vehicle harness is still in progress.
9. Electric go-kart design (2025, academic)
   - Why: a college team needed a safe electric drivetrain for a go-kart.
   - What: designed a custom battery pack and the high-voltage and low-voltage layout with safety interlocks so high voltage only comes on after the low-voltage side is live; validated performance in simulation; the prototype was built and driven.
   - Link: Project report (https://drive.google.com/file/d/1vRq0u3y2hUcZshZusirmt7LnI9WqUb_P/view?usp=drivesdk)
- Footer note: More work on GitHub (https://github.com/surya-shreevathsa11).

## Education
- B.E. in Electrical and Electronics Engineering, The National Institute of Engineering. 2021 to 2025. Coursework: power electronics, electrical machines, analog and digital electronics, circuits, embedded systems.
- Class XII (CBSE), Jawahar Navodaya Vidyalaya. 2020 to 2021.

## Certifications
- Embedded Systems Certification Course: Embedded C, 8051, Arduino and Simulation. ASDC (DIY Guru), 2026
- Electric Vehicle Essentials 1 and 2. ASDC (DIY Guru), 2025
- Electronics and Circuit Design for EV Application. ASDC (DIY Guru), 2025
- Introduction to the Internet of Things and Embedded Systems. UC Irvine (Coursera), 2024
- Sensor and Sensor Circuit. University of Colorado Boulder (Coursera), 2023
- Certificate folder: https://drive.google.com/drive/folders/1eZOGDbgj73Gw2qK7si1yB_-wnQ-SUk27

## Volunteering
- Volunteer, Clean Fuels 2022 International Conclave (CREST, NIE). Sep 2022 to Nov 2022. Guest registrations, logistics and clean-fuels awareness sessions.

## Contact
Email: suryashreevathsa11@gmail.com. Links: LinkedIn, GitHub. Resume PDF button.

## Deliberately excluded
Phone number, city, identity and other personal documents, any other email address, security and wireless lab projects, internal Meen implementation detail, client site URLs.

## SEO and hiring copy (approved; kept in sync with src/content/site.ts)

### Search listing
- Title: Surya Shreevathsa | Embedded Engineer & Freelance Developer
- Description: Surya Shreevathsa K. S. is an embedded systems engineer and full-stack developer open to freelance, contract and full-time work: firmware, web apps, PCBs.
- Summary (structured data and llms.txt): Embedded systems engineer and software developer, open to freelance, contract and full-time roles.

### Availability
- Open to freelance, contract and full-time roles. Shown in the hero, services intro, FAQ, footer, llms.txt, resume PDF and social preview image.

### What I can do
Intro: I am open to freelance and contract projects, and to full-time roles. Here is what I can help with.
1. Websites and booking software for hospitality and small businesses. From requirements to launch: a marketing website, or a booking platform with guest and admin dashboards and online payments. This is the work I do through Vara. Tags: React, Express, MongoDB, Razorpay, Google sign-in.
2. Full-stack web apps. Web apps built end to end, with a React or Next.js front end and a Node, Express or FastAPI back end. Tags: React, Next.js, Node, Express, FastAPI, MongoDB.
3. Embedded firmware. C++ firmware for ESP32 and Teensy boards: UART, I2C, SPI and BLE interfaces, USB serial protocols and watchdog recovery. Tags: C++, PlatformIO, ESP-IDF, UART, I2C, SPI, BLE.
4. Custom PCB design and hardware prototyping. Schematic and board layout in KiCad for prototypes and small runs, with fabrication, hand assembly, 3D-printed enclosures and bench bring-up. Tags: KiCad, hand soldering, FreeCAD enclosures, bench debugging.
5. Developer tools and automation. Command-line tools and automation that save repeated work, like CloGem and ClipGem. Tags: Python, TypeScript, Docker, Git.
6. Technical SEO basics for websites I build. Metadata, sitemap, structured data and clean page structure. Tags: Metadata, structured data, sitemaps.

### FAQ (rendered on the page and emitted as FAQPage JSON-LD from the same array)
- Q: Are you available for freelance work?
  A: Yes. I am open to freelance, contract and full-time roles. Email is the best way to reach me.
- Q: What kinds of freelance projects do you take on?
  A: Websites and booking software for hospitality and small businesses, full-stack web apps, embedded firmware, custom PCB design and prototyping, developer tools and automation, and technical SEO basics for websites I build.
- Q: Can you build a booking website with online payments?
  A: Yes. I built Varalabs, a booking platform with guest and admin dashboards, online payments and sign-in, and several property websites run on it.
- Q: Do you work on both hardware and software?
  A: Yes. My main work is firmware and software. I also design circuit boards in KiCad and handle fabrication, assembly and testing when a project needs hardware.
- Q: Can you share details of your Meen Motors vehicle work?
  A: Only at a high level. I can explain why each part was built and what it solves. How it was built is confidential.
- Q: How can I contact you?
  A: Email suryashreevathsa11@gmail.com, or message me on LinkedIn (linkedin.com/in/surya-shreevathsa). My code is on GitHub (github.com/surya-shreevathsa11).

### Contact section
- Text: Hiring, or have a freelance project in mind? Email is the best way to reach me. You can also find me on LinkedIn and GitHub.
- Email suryashreevathsa11@gmail.com, LinkedIn https://www.linkedin.com/in/surya-shreevathsa, GitHub https://github.com/surya-shreevathsa11. Direct LinkedIn and GitHub links also appear in the hero, services section and footer, in JSON-LD sameAs and in llms.txt.

### Structured data restraint
No telephone, address or location, areaServed, LocalBusiness, ratings or reviews.
