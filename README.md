# Daily News - Modern News Website

A complete, modern news website built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and NextAuth.js. Features a professional public-facing news site and a secure admin dashboard for content management.

## Features

### Public Website
- **Homepage**: Professional homepage with featured articles hero section
- **Category Navigation**: Browse articles by Politics, Sports, Technology, Business, Entertainment, and Health
- **Latest News Section**: Grid layout showing article thumbnails, titles, authors, and publication dates
- **Individual Article Pages**: Full article display with images, metadata, author info, and related articles
- **Search Functionality**: Find articles by keyword across all content
- **Trending Stories Sidebar**: Displays most popular articles
- **Newsletter Signup**: Email subscription form
- **Social Media Links**: Footer with social media integration
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **SEO Optimized**: Dynamic metadata for each page and article

### Admin Dashboard
- **Secure Authentication**: NextAuth.js with GitHub OAuth and email/password login
- **Protected Routes**: Middleware-based route protection
- **Dashboard Overview**: Stats and recent articles summary
- **Article Management**: Complete CRUD operations for news articles
- **Create/Edit Articles**: Form with rich HTML content editing
- **Delete Articles**: Safe deletion with confirmation
- **Dark Mode**: Toggle between light and dark themes
- **Clean UI**: Built with Shadcn/UI components

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI
- **Authentication**: NextAuth.js
- **Icons**: Lucide React
- **Dark Mode**: next-themes
- **Forms**: React Hook Form + Zod
- **Image Optimization**: next/image

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd news-website
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env` and add your credentials:
\`\`\`env
SESSION_SECRET=your-secret-key-here
GITHUB_ID=your-github-client-id (optional)
GITHUB_SECRET=your-github-client-secret (optional)
NEXTAUTH_URL=http://localhost:5000
\`\`\`

4. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:5000](http://localhost:5000) in your browser

## Admin Access

### Demo Credentials
- **Email**: admin@dailynews.com
- **Password**: admin123

### GitHub OAuth
To enable GitHub authentication:
1. Go to GitHub Settings > Developer Settings > OAuth Apps
2. Create a new OAuth App
3. Add the credentials to your `.env` file

## Project Structure

\`\`\`
news-website/
├── app/                      # Next.js App Router
│   ├── admin/               # Admin dashboard pages
│   │   ├── articles/        # Article management
│   │   ├── login/           # Login page
│   │   ├── layout.tsx       # Admin layout
│   │   └── page.tsx         # Dashboard home
│   ├── api/                 # API routes
│   │   └── auth/            # NextAuth configuration
│   ├── article/[slug]/      # Individual article pages
│   ├── category/[category]/ # Category pages
│   ├── search/              # Search results page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── ui/                  # Shadcn/UI components
│   ├── AdminNav.tsx         # Admin navigation
│   ├── ArticleCard.tsx      # Article card component
│   ├── ArticleForm.tsx      # Article create/edit form
│   ├── Footer.tsx           # Site footer
│   ├── Header.tsx           # Site header
│   ├── Providers.tsx        # App providers
│   └── Sidebar.tsx          # Sidebar component
├── lib/                     # Utilities and data
│   ├── data.ts              # In-memory data storage
│   ├── types.ts             # TypeScript types
│   └── utils.ts             # Utility functions
├── middleware.ts            # NextAuth middleware
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
\`\`\`

## Features Breakdown

### Article Categories
- Politics
- Sports
- Technology
- Business
- Entertainment
- Health

### Article Properties
- Title and slug
- Excerpt and full content (HTML)
- Category
- Author name and image
- Featured image
- Publication and update dates
- Featured/Trending flags

### Admin Features
- View all articles in a table
- Create new articles with full details
- Edit existing articles
- Delete articles with confirmation
- Dashboard statistics
- Dark mode toggle
- Secure authentication

## Data Storage

Currently uses in-memory storage with sample articles. The data persists during the session but resets on server restart.

### Future Enhancements
- MongoDB with Prisma ORM for persistent storage
- Cloud-based image uploads (Cloudinary/S3)
- User roles and permissions
- Analytics dashboard
- Comment system
- Email notifications

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
The application can be deployed on any platform that supports Next.js:
- Railway
- Render
- AWS Amplify
- DigitalOcean App Platform

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| SESSION_SECRET | Secret key for NextAuth sessions | Yes |
| GITHUB_ID | GitHub OAuth client ID | No |
| GITHUB_SECRET | GitHub OAuth client secret | No |
| NEXTAUTH_URL | Base URL for NextAuth | Yes |

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For support, email info@dailynews.com or open an issue in the repository.
