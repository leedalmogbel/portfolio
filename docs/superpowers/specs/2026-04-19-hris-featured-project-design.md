# Add HRIS as Top Featured Project

## Goal

Surface the user's self-built, multi-tenant HRIS SaaS as the most prominent project in the portfolio's featured list, with a secondary entry in the archive for consistency with how other live projects (e.g., Doshmate) are represented.

## Changes

All edits land in [lib/data.ts](../../../lib/data.ts).

### 1. `featuredProjects` — prepend new entry at index 0

```ts
{
  title: "HRIS — Multi-Tenant HR Platform",
  description:
    "Built from scratch as a multi-tenant HRIS SaaS currently powering 2 live clients. Features employee management, PH tax-compliant payroll (SSS, PhilHealth, Pag-IBIG, withholding), leave tracking, and automated biometric attendance via cloud vendor sync. Includes CSV/XLSX import templates for onboarding employees and punch logs, plus a superadmin layer for company provisioning.",
  tags: ["Next.js", "TypeScript", "Prisma", "Multi-tenant", "Docker"],
  role: "Fullstack",
  link: "https://hris.leedalmogbel.com",
},
```

Existing entries (Singapore Airlines, Hilton, SEAOIL, EIEV, DecenterNet, Doshmate) remain, shifted down by one.

### 2. `archiveProjects` — add 2025 entry

```ts
{ year: "2025", title: "HRIS", role: "Fullstack", tags: ["Next.js", "TypeScript", "Prisma", "Multi-tenant"], link: "https://hris.leedalmogbel.com" },
```

Placed at the top of the archive list to preserve reverse-chronological order.

## Non-goals

- No component changes — [app/components/Projects.tsx](../../../app/components/Projects.tsx) already renders from `featuredProjects` and the link + tag rendering handles every field on the new entry.
- No resume, sidebar, or archive component changes.
- No new assets or screenshots in this pass.

## Verification

- `npm run build` succeeds (type check passes).
- Visual check on `/` confirms HRIS renders first in Projects with a working external link arrow.
- Visual check on `/archive` confirms HRIS appears under 2025.
