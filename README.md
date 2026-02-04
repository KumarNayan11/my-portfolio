# Nayan Jain - Portfolio Website

A minimal hacker-themed portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** JetBrains Mono
- **Deployment:** Vercel
- **Domain:** nayanjain.in (via Hostinger)

## 🎨 Features

- ⚡ Ultra-minimal terminal-inspired design
- 🌙 Dark theme with cyber accents
- 📱 Fully responsive (mobile, tablet, desktop)
- ♿ Accessibility-friendly with high contrast
- 🎯 SEO optimized with meta tags
- ⚡ Lighthouse score 90+
- 🎭 Smooth animations and hover effects
- 🔒 Type-safe with TypeScript

## 📦 Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Local Development

1. **Clone the repository:**
```bash
git clone https://github.com/KumarNayan11/my-portfolio.git
cd my-portfolio
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

4. **Open browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build

To create a production build:

```bash
npm run build
npm start
```

## 🚢 Deployment

### Deploy to Vercel

1. **Install Vercel CLI (optional):**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
vercel
```

Or connect your GitHub repository to Vercel:
- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Vercel will automatically detect Next.js and deploy

### Custom Domain Setup (Hostinger)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions on connecting your Hostinger domain.

## 📁 Project Structure

```
my-portfolio/
├── app/
│   ├── globals.css          # Global styles and Tailwind
│   ├── layout.tsx            # Root layout with SEO metadata
│   └── page.tsx              # Main landing page
├── components/
│   ├── About.tsx             # About section
│   ├── Contact.tsx           # Contact section with links
│   ├── Hero.tsx              # Hero section with CTA
│   ├── Projects.tsx          # Projects showcase
│   └── Skills.tsx            # Skills display
├── public/
│   ├── robots.txt            # SEO robots file
│   └── sitemap.xml           # SEO sitemap
├── .eslintrc.json            # ESLint configuration
├── .gitignore                # Git ignore rules
├── next.config.js            # Next.js configuration
├── package.json              # Dependencies
├── postcss.config.js         # PostCSS config
├── tailwind.config.js        # Tailwind configuration
└── tsconfig.json             # TypeScript configuration
```

## 🎯 Customization

### Update Projects

Edit `components/Projects.tsx` to add your projects:

```typescript
const projects: Project[] = [
  {
    name: 'Your Project Name',
    description: 'Brief technical description',
    techStack: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/yourusername/project',
    live: 'https://project-demo.com',
  },
]
```

### Update Skills

Edit `components/Skills.tsx` to modify your skills:

```typescript
const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript'],
  },
]
```

### Update Contact Info

Edit `components/Contact.tsx` to update your contact details.

### Change Colors

Modify `tailwind.config.js` to customize the terminal color scheme:

```javascript
colors: {
  terminal: {
    accent: '#22d3ee',  // Cyan
    green: '#10b981',   // Green
    // ... other colors
  },
},
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Nayan Jain**
- Email: nayan.jain.it@gmail.com
- GitHub: [@KumarNayan11](https://github.com/KumarNayan11)
- LinkedIn: [nayan-jain-251662386](https://www.linkedin.com/in/nayan-jain-251662386/)

---

Built with ❤️ using Next.js and Tailwind CSS
