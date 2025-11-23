# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server (runs on port 3000)
- `npm run build` - Build for production (includes TypeScript check)
- `npx vue-tsc --noEmit` - Type checking only
- `npm run tauri dev` - Run as desktop app
- `npm run tauri build` - Build desktop app

## Project Architecture

This is a **weekly asset tracking application** built with Tauri + Vue 3 + TypeScript. The app helps users record their account balances weekly (with Sunday as the first day of the week).

### Core Data Model

- **Account**: Represents financial accounts (bank cards, cash, stocks, etc.)
  - Types: 'bank', 'cash', 'stock', 'other'
  - Stored in localStorage via `StorageService`

- **WeeklyRecord**: Weekly balance snapshots for each account
  - `weekStartDate`: Always Sunday date for the week
  - Links to Account via `accountId`

- **WeeklySummary**: Aggregated view of all accounts for a specific week

### Key Services & Components

- **StorageService** (`src/storage.ts`): Centralized data management using localStorage
  - Manages accounts and weekly records
  - Provides query methods for summaries and history
  - Includes sample data initialization

- **Type definitions** (`src/types.ts`): Complete TypeScript interfaces and utility functions
  - Date helpers: `getWeekStartDate()` handles Sunday-as-first-day logic
  - Currency formatting: `formatCurrency()` for CNY display
  - Account type helpers

### Component Architecture

- **App.vue**: Main container with navigation (Dashboard, Records, Accounts)
- **Dashboard.vue**: Overview with total assets, distribution charts, recent history
- **WeeklyRecordManager.vue**: Weekly balance recording and history viewing
- **AccountManager.vue**: CRUD operations for accounts

### Data Flow

1. All data persists in localStorage via StorageService
2. Components call StorageService methods for data operations
3. Date calculations use Sunday as week start (business requirement)
4. Currency display is CNY only (no internationalization needed)

### Port Configuration

- Development server configured for port 3000 (not 1420 default)
- Modified in `vite.config.ts` to avoid permission issues

### Tauri Integration

- Basic Tauri setup with opener plugin
- Backend Rust code is minimal (mainly boilerplate)
- All business logic implemented in TypeScript/Vue