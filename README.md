# Meet.AI — AI-Powered Meetings

An intelligent meeting platform that brings video conferencing and AI together. Meet.AI allows users to host meetings, interact with an AI assistant in real time, and automatically generate meeting transcripts and summaries.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **Video Meetings** – Create and join video meetings with real-time communication.
- **AI Meeting Assistant** – Interact with an AI assistant during meetings.
- **Real-Time AI Interaction** – Have live conversations with the AI meeting agent.
- **Automatic Transcription** – Generate transcripts of meeting conversations.
- **AI-Powered Summaries** – Automatically turn meeting transcripts into useful summaries.
- **AI Chat** – Ask questions and get insights from your meeting.
- **Authentication** – Secure user authentication and account management.
- **Background Processing** – Process meeting transcripts and generate summaries asynchronously.
- **Meeting Management** – Organise and access your meetings.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | Full-stack React framework |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Shadcn UI | UI components |
| Better Auth | Authentication |
| Stream Video SDK | Video conferencing |
| Stream Chat | Real-time messaging |
| OpenAI API | AI-powered features |
| OpenAI Realtime API | Real-time AI conversations |
| Inngest | Background jobs and workflows |
| Drizzle ORM | Database ORM |
| Neon PostgreSQL | Database |
| Polar | Payments and subscriptions |
| TanStack Query | Server-state management |
| tRPC | End-to-end typesafe APIs |

## 🏗️ Architecture

Meet.AI integrates multiple services to provide real-time video meetings, AI-powered conversations, transcription and automated meeting summaries.

```text
                         ┌──────────────────┐
                         │       USER       │
                         └────────┬─────────┘
                                  │
                         ┌────────▼─────────┐
                         │  NEXT.JS APP     │
                         │  React + TS      │
                         └────────┬─────────┘
                                  │
              ┌───────────────────┼───────────────────┐
              │                   │                   │
       ┌──────▼──────┐     ┌──────▼──────┐     ┌──────▼──────┐
       │ Better Auth │     │ Stream Video│     │ Stream Chat │
       │             │     │             │     │             │
       └─────────────┘     └──────┬──────┘     └─────────────┘
                                  │
                       ┌──────────┴──────────┐
                       │                     │
                ┌──────▼───────┐     ┌───────▼────────┐
                │ OpenAI       │     │  Transcription │
                │ Realtime API │     │                │
                └──────────────┘     └───────┬────────┘
                                             │
                                    ┌────────▼────────┐
                                    │     Inngest     │
                                    │ Background Jobs │
                                    └────────┬────────┘
                                             │
                                    ┌────────▼────────┐
                                    │   OpenAI API    │
                                    │  AI Processing  │
                                    └────────┬────────┘
                                             │
                                    ┌────────▼────────┐
                                    │ Meeting Summary │
                                    └─────────────────┘

              ┌─────────────────────────────────────┐
              │           DATA LAYER                │
              │                                     │
              │       Drizzle ORM                   │
              │            │                        │
              │            ▼                        │
              │       Neon PostgreSQL               │
              └─────────────────────────────────────┘
```

## 🚀 Getting Started

Follow these steps to run Meet.AI locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- A Neon PostgreSQL database
- Stream account and API credentials
- OpenAI API key
- Inngest account
- Polar account (if using payment functionality)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/meet-ai.git
```

### 2. Navigate to the project

```bash
cd meet-ai
```

### 3. Install dependencies

```bash
npm install --legacy-peer-deps
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
# Database
DATABASE_URL=

# Authentication
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=

# Stream Video
NEXT_PUBLIC_STREAM_VIDEO_API_KEY=
STREAM_VIDEO_SECRET_KEY=

# Stream Chat
STREAM_CHAT_API_KEY=
STREAM_CHAT_SECRET_KEY=

# OpenAI
OPENAI_API_KEY=

# Inngest
INNGEST_EVENT_KEY=
INNGEST_SIGNING_KEY=

# Polar
POLAR_ACCESS_TOKEN=
POLAR_WEBHOOK_SECRET=
```

### 5. Set up the database

```bash
npm run db:push
```

### 6. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

The project follows a modular structure to keep features organised and maintainable.

```text
meet-ai/
├── app/
│   ├── api/
│   ├── inngest/
│   └── ...
├── components/
├── lib/
├── modules/
│   ├── auth/
│   ├── call/
│   └── meetings/
├── drizzle/
├── public/
├── patches/
├── package.json
└── README.md
```

*The structure above is illustrative; adjust it to match the actual folders in your repository.*

## ⚙️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run linting |
| `npm run db:push` | Push database schema changes |

Check `package.json` for the complete list of available scripts.

## 🤖 How AI Meeting Processing Works

1. A user creates or joins a meeting.
2. The Stream Video SDK manages the video meeting.
3. The AI meeting agent connects through the OpenAI Realtime API.
4. Meeting transcription is generated.
5. Inngest receives a background-processing event.
6. The transcript is processed using the OpenAI API.
7. An AI-generated meeting summary is saved and made available to the user.

## 🔐 Security

- Keep API keys and secrets in environment variables.
- Never commit `.env` files.
- Validate user input on the server.
- Protect authenticated routes and sensitive operations.
- Configure service permissions appropriately.

## 🌐 Deployment

The application can be deployed using [Vercel](https://vercel.com/).

Before deploying:

1. Push your code to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Ensure the production database is configured.
5. Deploy the application.

## 🔮 Future Improvements

- Calendar integration.
- Meeting scheduling and reminders.
- More advanced AI meeting insights.
- Speaker identification.
- Export meeting summaries.
- Improved meeting analytics.


