# Hyma Sri Kaumudhi Duggirala — Developer Portfolio

An ultra-modern, highly interactive, visually stunning developer portfolio website built for **Hyma Sri Kaumudhi Duggirala**, a final-year B.Tech Computer Science Engineering student specializing in Full Stack Web Development and AI/ML predictive analytics.

This project features a premium, dark-mode cyberpunk design with glowing gradients, WebGL-driven interactive elements, and custom recruiter utilities.

---

## ⚡ Tech Stack & Technologies

* **Framework:** React.js (v19) via Vite
* **Styling & Theme:** Tailwind CSS (v3) configured with custom cyberpunk design tokens
* **Animations:** Framer Motion (for section transitions and modular drawers) & GSAP (for custom cursor trail interpolation)
* **3D Visualizer:** Raw Three.js WebGL rendering (rotating wireframe Torus Knot responsive to pointer coordinates)
* **Icons:** Lucide React

---

## 🚀 Key Premium Features

1. **Bootloader Screen:** A custom loading dashboard simulating core registers compiling up to `100%` before sliding open.
2. **Interactive 3D Mesh:** A WebGL canvas in the Hero section mounting a floating geometric Torus Knot wireframe that rotates on time-ticks and tilts towards the user's cursor.
3. **Interactive Background:** A canvas rendering custom particle systems that float, link together, and gently react to mouse fields.
4. **Command AI Terminal / Assistant:** A custom prompt window (accessible via navbar or keyboard shortcuts) parsing slash commands (`/about`, `/skills`, `/projects`, `/experience`, `/contact`, `/resume`) and outputting typewriter logs.
5. **Spotlight Cursor Cards:** Cards tracking pointer coordinates to project custom radial spotlight glows across their glassmorphic borders.
6. **Print-optimized Digital CV:** A beautiful printable resume sheet modal allowing recruiters to view credentials and print or save the document as a clean A4 PDF file using native browser controls.

---

## 📂 Project Structure

```bash
SUMMER/
├── public/                 # Static assets (Favicons, data, icons)
├── src/
│   ├── components/         # Reusable interactive components
│   │   ├── BackgroundCanvas.jsx  # Floating particle node grid
│   │   ├── CustomCursor.jsx      # GSAP pointer cursor tracker
│   │   ├── LoadingScreen.jsx     # Cyber system loading screen
│   │   ├── MiniAssistant.jsx     # AI CLI prompt assistant
│   │   ├── Navbar.jsx            # Scroll progress and link menu
│   │   ├── ResumeModal.jsx       # Print-ready digital CV sheet
│   │   ├── SectionHeader.jsx     # Reusable section divider titles
│   │   ├── SpotlightCard.jsx     # Mouse spotlight card wrapper
│   │   └── ThreeDHeroCanvas.jsx  # WebGL Three.js rotating construct
│   ├── sections/           # Modular portfolio page folds
│   │   ├── About.jsx             # CSE profile & Currently Learning metrics
│   │   ├── Certifications.jsx    # Glassmorphism credentials catalog
│   │   ├── Contact.jsx           # Validated contact form & socials
│   │   ├── Education.jsx         # B.Tech college details & CGPA gauge
│   │   ├── Experience.jsx        # Internship timeline (Infosys & AICTE)
│   │   ├── Footer.jsx            # copyright and scroll-to-top shortcut
│   │   ├── Hero.jsx              # Typwriter headings, metrics, and 3D canvas
│   │   └── Projects.jsx          # Interactive portfolio project cards & modal
│   ├── App.jsx             # Main router and coordinator
│   ├── main.jsx            # React bootstrap entrypoint
│   └── index.css           # Custom scrollbars, glassmorphism CSS utilities
├── index.html              # HTML shell importing fonts (Orbitron, Space Grotesk, Inter)
├── package.json            # Node project configuration
├── tailwind.config.js      # Custom theme color mappings & animations
└── postcss.config.js       # Styles postprocessor setup
```

---

## 💻 Local Setup & Execution

Follow these steps to run the portfolio locally on your machine:

### 1. Prerequisite Checking
Ensure you have **Node.js** (v18+ recommended) and **npm** installed.

### 2. Download and Extract
Ensure all project files are correctly structured in your working directory.

### 3. Install Dependencies
Run the installation command to fetch all node packages:
```bash
npm install
```

### 4. Run Development Server
Start the local Vite development server:
```bash
npm run dev
```
The server will boot up, typically at [http://localhost:5173](http://localhost:5173).

### 5. Build for Production
To compile and optimize the assets for production deployment:
```bash
npm run build
```
Vite will compile the code and generate static files inside the `/dist` folder, ready to be hosted on Vercel, Netlify, or GitHub Pages.

---

## 📧 Contact Coordinates

* **GitHub Profile:** [github.com/Hyma241](https://github.com/Hyma241)
* **LinkedIn Profile:** [linkedin.com/in/hyma-d-a2842139a](https://www.linkedin.com/in/hyma-d-a2842139a)
* **Email:** [hyma241.d@gmail.com](mailto:hyma241.d@gmail.com)
