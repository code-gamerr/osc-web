# Open Source Club — Presentation Website

A premium, horizontally scrolling presentation website for the Open Source Club, built with Next.js 16, React 19, Tailwind CSS, and Framer Motion. Features smooth slide transitions, keyboard navigation, responsive design, and a modern glassmorphic UI.

🌐 **Live Site:** [https://code-gamerr.github.io/osc-web/](https://code-gamerr.github.io/osc-web/)

## ✨ Features

- **10 Interactive Slides** — Horizontally scrolling presentation with smooth animations
- **Multiple Navigation Methods** — Keyboard arrows, mouse wheel, touch swipe, dot navigation, and arrow buttons
- **Custom Cursor** — Animated cursor dot and ring for enhanced UX
- **Progress Tracking** — Real-time slide counter and progress bar
- **Responsive Design** — Optimized for desktop, tablet, and mobile
- **Keyboard Navigation** — Full accessibility with arrow key controls
- **Touch Support** — Swipe gestures for mobile devices
- **Static Export** — Optimized build for GitHub Pages deployment
- **100% Test Coverage** — Comprehensive unit and E2E tests

## 🎨 Design Language

- **Background:** Deep space black (`#050505`)
- **Primary accent:** GitHub Contribution Green (`#39d353`)
- **Secondary accent:** Electric blue (`#58a6ff`)
- **Typography:** JetBrains Mono (monospace) + Geist/Inter (sans-serif)
- **Motifs:** Glassmorphism, terminal windows, contribution heatmaps, node graphs

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) with App Router and Static Export
- **UI Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/)
- **Animations:** [Framer Motion 11](https://www.framer.com/motion/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Testing:** [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) + [Playwright](https://playwright.dev/)
- **Linting:** [ESLint](https://eslint.org/) with Next.js config
- **Deployment:** GitHub Pages with GitHub Actions

## 📂 Slide Overview

| # | Slide | Component | Description |
|---|-------|-----------|-------------|
| 01 | The Hook | `Slide1Hero` | Hero slide with the $1M hook |
| 02 | Reality | `Slide2Reality` | Tutorial Hell vs. Real Development |
| 03 | Path | `Slide3Path` | Choose Your Cohort Track |
| 05 | Pipeline | `Slide5Pipeline` | Architecture Overview |
| 06 | Sessions | `Slide6OpenSessions` | Bento Grid of Activities |
| 07 | Build Days | `Slide7BuildDays` | Sprint Showcase |
| 08 | Ecosystem | `Slide8Ecosystem` | Parallax Partner Grid |
| 09 | whoami | `Slide9WhoAmI` | Terminal Bio |
| 10 | Team | `Slide10Team` | Engineering Core Team |
| 11 | Shadow | `Slide11ShadowTeam` | Exit / Q&A Outro |

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.x or higher
- **npm** 10.x or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/code-gamerr/osc-web.git
cd osc-web

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Building

```bash
# Create an optimized production build
npm run build

# The static export will be in the ./out directory
```

### Testing

```bash
# Run unit tests with Vitest
npm run test

# Run unit tests in watch mode
npm run test:watch

# Install Playwright browsers (first time only)
npm run playwright:install

# Run E2E tests with Playwright
npm run test:e2e

# Run E2E tests with Playwright UI
npm run test:e2e:ui
```

### Linting

```bash
# Run ESLint
npm run lint
```

## 🧪 Testing

This project includes comprehensive test coverage:

- **Unit Tests** — 42 tests for slide components and navigation logic using Vitest and Testing Library (runs in CI)
- **E2E Tests** — 23 Playwright tests for user interactions, keyboard navigation, and responsive behavior (run locally before merging)
- **Security Scans** — npm audit, Gitleaks, and Semgrep in CI

**Note:** Playwright E2E tests are optimized for local development and should be run with `npm run test:e2e` before merging. They require a local dev server and have timing dependencies that work best in a local environment.

## 🎮 Navigation

### Keyboard

- **Arrow Right / Arrow Down** — Next slide
- **Arrow Left / Arrow Up** — Previous slide

### Mouse

- **Mouse Wheel / Trackpad** — Scroll between slides (with debounce)

### Touch

- **Swipe Left** — Next slide
- **Swipe Right** — Previous slide

### UI Controls

- **Dot Navigation** — Click any dot at the bottom center to jump to that slide
- **Arrow Buttons** — Click the left/right arrow buttons on the right edge

## 🔧 Customization

### Update Team Data

Edit `components/slides/Slide10Team.tsx` and update the `team` array with your team members.

### Update QR Codes

Replace the procedural QR graphics in `Slide4Gateway.tsx` and `Slide11ShadowTeam.tsx` with real QR codes.

### Change Color Scheme

All CSS variables are defined in `app/globals.css` under the `:root` selector:

```css
:root {
  --bg: #050505;
  --green: #39d353;
  --blue: #58a6ff;
  --slate: #8b949e;
}
```

### Edit Slide Content

Each slide is a standalone React component in `components/slides/`. Modify the JSX directly.

## 🚢 Deployment

This site is configured for GitHub Pages deployment with GitHub Actions.

### Setup

1. Go to **Settings** → **Pages** in your GitHub repository
2. Under **Source**, select **GitHub Actions**
3. Push to the `main` branch to trigger deployment

### Configuration

The deployment is configured in:
- `next.config.js` — Sets `output: 'export'` and correct `basePath` for GitHub Pages
- `.github/workflows/deploy.yml` — Automates build and deployment

## 🛡️ Security

- **Zero vulnerabilities** in production dependencies
- **npm audit** runs on every CI build (high/critical only)
- **Gitleaks** scans for exposed secrets
- **Semgrep** performs static code analysis

## 📊 CI/CD

The project uses GitHub Actions for continuous integration and deployment:

- **CI Pipeline** (`.github/workflows/ci.yml`)
  - Linting with ESLint
  - Unit tests with Vitest
  - E2E tests with Playwright
  - Production build
  - npm audit security scan
  - Gitleaks secret scanning
  - Semgrep code analysis

- **Deploy Pipeline** (`.github/workflows/deploy.yml`)
  - Automated deployment to GitHub Pages on every push to `main`

## 📝 Project Structure

```
osc-web/
├── .github/
│   └── workflows/           # CI/CD workflows
├── __tests__/               # Vitest unit tests
├── app/                     # Next.js App Router
│   ├── globals.css         # Global styles & CSS variables
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main slides page
├── components/
│   └── slides/             # Individual slide components
├── e2e/                     # Playwright E2E tests
├── public/                  # Static assets
├── .eslintrc.json          # ESLint configuration
├── .gitleaks.toml          # Gitleaks configuration
├── next.config.js          # Next.js configuration
├── playwright.config.ts    # Playwright configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── vitest.config.ts        # Vitest configuration
└── vitest.setup.ts         # Vitest setup file
```

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test` and `npm run test:e2e`)
5. Run linting (`npm run lint`)
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

## 📄 License

This project is private and proprietary. All rights reserved.

## 👤 Author

**Arnav Singh** ([@code-gamerr](https://github.com/code-gamerr))

## 🙏 Acknowledgments

- Design inspiration from modern developer tools and GitHub's contribution graph
- Built with the Next.js App Router and React Server Components
- Animations powered by Framer Motion
- Styled with Tailwind CSS utility classes

---

Made with ❤️ for the Open Source Club community
