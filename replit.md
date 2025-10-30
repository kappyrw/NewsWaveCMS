# Daily News Website - Project Documentation

## Overview
A modern, full-featured news website built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. The application features a professional public-facing news site for readers and a secure admin dashboard for content management.

## Project Status
**Last Updated**: October 30, 2025
**Status**: MVP Complete and Running
**Current Version**: 1.0.0

## Architecture

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.x
- **UI Components**: Custom Shadcn/UI components
- **State Management**: React hooks and server components

### Authentication
- **Provider**: NextAuth.js v4
- **Methods**: 
  - Email/Password (demo: admin@dailynews.com / admin123)
  - GitHub OAuth (optional)
- **Protection**: Middleware-based route protection for admin area

### Data Storage (MVP)
- **Type**: In-memory storage
- **Location**: `lib/data.ts`
- **Structure**: TypeScript interfaces in `lib/types.ts`
- **Sample Data**: 6 pre-populated news articles across all categories

### Future Data Layer
- MongoDB with Prisma ORM
- Cloud-based image storage (Cloudinary/S3)
- Redis for caching

## Project Structure

\`\`\`
/
├── app/                     # Next.js App Router
│   ├── admin/              # Admin dashboard (protected)
│   ├── api/auth/           # NextAuth API routes
│   ├── article/[slug]/     # Dynamic article pages
│   ├── category/[category]/# Category filter pages
│   ├── search/             # Search results
│   └── page.tsx            # Homepage
├── components/             # React components
│   ├── ui/                 # Shadcn/UI base components
│   ├── ArticleCard.tsx     # Article display card
│   ├── ArticleForm.tsx     # Article CRUD form
│   ├── Header.tsx          # Public site header
│   ├── Footer.tsx          # Public site footer
│   ├── Sidebar.tsx         # Trending stories sidebar
│   └── AdminNav.tsx        # Admin navigation
├── lib/                    # Business logic
│   ├── data.ts             # Data storage and CRUD operations
│   ├── types.ts            # TypeScript type definitions
│   └── utils.ts            # Utility functions
└── middleware.ts           # NextAuth route protection
\`\`\`

## Key Features

### Public Site
1. **Homepage**: Featured articles hero, latest news grid, trending sidebar
2. **Categories**: Politics, Sports, Technology, Business, Entertainment, Health
3. **Article Pages**: Full content with author info, related articles
4. **Search**: Keyword-based article search
5. **Responsive**: Mobile-first design, works on all devices
6. **SEO**: Dynamic metadata for all pages

### Admin Dashboard
1. **Authentication**: Secure login with NextAuth.js
2. **Dashboard**: Overview with statistics and recent articles
3. **Article Management**: Full CRUD operations
4. **Rich Forms**: HTML content editing capability
5. **Dark Mode**: Theme toggle for admin area
6. **Protected Routes**: Middleware-based security

## Configuration

### Environment Variables
Required in `.env`:
- `SESSION_SECRET`: NextAuth session encryption key
- `NEXTAUTH_URL`: Base URL (http://localhost:5000 for development)
- `GITHUB_ID`: (Optional) GitHub OAuth app ID
- `GITHUB_SECRET`: (Optional) GitHub OAuth app secret

### Port Configuration
- **Development**: Port 5000 (bound to 0.0.0.0)
- **Host**: Configured for Replit environment with CORS handling

## Development Workflow

### Running the Project
\`\`\`bash
npm run dev
\`\`\`
Server starts on http://localhost:5000

### Demo Admin Access
- URL: http://localhost:5000/admin/login
- Email: admin@dailynews.com
- Password: admin123

## Known Issues & Limitations

### Current Limitations
1. **Data Persistence**: Articles stored in-memory (reset on restart)
2. **Image Upload**: Uses external URLs only (no file upload)
3. **Rich Text Editor**: HTML textarea (future: WYSIWYG editor)
4. **User Management**: Single admin account (future: multi-user)

### Minor Warnings
1. Next.js 16 middleware deprecation warning (cosmetic)
2. Image component missing "sizes" prop (performance suggestion)

## Next Steps & Roadmap

### Phase 2: Database Integration
- [ ] Set up MongoDB database
- [ ] Implement Prisma ORM
- [ ] Migrate in-memory data to database
- [ ] Add database migrations

### Phase 3: Enhanced Features
- [ ] Cloud image upload (Cloudinary/S3)
- [ ] WYSIWYG rich text editor (TipTap/Slate)
- [ ] User roles and permissions
- [ ] Article drafts and scheduling
- [ ] Analytics dashboard

### Phase 4: Advanced Features
- [ ] Comment system
- [ ] Article tags and filters
- [ ] Email newsletter automation
- [ ] Social media sharing
- [ ] RSS feed generation

## Dependencies

### Core
- next: ^16.0.1
- react: ^19.2.0
- react-dom: ^19.2.0
- typescript: ^5.9.3

### Styling
- tailwindcss: ^3.4.15
- class-variance-authority: ^0.7.1
- tailwind-merge: ^3.3.1

### Authentication
- next-auth: ^4.24.13

### UI & Forms
- lucide-react: ^0.548.0
- react-hook-form: ^7.65.0
- zod: ^4.1.12
- next-themes: ^0.4.6

## Performance Considerations

### Image Optimization
- Using Next.js Image component
- Configured for external images (Unsplash)
- Lazy loading enabled

### Code Splitting
- App Router automatic code splitting
- Dynamic imports for admin components
- Server components where possible

### SEO
- Dynamic metadata per page
- OpenGraph tags for articles
- Semantic HTML structure

## Deployment

### Replit Deployment
- Workflow configured for port 5000
- CORS and host settings configured
- Environment variables managed in Replit

### Production Deployment (Vercel)
1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy automatically

## Recent Changes

### October 30, 2025
- Initial project setup with Next.js 14
- Implemented complete public news website
- Built admin dashboard with authentication
- Added article management (CRUD)
- Configured dark mode for admin
- Set up responsive design
- Added SEO metadata
- Fixed Tailwind CSS v4 compatibility issue (downgraded to v3)
- Fixed NextAuth middleware configuration

## User Preferences

### Coding Style
- TypeScript strict mode
- Functional components with hooks
- Server components by default
- Client components only when needed
- Tailwind for all styling
- No inline styles

### File Organization
- Components organized by feature
- Shared UI components in components/ui
- Business logic in lib/
- Type definitions centralized

## Contact & Support

For questions or issues:
- Check the README.md
- Review this documentation
- Check Next.js 14 App Router docs
- Review NextAuth.js documentation
