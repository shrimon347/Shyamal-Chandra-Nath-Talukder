---
name: nextjs-feature
description: Scaffold or extend a frontend feature in this LMS Next.js app (frontend/) using the project's feature-based folder structure with Redux Toolkit + RTK Query (types → lib/validation → lib/api → lib/store → lib/hooks → components/<feature> → app/(protected)/<route>). Use whenever the user asks to create a new page, screen, feature, module, form, list, modal, API integration, or Redux slice in frontend/.
---

# Next.js Feature Skill (Redux Toolkit)

Every new frontend feature in `frontend/` MUST follow this structure and code style.
The folder layout mirrors github.com/ftanvir/koroch-koi-jai (dev branch, `frontend/`),
but **state uses Redux Toolkit + RTK Query instead of Zustand + SWR**.

Before writing code, read:
- [references/templates.md](references/templates.md): a full copy-ready feature (`course`)
- `frontend/AGENTS.md`: this is Next.js 16. Route guarding lives in `proxy.ts` (not `middleware.ts`). Check `node_modules/next/dist/docs/` when unsure.

## 1. Folder structure

```
frontend/
├── app/
│   ├── (auth)/                     # public auth pages (login, register) + centered layout
│   ├── (protected)/                # everything behind login (group name is not in the URL)
│   │   ├── layout.tsx              # <ProtectedRoute><DashboardLayout>
│   │   └── admin/
│   │       ├── page.tsx            # /admin (dashboard home)
│   │       └── <route>/page.tsx    # /admin/<route>: plural kebab-case, e.g. /admin/courses
│   ├── layout.tsx                  # ThemeProvider → StoreProvider → AuthHydration → Toaster
│   └── page.tsx                    # landing
├── components/
│   ├── ui/                         # shadcn primitives ONLY (generated; do not put feature code here)
│   ├── common/                     # shared, feature-agnostic (ThemeProvider, ThemeToggle, Pagination…)
│   ├── auth/                       # LoginForm, SignupForm, ProtectedRoute, AuthHydration
│   ├── dashboard/                  # dashboard widgets
│   │   └── layout/                 # DashboardLayout, AppSidebar, NavMain, NavUser, SiteHeader…
│   └── <feature>/                  # singular: course/, lesson/, enrollment/
│       ├── index.ts                # barrel export (required)
│       ├── <Feature>List.tsx
│       ├── <Feature>Card.tsx
│       ├── Create<Feature>Modal.tsx
│       └── Edit<Feature>Modal.tsx
├── lib/
│   ├── api/
│   │   ├── client.ts               # RTK Query apiSlice + baseQueryWithReauth (DO NOT duplicate)
│   │   └── <feature>.ts            # apiSlice.injectEndpoints(...) for one feature
│   ├── store/
│   │   ├── store.ts                # configureStore; register every slice reducer here
│   │   ├── hooks.ts                # useAppDispatch / useAppSelector
│   │   ├── StoreProvider.tsx
│   │   └── <feature>Slice.ts       # client/UI state only (modals, filters, selection)
│   ├── hooks/
│   │   └── use<Thing>.ts           # camelCase files, named exports (use-mobile.ts is shadcn's exception)
│   ├── validation/<feature>.ts     # zod schemas for forms
│   ├── config/navigation.ts        # sidebar items
│   ├── types/                      # UI/config-only types (navigation)
│   └── utils/                      # cn (index.ts), apiError.ts, formatters
├── types/
│   ├── api.ts                      # ApiResponse<T>, FieldErrors, ApiError, Pagination
│   └── <feature>.ts                # entity + request/response types
└── proxy.ts                        # server-side cookie guard for protected routes
```

## 2. Where things go (Redux mapping)

| Concern | File | Rule |
|---|---|---|
| Server data (fetch/create/update/delete) | `lib/api/<feature>.ts` | RTK Query `injectEndpoints`. Never `fetch()` in components. Never copy server data into a slice. |
| File upload with a progress bar | `lib/api/<feature>.ts` → `uploadMultipart()` from `lib/api/upload.ts` | XHR (fetch has no upload progress). Same auth and refresh behavior. Afterwards call `<feature>Api.util.invalidateTags([...])` |
| Cache invalidation | same file | `apiSlice.enhanceEndpoints({ addTagTypes: ["Course"] })`, then `providesTags` / `invalidatesTags` |
| UI state shared across components (modal open, selected id, filters) | `lib/store/<feature>Slice.ts` | `createSlice`; register the reducer in `store.ts` |
| Local UI state used by one component | `useState` in the component | Don't promote to Redux without a reason |
| Form validation | `lib/validation/<feature>.ts` | zod. Field names = Django serializer field names, so server errors map 1:1 |
| Form + mutation + toast + redirect logic | `lib/hooks/use<Action><Feature>.ts` | Returns `{ form, onSubmit, isLoading }`. Components stay presentational. |
| Types | `types/<feature>.ts` | Entity, `Create<Feature>Request`, `<Feature>ListResponse` (the `data` inside the envelope) |

Data flow: `Component → lib/hooks/useX → RTK Query endpoint (lib/api) → Django → ApiResponse<T> → transformResponse(r => r.data) → Component`

## 3. Workflow for a new feature

1. **Types**: create `types/<feature>.ts` (entity + request/response; reuse `ApiResponse`/`Pagination` from `types/api.ts`).
2. **Validation**: create `lib/validation/<feature>.ts` with zod schemas, and export `z.infer` form types from `types/<feature>.ts`.
3. **API**: create `lib/api/<feature>.ts`, using `enhanceEndpoints` for tags and `injectEndpoints` for queries and mutations. Unwrap the envelope with `transformResponse`. Export the generated hooks.
4. **Slice (only if needed)**: create `lib/store/<feature>Slice.ts` and add it to `reducer` in `lib/store/store.ts`.
5. **Hooks**: create `lib/hooks/use<Feature>s.ts` (list) and `lib/hooks/useCreate<Feature>.ts` / `useEdit<Feature>.ts` (form + mutation + toast).
6. **Components**: create `components/<feature>/…` plus `index.ts` barrel.
7. **Page**: create `app/(protected)/admin/<route>/page.tsx`. It stays thin: header + `<FeatureList />` + modals.
8. **Navigation**: add `{ label, path: "/admin/<route>", icon }` to `mainNavigation` in `lib/config/navigation.ts`.
9. **Guard**: nothing to do. `proxy.ts` already matches `/admin/:path*`. Only a protected route *outside* `/admin` needs a new matcher entry.
10. **Verify**: `npx tsc --noEmit` and `npm run lint` from `frontend/`.

## 4. Code style

- TypeScript strict, 4-space indent, double quotes, semicolons.
- Import order: react/next → third-party → `@/components` → `@/lib` → `@/types` → relative. Always use the `@/` alias across folders.
- **Files**: components PascalCase (`CourseCard.tsx`), hooks camelCase (`useCourses.ts`), slices `<feature>Slice.ts`, api/types/validation by singular feature name (`course.ts`).
- **Exports**: named exports everywhere (`export function CourseCard`). The exceptions are Next.js special files (`page.tsx`, `layout.tsx`) and slice reducers, which use `export default`.
- Every components folder has an `index.ts` barrel. Import from the barrel: `import { CourseList } from "@/components/course";`.
- `"use client"` only on components that use hooks, state or events. Pages are server components when possible.
- Add a module JSDoc header on api/hooks/slices/pages that explains the purpose (as in the reference).
- Long formatted text: `<RichTextEditor value onChange />` (via react-hook-form `<Controller>`) to edit and `<RichTextContent html />` to display, both from `@/components/common`. The backend must clean the HTML with `core.html.sanitize_rich_text` before saving.
- Password fields: always `<PasswordInput {...register("field")} />` from `@/components/common` (eye show/hide toggle), never `<Input type="password" />`.
- UI: build from `@/components/ui` (shadcn) + Tailwind tokens (`bg-muted`, `text-muted-foreground`). No hard-coded colors, so dark mode works. Icons come from `lucide-react`.
- Feedback: `toast` from `sonner`, shown bottom-right in default theme colors. Never pass `richColors` or color classes. Icons for success/error/info/warning come from the `<Toaster>` config (`components/ui/sonner.tsx`). For a custom toast, use `toast("Title", { description, icon: <LucideIcon className="size-4.5" /> })`. Errors: `getApiError(error)` + `applyServerErrors(form.setError, apiError, fields)` from `@/lib/utils/apiError`.
- Every list handles 4 states: **loading** (Skeleton), **error** (message + retry `refetch`), **empty**, and **data** (+ pagination).
- Never read or store the refresh token in JS. The access token lives only in `state.auth.accessToken`.

## 5. Authentication (do not change)

Auth is complete and documented in `frontend/AUTHENTICATION.md` (backend side: `backend/AUTHENTICATION.md`). Reuse it and don't rewrite it:
- `lib/api/client.ts`: adds the Bearer token and, on a 401, does one mutex-guarded refresh and retries.
- `lib/api/auth.ts`, `lib/store/authSlice.ts`, `types/auth.ts`, `lib/validation/auth.ts`
- `lib/hooks/useLogin.ts`, `useRegister.ts`, `useLogout.ts`, `useAuthHydration.ts`
- `components/auth/ProtectedRoute.tsx` (client guard) + `proxy.ts` (server cookie guard)
- Current user: `useAppSelector((s) => s.auth.user)`

## 6. Checklist

- [ ] `types/<feature>.ts` matches the Django response serializer fields
- [ ] Endpoints injected into `apiSlice` with tags; hooks exported
- [ ] Slice (if any) registered in `lib/store/store.ts`
- [ ] Components in `components/<feature>/` with `index.ts`
- [ ] Page under `app/(protected)/admin/`, nav item added (proxy matcher only for routes outside `/admin`)
- [ ] Loading / error / empty / data states handled
- [ ] `npx tsc --noEmit` and `npm run lint` pass
