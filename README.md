# Ryze Redesign

A modern, comprehensive redesign of the Ryze platform built with Next.js, React, and Tailwind CSS. This project showcases a complete marketing and advertising automation platform with a beautiful, responsive user interface.

## 🚀 Features

- **Modern UI/UX**: Clean, responsive design built with Tailwind CSS
- **Next.js 16**: Latest Next.js features with App Router
- **TypeScript**: Full type safety throughout the application
- **Component-Based Architecture**: Reusable, modular components
- **Multiple Pages**: Comprehensive site with various sections and features
- **Dashboard Interface**: Complete dashboard with insights, reports, and creatives
- **SEO Optimized**: Built with Next.js best practices

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1.1
- **UI Library**: React 19.2.3
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript 5
- **Linting**: ESLint with Next.js config

## 📁 Project Structure

```
ryze-redesign/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── ai-ad-agent/       # AI Ad Agent page
│   ├── book-demo/         # Book Demo page
│   ├── case-studies/      # Case Studies page
│   ├── compare/           # Comparison pages
│   │   ├── ryze-vs-agencies/
│   │   └── ryze-vs-manual-ads/
│   ├── contact/           # Contact page
│   ├── cookies/           # Cookies policy
│   ├── dashboard/         # Dashboard pages
│   │   ├── creatives/
│   │   ├── insights/
│   │   └── reports/
│   ├── features/          # Features page
│   ├── free-audit/        # Free Audit page
│   ├── how-it-works/      # How It Works page
│   ├── integrations/      # Integrations page
│   ├── pricing/           # Pricing page
│   ├── privacy-policy/    # Privacy Policy
│   ├── resources/         # Resources page
│   ├── roadmap/           # Roadmap page
│   ├── security/          # Security page
│   ├── solutions/         # Solutions page
│   ├── status/            # Status page
│   ├── terms/             # Terms of Service
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── layout/           # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── sections/         # Page sections
│       ├── CTASection.tsx
│       ├── Features.tsx
│       ├── Hero.tsx
│       ├── HowItWorks.tsx
│       ├── Platforms.tsx
│       ├── Pricing.tsx
│       ├── ProblemStatement.tsx
│       ├── ProofMetrics.tsx
│       ├── Showcase.tsx
│       ├── Stats.tsx
│       ├── Testimonials.tsx
│       └── ValueProposition.tsx
├── public/               # Static assets
└── package.json         # Dependencies and scripts
```

## 📄 Pages & Routes

### Main Pages
- **Home** (`/`) - Landing page with hero, features, testimonials, and CTA
- **About** (`/about`) - About the company
- **Features** (`/features`) - Platform features
- **How It Works** (`/how-it-works`) - Process explanation
- **Pricing** (`/pricing`) - Pricing plans
- **Solutions** (`/solutions`) - Solutions offered
- **Resources** (`/resources`) - Resources and content
- **Case Studies** (`/case-studies`) - Success stories
- **Integrations** (`/integrations`) - Platform integrations

### Comparison Pages
- **Ryze vs Agencies** (`/compare/ryze-vs-agencies`)
- **Ryze vs Manual Ads** (`/compare/ryze-vs-manual-ads`)

### Dashboard Pages
- **Dashboard** (`/dashboard`) - Main dashboard
- **Insights** (`/dashboard/insights`) - Analytics and insights
- **Reports** (`/dashboard/reports`) - Performance reports
- **Creatives** (`/dashboard/creatives`) - Creative management

### Action Pages
- **Book Demo** (`/book-demo`) - Schedule a demo
- **Free Audit** (`/free-audit`) - Request a free audit
- **Contact** (`/contact`) - Contact form
- **AI Ad Agent** (`/ai-ad-agent`) - AI-powered ad agent

### Legal & Policy Pages
- **Privacy Policy** (`/privacy-policy`)
- **Terms of Service** (`/terms`)
- **Cookies Policy** (`/cookies`)
- **Security** (`/security`)
- **Status** (`/status`) - System status

### Additional Pages
- **Roadmap** (`/roadmap`) - Product roadmap

## 🎨 Components

### Layout Components
- **Header**: Navigation and header section
- **Footer**: Footer with links and information

### Section Components
- **Hero**: Hero section with main CTA
- **ProblemStatement**: Problem identification section
- **ValueProposition**: Value proposition showcase
- **Features**: Features grid/list
- **ProofMetrics**: Metrics and proof points
- **Testimonials**: Customer testimonials
- **CTASection**: Call-to-action section
- **HowItWorks**: Process explanation
- **Pricing**: Pricing plans display
- **Platforms**: Platform integrations
- **Showcase**: Product showcase
- **Stats**: Statistics display

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/MANYA-SHUKLA/ryze-redesign-assignment.git
cd ryze-redesign
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Development

The project uses Next.js App Router with TypeScript. Pages are automatically routed based on the file structure in the `app` directory. Components are organized in the `components` folder for reusability.

### Key Features:
- **Hot Reload**: Automatic page updates as you edit files
- **Type Safety**: Full TypeScript support
- **Optimized Fonts**: Uses `next/font` to optimize and load Geist font
- **CSS**: Tailwind CSS for styling

## 🚢 Deployment

### Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Other Deployment Options

- **Netlify**: Configure build command as `npm run build` and publish directory as `.next`
- **AWS Amplify**: Supports Next.js out of the box
- **Docker**: Create a Dockerfile for containerized deployment

## 📚 Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial
- [React Documentation](https://react.dev) - learn about React
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - learn about Tailwind CSS
- [TypeScript Documentation](https://www.typescriptlang.org/docs) - learn about TypeScript

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/MANYA-SHUKLA/ryze-redesign-assignment/issues).

## 📝 License

This project is private and proprietary.

---

**Made by Manya Shukla**
