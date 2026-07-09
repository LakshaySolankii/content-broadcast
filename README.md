# Content Broadcasting System - Educational Platform

A production-ready frontend for managing educational content broadcasting with role-based access control for teachers and principals.

## Tech Stack
yes it is urgent

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19, Tailwind CSS, shadcn/ui
- **Forms:** React Hook Form + Zod validation
- **HTTP:** Axios (mock API included)
- **State:** React Context + custom hooks
- **Icons:** Lucide React
- **Notifications:** react-hot-toast

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
cd content-broadcast
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm start
```

## Demo Credentials

| Role      | Email                   | Password    |
|-----------|-------------------------|-------------|
| Teacher   | teacher@school.com      | password123 |
| Teacher 2 | teacher2@school.com     | password123 |
| Principal | principal@school.com    | password123 |

## Features

### Authentication
- Email/password login with validation
- JWT token storage (localStorage)
- Role-based routing (Teacher / Principal)
- Protected routes with auto-redirect


### Teacher Module
- **Dashboard:** Stats overview (total, pending, approved, rejected)
- **Upload Content:** Form with file preview, Zod validation, loading/success states
- **My Content:** List with status badges, rejection reasons

### Principal Module
- **Dashboard:** Institution-wide stats
- **Pending Approvals:** Approve/reject with mandatory reason modal
- **All Content:** Search + status filter


### Public Live Page
- Route: `/live/:teacherId`
- Shows active approved content
- Auto-rotation between items
- Polling for updates (30s interval)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── login/              # Login page
│   ├── teacher/            # Teacher module (protected)
│   │   ├── upload/         # Upload content form
│   │   └── my-content/     # View submitted content
│   ├── principal/          # Principal module (protected)
│   │   ├── pending/        # Approve/reject content
│   │   └── all-content/    # View all with filters
│   └── live/[teacherId]/   # Public live broadcast page
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── common/             # Shared components (StatsCard, EmptyState, etc.)
│   └── auth/               # Auth-related components
├── context/                # React Context (AuthContext)
├── hooks/                  # Custom hooks (useAsync, useFetch)
├── layouts/                # Navbar, Sidebar, DashboardLayout
├── services/               # API service layer + mock API
├── utils/                  # Constants, storage helpers
└── lib/                    # Utility functions (cn)
```

## Architecture

- **Service Layer:** All API calls go through `services/` - never inside components
- **Mock API:** Full mock implementation in `services/mock-api.js` with realistic delays
- **Custom Hooks:** `useFetch` for data loading, `useAsync` for actions
- **Protected Routes:** `ProtectedRoute` component wraps role-restricted layouts
- **Clean Separation:** Components handle UI, services handle data, hooks handle logic

## Switching to Real API

1. Set `NEXT_PUBLIC_API_URL` in `.env.local`
2. Update service files to use `apiClient` instead of `mockApi`
3. No component changes required
