# D&D 2nd Edition RAG Frontend

## Project Overview
Build a ChatGPT/Claude-style conversational interface for querying D&D 2nd Edition content using RAG (Retrieval Augmented Generation). Dark fantasy aesthetic with medieval typography, hard edges, and a clean chat-first layout.

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Auth**: Auth.js (NextAuth) with Microsoft provider
- **Database**: SQLite (better-sqlite3) for mock data
- **State Management**: React Context + hooks
- **UI Components**: shadcn/ui (customized for dark fantasy theme)
- **Icons**: Lucide React
- **Fonts**: Medieval/fantasy-inspired serifs (Cinzel, IM Fell English, Spectral, or similar)

## Design Requirements

### Visual Style (ChatGPT/Claude Layout)
- **Color Palette**:
  - App background: `#0a0a0a` to `#1a1a1a` (deep black)
  - Sidebar background: `#171717` to `#1f1f1f`
  - Message bubbles: `#2a2520` (user), `#1a1a1a` (assistant)
  - Accent: `#8b4513` (saddle brown), `#cd853f` (peru gold)
  - Text: `#e8d4b0` (parchment), `#ffffff` (headings/emphasis)
  - Borders: `#4a3520` (aged leather), `#2d2d2d` (subtle dividers)
- **Typography**:
  - Headings/Titles: Medieval serif (Cinzel, IM Fell English SC, or similar)
  - Body text: Readable serif or sans-serif (Spectral, Inter)
  - Code blocks: Fira Code or JetBrains Mono
- **UI Elements**:
  - Hard edges (0-2px border radius maximum)
  - Sharp, clean lines for modern feel with medieval typography accent
  - Icon-based navigation (d20, book, scroll icons)
  - Minimal ornamentation (let typography carry the theme)

### Layout Structure (ChatGPT-style)
```
┌─────────────┬───────────────────────────────────────┐
│             │  HEADER (current chat title)          │
│  SIDEBAR    ├───────────────────────────────────────┤
│             │                                       │
│  [+ New]    │         MESSAGE AREA                  │
│             │                                       │
│  Recent     │  ┌─────────────────────────────┐     │
│  Chats      │  │ User message bubble         │     │
│             │  └─────────────────────────────┘     │
│  - Chat 1   │                                       │
│  - Chat 2   │  ┌─────────────────────────────┐     │
│  - Chat 3   │  │ Assistant message           │     │
│             │  │ (with D&D content)          │     │
│  [User]     │  └─────────────────────────────┘     │
│  [Settings] │                                       │
│             │  ┌─────────────────────────────┐     │
│             │  │ Input box with send button  │     │
│             │  └─────────────────────────────┘     │
└─────────────┴───────────────────────────────────────┘
```

**Key Layout Features:**
- **Left Sidebar** (~260px fixed):
  - New chat button at top
  - Scrollable chat history
  - User profile at bottom
  - Collapsible on mobile (hamburger)
- **Main Chat Area**:
  - Full-width messages
  - User messages right-aligned
  - Assistant messages left-aligned (full width)
  - Markdown rendering for D&D content
- **Input Area** (fixed at bottom):
  - Auto-expanding textarea
  - Send button (arrow icon)
  - Shortcut hints (Shift+Enter for new line)

## Core Features

### 1. Authentication (Auth.js + Microsoft)
- **Setup**: 
  - Configure Auth.js with Microsoft Entra ID (Azure AD) provider
  - Prepare for future backend Microsoft identity integration
- **Components**:
  - Sign In button in sidebar bottom
  - User avatar/name display when logged in
  - Sign out option in user menu
- **Access Control**:
  - ALL features accessible without login (for now)
  - Create `<ProtectedFeature enabled={false}>` wrapper component
  - Store chat history in localStorage if not logged in
  - Future: sync to backend when authenticated
- **Session Management**:
  - Use Auth.js session provider
  - Persist user preferences locally

### 2. Chat Interface (Primary UI)
- **Chat Sessions**:
  - Create new chat with "+ New Chat" button
  - Auto-title chats based on first query (e.g., "Fireball Spell Query")
  - Store chat history in SQLite (local mock DB)
  - Load previous chats from sidebar
- **Message Display**:
  - User messages: Right-aligned, compact
  - Assistant messages: Full-width, rich content
  - Markdown rendering (tables, lists, bold, italic)
  - Syntax highlighting for stat blocks
  - Loading indicator (typing animation)
- **Input Area**:
  - Auto-expanding textarea (1-5 lines)
  - Placeholder: "Ask about spells, monsters, classes, rules..."
  - Send button (disabled when empty)
  - Enter to send, Shift+Enter for new line
  - Character counter (optional)

### 3. D&D Content Rendering
- **Message Types**:
  - **Plain Answer**: Natural language response
  - **Spell Card**: Formatted spell info (name, level, school, components, etc.)
  - **Monster Stat Block**: Classic AD&D 2e layout
  - **Class Info**: Progression tables, abilities
  - **Item Details**: Description, properties, value
  - **Rule Explanation**: Formatted rules text with examples
- **Rich Content Components**:
  - Collapsible sections (click to expand/collapse)
  - Tables with alternating row colors
  - Icon badges for content type (spell, monster, etc.)
  - Source citations at bottom ("Source: PHB p.142")
- **Actions**:
  - Copy button for stat blocks
  - "Ask follow-up" button (fills input with context)
  - Bookmark/save content (localStorage → future DB)

### 4. Sidebar Features
- **Chat Management**:
  - Group chats by date (Today, Yesterday, Last 7 Days, etc.)
  - Rename chat (double-click title)
  - Delete chat (hover → trash icon)
  - Search chat history (future enhancement marker)
- **Quick Actions**:
  - "Browse Spells" (opens chat with spell list)
  - "Random Monster" (gets random encounter)
  - "Class Picker" (character creation helper)
- **Settings Panel** (bottom icon):
  - Toggle theme (dark/light - default dark)
  - Font size adjustment
  - Clear all data
  - About/Version info

### 5. RAG Query Handling (Mock Implementation)
- **Query Processing**:
  - Detect query type (spell lookup, rule question, comparison, etc.)
  - Fetch relevant mock data from SQLite
  - Format response with rich content components
  - Add simulated delay (500-1000ms) for realistic feel
- **Context Awareness**:
  - Track conversation history (last 5 messages)
  - Reference previous queries ("As I mentioned earlier...")
  - Handle follow-ups ("Tell me more about that spell")
- **Mock Response Types**:
  - Direct lookup: "What is Fireball?" → Spell card
  - Comparison: "Compare Fireball and Lightning Bolt" → Table
  - Explanation: "How does initiative work?" → Rules text
  - List: "Show me 3rd level wizard spells" → Scrollable list
  - Random: "Give me a random monster" → Stat block

## File Structure
```
client/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Main chat interface
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/route.ts  # Auth.js handler
│   │   ├── chat/
│   │   │   ├── route.ts        # Create new chat
│   │   │   └── [id]/route.ts   # Get/update specific chat
│   │   └── query/
│   │       └── route.ts        # RAG query endpoint (mock)
│   └── globals.css
├── components/
│   ├── auth/
│   │   ├── SignInButton.tsx
│   │   ├── UserProfile.tsx
│   │   └── ProtectedFeature.tsx
│   ├── chat/
│   │   ├── ChatInterface.tsx   # Main chat component
│   │   ├── MessageList.tsx     # Scrollable message area
│   │   ├── Message.tsx         # Individual message bubble
│   │   ├── InputArea.tsx       # Textarea + send button
│   │   └── TypingIndicator.tsx
│   ├── sidebar/
│   │   ├── Sidebar.tsx         # Full sidebar component
│   │   ├── ChatHistory.tsx     # List of previous chats
│   │   ├── ChatHistoryItem.tsx # Individual chat item
│   │   └── UserMenu.tsx        # Bottom user section
│   ├── content/
│   │   ├── SpellCard.tsx       # Spell display component
│   │   ├── MonsterStatBlock.tsx # Monster stats
│   │   ├── ClassInfo.tsx       # Class details
│   │   ├── ItemCard.tsx        # Item display
│   │   └── RuleText.tsx        # Formatted rules
│   └── ui/                     # shadcn components
├── lib/
│   ├── auth.ts                 # Auth.js configuration
│   ├── db/
│   │   ├── schema.ts           # SQLite schema definitions
│   │   ├── seed.ts             # Seed script for mock data
│   │   └── queries.ts          # Database query functions
│   ├── rag/
│   │   ├── query-handler.ts    # Process RAG queries (mock)
│   │   ├── content-formatter.ts # Format responses
│   │   └── context-manager.ts  # Track conversation context
│   ├── types.ts                # TypeScript types
│   └── utils.ts
├── data/
│   └── dnd2e.db               # SQLite database file
└── public/
    ├── fonts/                  # Custom medieval fonts
    └── icons/                  # D&D-themed icons
```

## Implementation Steps

### Phase 1: Setup & Foundation
1. Initialize Next.js 14 with TypeScript
2. Install dependencies:
```bash
   npm npm install tailwindcss next-auth better-sqlite3
   npm install @types/better-sqlite3 -D
   npm install lucide-react clsx tailwind-merge
   npx shadcn-ui@latest init
```
3. Configure Tailwind with custom dark fantasy theme
4. Set up medieval fonts (Google Fonts or local):
   - Headings: Cinzel, IM Fell English SC, or similar
   - Body: Spectral, Lora, or fallback to system serif
5. Create base layout with sidebar + main area

### Phase 2: Database Setup
1. Create SQLite schema (`lib/db/schema.ts`):
```typescript
   // Tables:
   // - spells (id, name, level, school, components, range, duration, casting_time, 
   //           area_of_effect, saving_throw, description, source_book, source_page)
   // - monsters (id, name, frequency, no_appearing, armor_class, move, hit_dice, 
   //             attacks, damage, special_attacks, special_defenses, magic_resistance,
   //             intelligence, alignment, size, morale, xp_value, description, 
   //             source_book, source_page)
   // - classes (id, name, description, prime_requisites, hit_die, allowed_alignments,
   //            allowed_races, source_book, source_page)
   // - items (id, name, type, description, value, weight, source_book, source_page)
   // - rules (id, category, title, content, source_book, source_page)
   // - chats (id, title, created_at, updated_at, user_id)
   // - messages (id, chat_id, role, content, timestamp)
```

2. Create comprehensive seed data (`lib/db/seed.ts`):
   - **50+ Spells**: Mix of levels 1-9, all schools
   - **30+ Monsters**: Common to rare, various CR
   - **All Core Classes**: Fighter, Wizard, Cleric, Thief, Ranger, Paladin, Druid, etc.
   - **20+ Magic Items**: Weapons, armor, wondrous items
   - **Key Rules**: Combat, saving throws, spell casting, ability checks
   
3. Create query functions (`lib/db/queries.ts`):
```typescript
   // Functions:
   // - searchSpells(query: string, level?: number)
   // - getSpellById(id: string)
   // - searchMonsters(query: string, hdRange?: [number, number])
   // - getClassByName(name: string)
   // - searchContent(query: string, type?: ContentType)
   // - getRandomMonster()
   // - saveChat(chat: Chat)
   // - getChatHistory(userId?: string)
   // - saveMessage(message: Message)
```

### Phase 3: Auth Integration
1. Set up Auth.js configuration (`lib/auth.ts`):
```typescript
   import NextAuth from "next-auth"
   import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id"
   
   export const { handlers, auth, signIn, signOut } = NextAuth({
     providers: [
       MicrosoftEntraID({
         clientId: process.env.AUTH_MICROSOFT_ENTRA_ID_CLIENT_ID,
         clientSecret: process.env.AUTH_MICROSOFT_ENTRA_ID_CLIENT_SECRET,
         tenantId: process.env.AUTH_MICROSOFT_ENTRA_ID_TENANT_ID,
       }),
     ],
     // Configure for future backend integration
   })
```

2. Create auth API route (`app/api/auth/[...nextauth]/route.ts`)

3. Build auth components:
   - `SignInButton.tsx`: Microsoft sign-in button
   - `UserProfile.tsx`: Display user info in sidebar
   - `ProtectedFeature.tsx`: Wrapper with `enabled={false}` prop

4. Add session provider to root layout

### Phase 4: Chat Interface
1. Build `ChatInterface.tsx` (main component):
   - Message state management
   - Handle user input
   - Call mock RAG API
   - Render messages

2. Create `MessageList.tsx`:
   - Virtualized scrolling (react-window or native)
   - Auto-scroll to bottom on new message
   - Smooth animations

3. Build `Message.tsx`:
   - User/assistant styling
   - Markdown rendering (react-markdown)
   - Rich content component switching
   - Copy/bookmark actions

4. Create `InputArea.tsx`:
   - Auto-expanding textarea
   - Send button with loading state
   - Keyboard shortcuts
   - Paste handling

5. Add `TypingIndicator.tsx` (animated dots)

### Phase 5: Sidebar Implementation
1. Build `Sidebar.tsx`:
   - Fixed width (260px)
   - Collapsible on mobile
   - Smooth slide animation

2. Create `ChatHistory.tsx`:
   - Group by date (Today, Yesterday, etc.)
   - Infinite scroll or pagination
   - Empty state ("No chats yet")

3. Build `ChatHistoryItem.tsx`:
   - Hover actions (rename, delete)
   - Active state styling
   - Truncate long titles

4. Create `UserMenu.tsx`:
   - User avatar (initials or photo)
   - Sign out button
   - Settings link

5. Add "New Chat" button (prominent at top)

### Phase 6: D&D Content Components
1. Create `SpellCard.tsx`:
```typescript
   // Display:
   // - Spell name (heading)
   // - Level & school (badges)
   // - Components, range, duration, etc. (table)
   // - Description (formatted text)
   // - Source citation
```

2. Build `MonsterStatBlock.tsx`:
```typescript
   // Classic AD&D 2e format:
   // - Name & frequency
   // - Stats block (AC, HD, Move, etc.)
   // - Attacks & damage
   // - Special abilities
   // - Description
   // - XP value
```

3. Create other content components:
   - `ClassInfo.tsx`: Tables for progression
   - `ItemCard.tsx`: Item properties
   - `RuleText.tsx`: Formatted rules with examples

4. Add collapsible sections for long content

5. Style with medieval typography and hard edges

### Phase 7: RAG Query Handler (Mock)
1. Build `query-handler.ts`:
```typescript
   // Process query types:
   // - Direct lookup: "What is Fireball?"
   // - List: "Show me 3rd level spells"
   // - Comparison: "Compare X and Y"
   // - Random: "Random monster"
   // - Explanation: "How does X work?"
   // - Follow-up: Use conversation context
```

2. Create `content-formatter.ts`:
   - Format database results into message content
   - Choose appropriate component (SpellCard, StatBlock, etc.)
   - Add source citations

3. Build `context-manager.ts`:
   - Track last N messages
   - Extract relevant context
   - Handle follow-up questions

4. Create API route (`app/api/query/route.ts`):
   - Receive query + context
   - Call query handler
   - Add simulated delay
   - Return formatted response

5. Implement mock responses for edge cases:
   - "I don't know" for out-of-scope
   - "Did you mean X?" for typos
   - Suggestions for unclear queries

### Phase 8: Chat Persistence
1. Create chat CRUD API routes:
   - `POST /api/chat`: Create new chat
   - `GET /api/chat`: List user's chats
   - `GET /api/chat/[id]`: Get specific chat
   - `DELETE /api/chat/[id]`: Delete chat
   - `PATCH /api/chat/[id]`: Rename chat

2. Implement localStorage fallback:
   - Save chats locally if not logged in
   - Migrate to DB on login (future)

3. Add optimistic updates:
   - Instant UI updates
   - Background sync

### Phase 9: Polish & UX
1. Add loading states:
   - Skeleton screens for chat history
   - Typing indicator for responses
   - Button loading spinners

2. Implement error handling:
   - Toast notifications for errors
   - Retry buttons
   - Graceful degradation

3. Responsive design:
   - Mobile: Hamburger sidebar, full-width chat
   - Tablet: Collapsible sidebar
   - Desktop: Fixed sidebar

4. Accessibility:
   - Keyboard navigation (tab, arrow keys)
   - ARIA labels
   - Focus management
   - Screen reader support

5. Animations:
   - Message slide-in
   - Sidebar collapse
   - Smooth scrolling
   - Loading transitions

6. Performance:
   - Lazy load chat history
   - Debounce search
   - Optimize re-renders (React.memo)

### Phase 10: Testing & Documentation
1. Test auth flow (sign in/out)
2. Test chat creation/deletion
3. Test all query types with mock data
4. Test responsive layouts
5. Add TODO comments for backend integration
6. Document environment variables
7. Write README with setup instructions

## Technical Requirements

### TypeScript Types
```typescript
// Core types
type ContentType = 'spell' | 'class' | 'race' | 'monster' | 'item' | 'rule';

interface Spell {
  id: string;
  name: string;
  level: number;
  school: string;
  components: string;
  range: string;
  duration: string;
  casting_time: string;
  area_of_effect: string;
  saving_throw: string;
  description: string;
  source_book: string;
  source_page: number;
}

interface Monster {
  id: string;
  name: string;
  frequency: string;
  no_appearing: string;
  armor_class: number;
  move: string;
  hit_dice: string;
  attacks: string;
  damage: string;
  special_attacks?: string;
  special_defenses?: string;
  magic_resistance?: string;
  intelligence: string;
  alignment: string;
  size: string;
  morale: string;
  xp_value: number;
  description: string;
  source_book: string;
  source_page: number;
}

interface Chat {
  id: string;
  title: string;
  created_at: Date;
  updated_at: Date;
  user_id?: string;
}

interface Message {
  id: string;
  chat_id: string;
  role: 'user' | 'assistant';
  content: string | RichContent;
  timestamp: Date;
}

interface RichContent {
  type: ContentType;
  data: Spell | Monster | any;
  formatted: string; // Markdown or HTML
}

interface RAGQuery {
  query: string;
  context: Message[];
  chat_id: string;
}

interface RAGResponse {
  content: RichContent;
  sources: string[];
  follow_ups?: string[];
}
```

### Database Schema (SQLite)
```sql
-- Spells table
CREATE TABLE spells (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  level INTEGER NOT NULL,
  school TEXT NOT NULL,
  components TEXT NOT NULL,
  range TEXT,
  duration TEXT,
  casting_time TEXT,
  area_of_effect TEXT,
  saving_throw TEXT,
  description TEXT NOT NULL,
  source_book TEXT,
  source_page INTEGER
);

-- Monsters table
CREATE TABLE monsters (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  frequency TEXT,
  no_appearing TEXT,
  armor_class INTEGER,
  move TEXT,
  hit_dice TEXT,
  attacks TEXT,
  damage TEXT,
  special_attacks TEXT,
  special_defenses TEXT,
  magic_resistance TEXT,
  intelligence TEXT,
  alignment TEXT,
  size TEXT,
  morale TEXT,
  xp_value INTEGER,
  description TEXT,
  source_book TEXT,
  source_page INTEGER
);

-- Classes table (simplified)
CREATE TABLE classes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  prime_requisites TEXT,
  hit_die TEXT,
  allowed_alignments TEXT,
  allowed_races TEXT,
  source_book TEXT,
  source_page INTEGER
);

-- Items table
CREATE TABLE items (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT,
  description TEXT,
  value TEXT,
  weight TEXT,
  source_book TEXT,
  source_page INTEGER
);

-- Rules table
CREATE TABLE rules (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  source_book TEXT,
  source_page INTEGER
);

-- Chats table
CREATE TABLE chats (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  user_id TEXT
);

-- Messages table
CREATE TABLE messages (
  id TEXT PRIMARY KEY,
  chat_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  timestamp INTEGER NOT NULL,
  FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE
);

-- Indexes
CREATE INDEX idx_spells_level ON spells(level);
CREATE INDEX idx_spells_name ON spells(name);
CREATE INDEX idx_monsters_name ON monsters(name);
CREATE INDEX idx_chats_user ON chats(user_id);
CREATE INDEX idx_messages_chat ON messages(chat_id);
```

### Seed Data Requirements (Comprehensive)
Include minimum of:
- **50 Spells**:
  - Levels 1-9 (at least 5 per level)
  - All schools (Abjuration, Conjuration, Divination, Enchantment, Evocation, Illusion, Necromancy, Transmutation)
  - Iconic spells: Magic Missile, Fireball, Lightning Bolt, Wish, etc.
- **30 Monsters**:
  - Low HD (1-3): Goblin, Orc, Skeleton, Zombie
  - Medium HD (4-7): Ogre, Troll, Wyvern, Basilisk
  - High HD (8+): Dragon, Beholder, Lich, Demon
- **8 Core Classes**:
  - Fighter, Wizard, Cleric, Thief
  - Ranger, Paladin, Druid, Bard
  - Include progression tables (XP, HP, THAC0)
- **20 Magic Items**:
  - Weapons: +1 Sword, Flaming Sword, etc.
  - Armor: +1 Chain Mail, Shield +2
  - Wondrous: Ring of Protection, Cloak of Invisibility
  - Potions: Healing, Flying, etc.
- **Key Rules Sections**:
  - Combat (initiative, attack rolls, damage)
  - Saving throws
  - Spell casting
  - Ability checks
  - Experience points

### Responsive Breakpoints
- **Mobile**: < 640px
  - Sidebar hidden by default (hamburger menu)
  - Full-width messages
  - Bottom input area
- **Tablet**: 640px - 1024px
  - Collapsible sidebar (overlay or push)
  - Adjusted message width
- **Desktop**: > 1024px
  - Fixed sidebar (always visible)
  - Max-width messages for readability

### Accessibility Requirements
- **Keyboard Navigation**:
  - Tab through all interactive elements
  - Enter to send message
  - Esc to close modals/menus
  - Arrow keys for chat history
- **Screen Readers**:
  - ARIA labels on all buttons
  - ARIA live regions for new messages
  - Semantic HTML (nav, main, aside)
- **Visual**:
  - Color contrast ratio ≥ 4.5:1
  - Focus indicators on all interactive elements
  - No reliance on color alone for meaning
- **Text**:
  - Font size adjustable
  - Line height 1.5+ for readability

## Future Backend Integration Points
Mark these with `// TODO: Backend integration` comments:

1. **Auth**:
```typescript
   // TODO: Backend integration - Microsoft Entra ID token validation
   // Current: Auth.js with local session
   // Future: Pass JWT to backend API
```

2. **Chat Persistence**:
```typescript
   // TODO: Backend integration - Sync chats to backend DB
   // Current: SQLite local mock DB
   // Future: POST /api/v1/chats, GET /api/v1/chats/:id
```

3. **RAG Queries**:
```typescript
   // TODO: Backend integration - Real RAG pipeline
   // Current: Mock responses from SQLite
   // Future: POST /api/v1/rag/query with vector search
```

4. **User Data**:
```typescript
   // TODO: Backend integration - Sync user preferences
   // Current: localStorage
   // Future: GET/PUT /api/v1/user/preferences
```

5. **Protected Features**:
```typescript
   // TODO: Backend integration - Enable auth-gated features
   // Current: <ProtectedFeature enabled={false}>
   // Future: <ProtectedFeature enabled={true}> with role checks
```

## Environment Variables
```env
# Auth.js (Microsoft Entra ID)
AUTH_SECRET=your-secret-here-generate-with-openssl
AUTH_MICROSOFT_ENTRA_ID_CLIENT_ID=your-client-id
AUTH_MICROSOFT_ENTRA_ID_CLIENT_SECRET=your-client-secret
AUTH_MICROSOFT_ENTRA_ID_TENANT_ID=your-tenant-id

# Database
DATABASE_URL=file:./data/dnd2e.db

# Future: Backend API
# NEXT_PUBLIC_API_URL=http://localhost:8000
# API_SECRET_KEY=your-api-secret
```

## Design Inspiration
- **ChatGPT**: Clean chat layout, sidebar navigation, message styling
- **Claude**: Elegant typography, message formatting, code blocks
- **D&D Beyond**: Dark theme, medieval fonts for headings
- **AD&D 2e PHB**: Classic stat block layouts, table formatting

## Success Criteria
- [ ] ChatGPT-style layout with sidebar + main chat area
- [ ] Medieval typography on headings (serif fonts)
- [ ] Hard edges (minimal border radius)
- [ ] Auth.js configured with Microsoft provider (not enforced yet)
- [ ] SQLite database with 50+ spells, 30+ monsters, 8 classes, 20 items
- [ ] Chat creation, persistence, and history
- [ ] Rich D&D content rendering (spells, monsters, etc.)
- [ ] Mock RAG responses with realistic delays
- [ ] Fully responsive (mobile to desktop)
- [ ] Accessibility compliant (WCAG 2.1 AA)
- [ ] Clear TODO markers for backend integration
- [ ] Smooth animations and loading states

## Notes
- Use `better-sqlite3` (synchronous) for simplicity in dev
- Consider `react-markdown` for message rendering
- Use `clsx` or `cn()` for conditional classes
- Implement auto-save for draft messages (localStorage)
- Add keyboard shortcut overlay (Cmd+K or Ctrl+K)
- Consider adding a "quick actions" menu (slash commands like `/spell`, `/monster`)
- Font loading: Use `next/font` for optimal performance
- Consider adding sound effects (dice roll on send) with mute toggle

## Fonts Guidance
Choose medieval-inspired serif fonts with good readability:
- **Primary heading option**: Cinzel (Google Fonts) - elegant, medieval capitals
- **Alternative heading**: IM Fell English SC - authentic old-style
- **Body text option 1**: Spectral - readable serif with character
- **Body text option 2**: Lora - slightly more modern but warm
- **Fallback**: Georgia, "Times New Roman", serif

Apply fonts sparingly:
- Medieval fonts on: App title, section headers, content titles
- Standard serif/sans on: Body text, chat messages, UI labels
- This creates visual hierarchy without sacrificing readability