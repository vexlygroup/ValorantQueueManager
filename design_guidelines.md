# Valorant Queue Platform - Design Guidelines

## Design Approach
**Reference-Based**: Inspired by Gamers Club aesthetic with gaming-focused dark theme, competitive feel, and esports-grade UI polish. The design should evoke high-stakes competitive gaming while maintaining clarity and usability.

---

## Color System

### Core Palette
- **Background Primary**: `#0B0E14` (--bg-900)
- **Background Secondary**: `#111522` (--bg-800, for cards)
- **Text Primary**: `#E6EAF7` (--ink-100)
- **Text Secondary**: `#9BA4C7` (--ink-400)
- **Primary Action**: `#6B00F6` (vibrant purple)
- **Primary Hover**: `#5A00CD` (--primary-600)
- **Secondary Accent**: `#68D0D6` (teal, for highlights)
- **Warning**: `#F66D18`
- **Success**: `#28C76F`
- **Border Subtle**: `#242B3D` (--stroke)
- **Border Strong**: `#2E3650` (--stroke-strong)

---

## Typography

**Font Family**: Montserrat (Light 300 / Regular 400 / Medium 500 / Bold 700)

### Scale
- **H1**: 28px / 36px line-height
- **H2**: 22px / 30px line-height
- **H3**: 18px / 26px line-height
- **Body**: 14px / 22px line-height
- **Micro**: 12px / 18px line-height

**Capitalization**: Use UPPERCASE only for CTAs, labels, and badges to create emphasis

---

## Layout & Spacing

### Spacing System
Use Tailwind units: **2, 4, 8, 12, 16, 20, 24, 32** (e.g., p-4, m-8, gap-12)

### Card System
- Border radius: **14-20px** for cards and modals
- Subtle shadow: blur 30px, alpha 0.25 for depth
- Always include **1px border** using --stroke for definition in dark theme

### Grid Layouts
- Team cards in fila: 2-4 column responsive grid
- Player lists: Single column with consistent spacing
- Map voting: 3-4 column grid on desktop, 2 on tablet, 1 on mobile

---

## Core Components

### Buttons
**Variants**: 
- Primary (purple solid), Secondary (teal outline), Ghost (ink-400 with bg-800 on hover), Danger (warning color)

**Specifications**:
- Height: 44-48px
- Icons: 18-20px, positioned left
- States: hover (brightness increase), focus ring 2px primary color, loading (subtle spinner)

### Badges
Solid chips with internal shadows for: "CAPITÃO", "EM BUSCA", "COMPLETO 5/5", "ATACANTE/DEFENSOR"

### Input Fields
- Include subtle icon (ghost style)
- Label: 12px above field
- Placeholder: --ink-400 color
- Active state: border changes to primary color with subtle glow

### Switches & Checkboxes
Teal accent with subtle glow effect when active/checked

---

## Navigation

### Sidebar
- **Collapsed**: 64-72px width, icon-only
- **Expanded**: 280px width with labels
- Vertical orientation with consistent icon sizing (24px)

### Header
Compact horizontal bar with: search field, notification bell, user avatar (right-aligned)

---

## Key Component Patterns

### CardTime (Team Cards in Queue)
- Top section: Captain avatar + team name + "CAPITÃO" badge
- Middle: Row of mini-avatars (5 slots max), team points total, empty slots shown with "+" symbol
- Bottom: Action buttons ("VER/ENTRAR") + status indicator ("3/5")
- States: disabled (when full), searching (purple pulse animation)

### Chat Components
- **Ephemeral Team Chat**: Header warning "Histórico será apagado ao avançar", minimal bubble design
- **System Messages**: Teal color to differentiate from player messages
- No repeated avatars for consecutive messages from same user

### Match Modal
Split panel showing **Time A vs Time B**, total points comparison, "Pareado" status, large ACEITAR/RECUSAR buttons with 15-second timer

### Map Voting Grid
- Tiles with map thumbnail + name + vote count
- Selected state: purple border (2-3px)
- Vote progress: teal progress bar
- 3-4 columns on desktop

### Pre-Game Panel
Three-column layout:
- **Left**: Time A roster with "ATACANTE/DEFENSOR" chip
- **Center**: Chat + timers + status messages
- **Right**: Time B roster
- Prominent "SAIR" button (ghost danger variant)

### Player Evaluation Matrix
Grid of 10 player cards (2-5 columns responsive), each with:
- Avatar, nickname, current points
- Three buttons: 👍 (positive) / 😐 (neutral) / 👎 (negative)
- Own card is disabled/dimmed

---

## Screens Overview

### 1. Login/Welcome
Hero layout with illustration (left) + authentication card (right). Primary CTA: "ENTRAR COM DISCORD", secondary: "ENTRAR COMO CONVIDADO"

### 2. Profile Setup
Centered card with Riot ID input (nick#TAG validation), display name, privacy toggle

### 3. Home/Queue (Fila)
Sidebar navigation + header with search/filters + grid of CardTime components + floating "CRIAR TIME" CTA

### 4. Team Lobby
Two-column: Left (team roster + actions), Right (ephemeral chat). Captain identified with badge and controls

### 5. Matchmaking
Modal overlay showing matched teams with acceptance flow

### 6. Pre-Game
Three-column layout with both teams visible, central chat, map voting interface after 10-second delay

### 7. Captain Master + Connection
Banner notification for selected captain, room code input field, checklist of 10 players with connection status (✅)

### 8. In-Match
Status screen showing map, sides (Atacante/Defensor), "PARTIDA FINALIZADA" button

### 9. Post-Match
Loading state → Stats table (K/D/A, points delta) → Player evaluation matrix

### 10. Player Profile
Hero section with avatar/level/points, tabbed interface (Estatísticas | Histórico), reputation bars showing positive/neutral/negative feedback

### 11. Ranking
Sticky header table with columns: #, Player, Level, Points, W/L ratio. Top 100 displayed

### 12. Admin Panel
Map management interface with toggle states (Ativo/Inativo) for rotation control

---

## Animations & Interactions
**Use sparingly** - prefer instant feedback over elaborate animations:
- Pulse effect for "searching" state
- Subtle fade-in for modals
- Smooth transitions for hover states (150-200ms)
- Loading spinners: minimal, teal-colored

---

## Images & Assets

### Icons
Use **Heroicons** (outline style for navigation, solid for actions) via CDN

### Player Avatars
Fetched from HenrikDev API, cached in database. Fallback: agent silhouette placeholder

### Map Thumbnails
Static images of Valorant maps, stored locally. Admin can update rotation but images are predefined

### Hero Section (Login)
Gaming-themed illustration showing stylized Valorant agents in competitive setting, purple/teal accent lighting

---

## States & Edge Cases

### Empty States
Illustration + encouraging message (e.g., "Nenhum time agora. Crie o seu e comece a busca")

### Error States
Toast notifications (top-right) with retry options for API failures

### Loading States
Skeleton screens for lists/cards, spinner with "Buscando..." text for API calls

### Disabled States
Reduced opacity (40%), cursor not-allowed, no hover effects

---

**Design Philosophy**: Create a premium esports experience that feels professional and competitive while maintaining clarity and usability. Every element should reinforce the high-stakes nature of ranked custom matches while keeping the interface accessible to all skill levels.