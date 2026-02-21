# FamilyHUB Foundation - Next.js Frontend

This is the new Next.js frontend for The FamilyHUB Foundation website, replacing the previous React/Vite frontend with a production-ready, SEO-optimized solution.

## 🚀 Features

- **Next.js 15** with App Router for optimal performance and SEO
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS v4** for modern, responsive styling
- **Static Site Generation (SSG)** with revalidation for dynamic content
- **Server-Side Rendering (SSR)** where appropriate
- **Automatic SEO optimization** with proper meta tags and structured data
- **API integration** with the Flask backend
- **Responsive design** optimized for all devices
- **Performance optimized** with automatic code splitting and image optimization

## 📁 Project Structure

```
frontend-nextjs/
├── src/
│   ├── app/                    # App Router pages and layouts
│   │   ├── layout.tsx         # Root layout with Header/Footer
│   │   ├── page.tsx           # Home page
│   │   ├── about_us/          # About page
│   │   ├── upcoming/          # Events page
│   │   ├── event-gallery/     # Gallery pages
│   │   ├── blogs_newsletter/  # Newsletters page
│   │   ├── expressive_ink/    # Expressive Ink page
│   │   ├── get-involved/      # Get Involved page
│   │   ├── contact_us/        # Contact page
│   │   ├── careers/           # Careers page
│   │   ├── what_to_know/      # Resources page
│   │   ├── sitemap.ts         # Dynamic sitemap
│   │   └── robots.ts          # Robots.txt
│   ├── components/            # Reusable components
│   │   ├── Header.tsx         # Navigation header
│   │   └── Footer.tsx         # Site footer
│   └── lib/                   # Utilities and API
│       ├── api.ts             # API service functions
│       └── utils.ts           # Utility functions
├── public/                    # Static assets
│   └── assets/               # Images and media files
├── .env.local                # Environment variables
└── package.json              # Dependencies and scripts
```

## 🛠️ Setup and Installation

### Prerequisites

- Node.js 18+
- npm or yarn
- Flask backend running (for API data)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   NEXT_PUBLIC_SITE_NAME=The FamilyHUB Foundation
   NEXT_PUBLIC_SITE_URL=https://familyhubfoundation.org
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build and Deployment

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Static Export (if needed)
```bash
npm run build
npm run export
```

## 🔧 Configuration

### API Integration

The frontend connects to the Flask backend API through the following endpoints:

- `GET /api/site-info` - Basic site information
- `GET /api/events` - Events data
- `GET /api/gallery` - Gallery events with images
- `GET /api/newsletters` - Newsletter data
- `GET /api/nuggets` - Expressive ink content
- `GET /api/focus-groups` - Focus group data
- `POST /api/contact_us` - Contact form submissions
- `POST /api/apply` - Job applications
- `POST /api/focus-group` - Focus group applications

### Rendering Strategies

- **Static Generation (SSG)**: Used for most pages with `revalidate` for fresh content
- **Server-Side Rendering (SSR)**: Used for dynamic pages that need real-time data
- **Client-Side Rendering (CSR)**: Used for interactive components like forms

### SEO Optimization

- Automatic sitemap generation at `/sitemap.xml`
- Robots.txt configuration at `/robots.txt`
- Meta tags and Open Graph data for all pages
- Structured data for better search engine understanding
- Optimized images with Next.js Image component

## 📱 Pages Overview

### Core Pages
- **Home** (`/`) - Hero section, mission, projects overview
- **About Us** (`/about_us`) - Team information, mission, vision
- **Events** (`/upcoming`) - Upcoming events and programs
- **Gallery** (`/event-gallery`) - Event photos and galleries
- **Contact** (`/contact_us`) - Contact forms with different types

### Resource Pages
- **Newsletters** (`/blogs_newsletter`) - Newsletter archive
- **Expressive Ink** (`/expressive_ink`) - Creative writing program
- **What to Know** (`/what_to_know`) - Settlement resources
- **Get Involved** (`/get-involved`) - Volunteer opportunities
- **Careers** (`/careers`) - Job and volunteer positions

## 🎨 Styling

The project uses Tailwind CSS v4 with custom color scheme:

```css
:root {
  --primary: #ce740e;    /* Primary brand color */
  --secondary: #EC5800;  /* Secondary brand color */
}
```

## 🔄 Migration from React/Vite

This Next.js frontend replaces the previous React/Vite frontend with the following improvements:

1. **Better SEO**: Server-side rendering and static generation
2. **Improved Performance**: Automatic optimization and code splitting
3. **Enhanced Developer Experience**: TypeScript and better tooling
4. **Production Ready**: Built-in optimizations for deployment

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The application can be deployed to any platform that supports Node.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🧪 Testing

Run the development server and test:

1. **Page Loading**: All pages should load without errors
2. **API Integration**: Check browser console for API calls
3. **Responsive Design**: Test on different screen sizes
4. **Form Functionality**: Test contact and application forms
5. **SEO**: Check meta tags and structured data

## 📝 Contributing

1. Follow the existing code structure and naming conventions
2. Use TypeScript for all new components
3. Ensure responsive design for all new features
4. Test API integration with the Flask backend
5. Update this README for any significant changes

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Errors**: Ensure Flask backend is running on correct port
2. **Build Failures**: Check TypeScript errors and fix them
3. **Styling Issues**: Verify Tailwind classes are correct
4. **Image Loading**: Ensure images are in the `public/assets/` directory

### Environment Variables

Make sure all required environment variables are set:
- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NEXT_PUBLIC_SITE_URL` - Production site URL

## 📞 Support

For technical support or questions about this frontend:
- Check the Flask backend API documentation
- Review Next.js documentation for framework-specific issues
- Contact the development team for project-specific questions
