# Aura - Visualize the Future

A cutting-edge Next.js website for a tech startup specializing in generative AI and data visualization. Built with Next.js 14+, TypeScript, Three.js, and Tailwind CSS.

## Features

- 🎨 **Futuristic Design**: Dark-mode-first aesthetic with glassmorphism effects
- 🎭 **3D Graphics**: Interactive Three.js scenes using React Three Fiber
- ✨ **Smooth Animations**: Framer Motion for fluid UI animations
- 📝 **Mock Data**: Currently using mock data for frontend development (WordPress integration ready)
- 🎯 **TypeScript**: Fully typed for better developer experience
- 📱 **Responsive**: Mobile-first design approach

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D**: Three.js, @react-three/fiber, @react-three/drei
- **Animation**: Framer Motion
- **Content**: Mock Data (WordPress integration ready - see MIGRATION_GUIDE.md)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd aura-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Current Setup

**The project currently uses mock data** for frontend development. This allows you to see and test the complete frontend without needing a WordPress backend.

The frontend is fully functional with:
- ✅ Homepage with hero section, features, and latest blog posts
- ✅ Blog archive page with all posts
- ✅ Individual blog post pages
- ✅ Contact page with form
- ✅ All animations and 3D graphics working

## Adding WordPress Backend (Later)

When you're ready to connect to WordPress, see the **[MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md)** for step-by-step instructions on:
- Installing WordPress dependencies
- Setting up WPGraphQL
- Migrating from mock data to WordPress GraphQL
- Configuring environment variables

The WordPress integration code is already prepared in `lib/wordpress.ts` and ready to use when you set up your backend.

## Project Structure

```
/
├── app/                    # Next.js App Router pages
│   ├── (main)/            # Main layout group
│   ├── blog/              # Blog pages
│   └── contact/           # Contact page
├── components/            # React components
│   ├── common/            # Shared components (Navbar, Footer)
│   ├── ui/                # UI components (Button, Card, etc.)
│   └── 3d/                # Three.js components
├── lib/                   # Utility functions
│   ├── mockData.ts        # Mock data for frontend development
│   ├── wordpress.ts       # WordPress GraphQL functions (ready for backend)
│   ├── types.ts           # TypeScript types
│   └── utils.ts           # Helper functions
└── public/                # Static assets
```

## Build for Production

```bash
npm run build
npm start
```

## License

MIT


