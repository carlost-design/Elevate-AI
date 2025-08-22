# ElevateAI - AI-Powered Job Interview Preparation

ElevateAI helps you master job interviews with AI-powered practice sessions, personalized feedback, and expert guidance. Elevate your career with ElevateAI.

## Features

- **AI-Powered Interview Practice**: Practice interviews with voice-based AI conversations using Hume AI
- **Job Description Management**: Create and manage multiple job descriptions for targeted practice
- **Experience Level Customization**: Tailor interviews to your experience level (Entry, Mid, Senior, Executive)
- **Real-time Voice Feedback**: Get immediate feedback during practice sessions
- **Interview History**: Track your progress and review past interviews
- **Resume Analysis**: AI-powered resume feedback and suggestions

## Technology Stack

- **Framework**: Next.js 15 with App Router and Turbopack
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Clerk
- **AI Services**: Google Gemini AI, Hume AI for voice interactions
- **Styling**: Tailwind CSS with Radix UI components
- **Security**: Arcjet for rate limiting and security

## Getting Started

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up your environment variables:
```bash
# Database
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Authentication
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

# AI Services
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_HUME_API_KEY=your_hume_api_key
HUME_SECRET_KEY=your_hume_secret_key
NEXT_PUBLIC_HUME_CONFIG_ID=your_hume_config_id

# Security
ARCJET_KEY=your_arcjet_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Development Commands

### Core Commands
- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build production application
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Database Commands
- `npm run db:push` - Push schema changes to database
- `npm run db:generate` - Generate database migration files
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Drizzle Studio for database management

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
