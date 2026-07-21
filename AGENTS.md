# Project Information

This codebase is a web application built using TypeScript, React, and various junokit components.

- Language: TypeScript
- Frontend Framework: React
- UI components library: junokit, used for building the UI components like buttons, modals, inputs, etc.
- Backend layer: Supabase. an open-source Firebase alternative used for backend services like authentication, database, and storage.
- State management: nanostores
- Router: @nanostores/router
- Date library: date-fns
- Charts library: recharts
- Icons library: junokit <Icon/> component. Do not use iconoir or react-icons or other packages directly.

**Important**: Do not use `iconoir-react` or `react-icons` packages. Use junokit components only.

# Project Structure

Each source directory contains a README.md explaining its purpose:

- `/src/api` - API client and endpoint functions
- `/src/assets` - Imported static assets (processed by Vite)
- `/src/components` - Reusable React components
- `/src/hooks` - Custom React hooks
- `/src/lib` - Framework-agnostic utilities
- `/src/pages` - Route-level page components (presentation/composition only)
- `/src/stores` - Global state with nanostores (use `$` prefix convention)
- `/src/router` - Global client-side router using [nanostores/router](https://github.com/nanostores/router).

Refer to individual README files for specific guidelines.

# Project Instructions

## Code Style

- Use ES modules (import/export) syntax, not CommonJS (require)
- Use TypeScript strict mode for all files
- Prefer functional components in React
- Run `npm check` before committing
- Be sure to typecheck when you’re done making a series of code changes
- Be sure to run check command to lint and format the changes
- Prefer short one-word variable names. Avoid abbreviations: use `current` instead of `cur`.
- Do not add any comments to generated code by default.
- Import only specific functions. Don’t import everything.
- Don’t use `export default`.
- Use discriminant union in types: `{ missing: true } | { missing: false, content: string }` instead of `{ missing: boolean, content?: string }`.
- Do not create variable which you will use in single place.
- Never change `biome.json`. Always change code to fix found issues.
- Never use `as any`.
- Always merge type and regular import.

## Architecture

- Follow the existing folder pattern
- Keep business logic separate from presentation
- Avoid adding dependencies
- Always use UI Components from components/junokit folder, don't create custom if junokit provides it

## Commands

- Build: `npm run build`
- Dev server: `npm run dev`
- Lint, Style & Format check: `npm run check`

# Bash commands

- npm run build: Build the project
- npm run check: Lint and format the project
