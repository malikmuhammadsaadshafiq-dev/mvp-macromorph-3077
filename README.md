<div align="center">

# MacroMorph

**Recipe ingredient substitution calculator with instant nutritional recalculation.**

![React](https://img.shields.io/badge/React-333?style=flat-square) ![Node.js](https://img.shields.io/badge/Node.js-333?style=flat-square) ![MongoDB](https://img.shields.io/badge/MongoDB-333?style=flat-square) ![Nutritionix API](https://img.shields.io/badge/Nutritionix%20API-333?style=flat-square) ![Express](https://img.shields.io/badge/Express-333?style=flat-square)
![AI Powered](https://img.shields.io/badge/AI-Powered-blueviolet?style=flat-square)
![Type](https://img.shields.io/badge/Type-Web%20App-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-14%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Home cooks and meal preppers struggle to adapt recipes for dietary restrictions while maintaining nutrition goals.

## Who Is This For?

Fitness enthusiasts and people with specific dietary restrictions


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Add custom ingredients with complete nutritional profiles and allergen tags**
- **Submit modified recipe variations to personal cookbook with substitution reasoning**
- **Track daily macro consumption progress against customizable fitness targets**
- **Calculate precise nutrition changes when swapping ingredients with side-by-side comparison**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React | Core dependency |
| Node.js | Core dependency |
| MongoDB | Core dependency |
| Nutritionix API | Core dependency |
| Express | Core dependency |
| Kimi K2.5 (NVIDIA) | AI/LLM integration |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-macromorph.git
cd mvp-macromorph
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Add custom ingredients with complete nutritional profiles and allergen tags**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Submit modified recipe variations to personal cookbook with substitution reasoning**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Track daily macro consumption progress against customizable fitness targets**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

### AI Features

This app uses **Kimi K2.5** via NVIDIA API for intelligent processing.

To use AI features, add your NVIDIA API key:
```bash
# Create .env.local file
echo "NVIDIA_API_KEY=nvapi-your-key" > .env.local
```

Get a free API key at [build.nvidia.com](https://build.nvidia.com)


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 14/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
