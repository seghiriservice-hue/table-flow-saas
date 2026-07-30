# TableFlow
**Enterprise-Grade Multi-Tenant Restaurant Ordering SaaS Platform**

## 🚀 Overview
TableFlow is a modular, scalable, and maintainable SaaS platform designed to serve thousands of restaurants globally. It features a strict multi-tenant architecture with complete data isolation, role-based access control, and a rich ecosystem of restaurant tools ranging from QR ordering to kitchen display systems.

## 💻 Tech Stack
- Next.js (App Router)
- TypeScript
- Supabase
- PostgreSQL
- Tailwind CSS
- shadcn/ui
- React Query

## 🏗️ Architecture
The platform implements a strict Five-Layer Architecture:
1. **Core**: Domain contracts, types, and events.
2. **Infrastructure**: Database adapters, storage, realtime.
3. **Shared**: Cross-cutting UI components and utilities.
4. **Features**: Vertical slices containing domain logic (Orders, Menu, Inventory).
5. **UI / App**: Routing, layouts, and pages.

## 🗺️ Development Roadmap
See [docs/roadmap.md](docs/roadmap.md) for details on feature implementation phases.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Phase 2 Scaffold
Project scaffolded with Next.js 15, React 19, Tailwind CSS, shadcn/ui, ESLint, Prettier, and Husky.


## Phase 3: Core Implementation
Status: Planning Phase 3, ready for execution.
