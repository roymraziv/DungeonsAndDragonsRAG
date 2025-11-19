# D&D 2nd Edition RAG Frontend

A ChatGPT-style conversational interface for querying Advanced Dungeons & Dragons 2nd Edition content using RAG (Retrieval Augmented Generation).

## Features

- **ChatGPT-Style Interface**: Clean chat layout with sidebar navigation and message history
- **Dark Fantasy Theme**: Medieval typography (Cinzel headings, Spectral body) with hard edges and parchment colors
- **D&D Content Database**: SQLite database with spells, monsters, classes, items, and rules
- **Mock RAG Implementation**: Query handler that simulates RAG responses using local database
- **Authentication Ready**: Auth.js configured with Microsoft Entra ID provider (optional for now)
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Chat Management**: Create, rename, delete, and organize chats by date

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS 4 with custom dark fantasy theme
- **Auth**: Auth.js (NextAuth) with Microsoft provider
- **Database**: SQLite (better-sqlite3) for mock data
- **UI Components**: shadcn/ui (customized)
- **Icons**: Lucide React
- **Fonts**: Cinzel (headings), Spectral (body), Fira Code (code)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
# Edit .env.local with your values (optional for now)
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) to see the app

The database will be automatically initialized and seeded with sample D&D 2e content on first load.

## Project Structure

```
client/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Main chat interface
│   ├── api/
│   │   ├── auth/[...nextauth]/ # Auth.js handler
│   │   ├── db/init/           # Database initialization
│   │   └── query/             # RAG query endpoint
│   └── globals.css            # Tailwind config and theme
├── components/
│   ├── auth/                  # Auth components
│   ├── chat/                  # Chat interface components
│   └── sidebar/               # Sidebar components
├── lib/
│   ├── auth.ts                # Auth.js configuration
│   ├── types.ts               # TypeScript types
│   ├── utils.ts               # Utility functions
│   ├── db/                    # Database schema and queries
│   └── rag/                   # Mock RAG implementation
└── data/
    └── dnd2e.db               # SQLite database (auto-created)
```

## Usage

### Asking Questions

Type questions in the input box to query D&D 2e content:

- **Spells**: "What is Fireball?", "Show me 3rd level spells"
- **Monsters**: "Tell me about Goblins", "Give me a random monster"
- **Classes**: "Describe the Fighter class", "What is a Wizard?"
- **Rules**: "How does initiative work?", "Explain saving throws"
- **Items**: "What is a +1 Longsword?", "Tell me about potions"

### Chat Management

- **New Chat**: Click "+ New Chat" button
- **Rename**: Double-click chat title or click edit icon
- **Delete**: Click trash icon on chat item
- **Navigate**: Click chat to switch between conversations

### Authentication (Optional)

Authentication is configured but not required. All features work without login. Chat history is stored in localStorage.

To enable Microsoft authentication:
1. Set up Microsoft Entra ID app
2. Add credentials to `.env.local`
3. Sign in via sidebar button

## Database

The SQLite database contains sample D&D 2e content:
- **10 Spells**: Magic Missile, Fireball, Lightning Bolt, etc.
- **10 Monsters**: Goblin, Orc, Troll, Wyvern, etc.
- **4 Classes**: Fighter, Wizard, Cleric, Thief
- **5 Items**: Magic weapons, potions, rings
- **3 Rules**: Initiative, saving throws, spell casting

The database is automatically initialized on first run via `/api/db/init`.

## Backend Integration (Future)

The codebase includes TODO comments for future backend integration:

```typescript
// TODO: Backend integration - Real RAG pipeline
// Current: Mock responses from SQLite
// Future: POST /api/v1/rag/query with vector search
```

When the backend is ready:
1. Update `/api/query/route.ts` to call backend API
2. Replace SQLite queries with backend RAG calls
3. Enable auth-gated features with `<ProtectedFeature enabled={true}>`
4. Sync chat history to backend database

## Development

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

### Type Check

```bash
npx tsc --noEmit
```

## Customization

### Theme Colors

Edit `app/globals.css` to change the dark fantasy color palette.

### Fonts

Edit `app/layout.tsx` to change medieval fonts (Cinzel, Spectral, Fira Code).

### Database Content

Edit `lib/db/seed.ts` to add more D&D content.

## License

This project is for educational and demonstration purposes.
