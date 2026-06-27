# Contact Registry — React CRUD App

A small CRUD (Create, Read, Update, Delete) application built with **React**, **React Router**, and plain **CSS Modules**. It loads its initial dataset from a JSON file, displays it in a table, and lets you create, edit, and delete records through dedicated pages.

## Getting started

```bash
npm install
npm run dev
```

This starts a local dev server (Vite) — open the URL it prints (usually `http://localhost:5173`).

To build a production bundle:

```bash
npm run build
npm run preview   # preview the production build locally
```

## How the data flows

1. On first run, the app fetches `public/data.json` and seeds it into the browser's `localStorage` (key `crud-app:users`). This satisfies "load data from JSON, show it in a table."
2. From that point on, every Create / Update / Delete operation reads and writes that same `localStorage` entry as JSON, so your changes persist across page reloads — refresh the page and your data is still there.
3. To reset back to the original seed data, clear the `crud-app:users` key from your browser's dev tools (Application → Local Storage) or run `localStorage.clear()` in the console, then refresh.

> Note: this is a front-end-only sample app, so "the database" is the browser's localStorage rather than a server. The repository layer (see below) is written so that swapping in a real backend later only means writing one new class.

## Features

- **List page (`/`)** — table of all records with a **Create record** button above it.
- **Create page (`/create`)** — form with text inputs (name, mobile, email), a textarea (address), radio buttons (gender), a toggle switch (active/inactive status), and a dropdown (department).
- **Edit / details page (`/edit/:id`)** — opens with the selected row's data pre-filled, lets you update and save, or delete the record entirely.
- **Delete** — available both from the table row (with a confirmation dialog) and from the edit/details page.
- Field-level validation (name length, 10-digit mobile number, email format, address length).

## Folder structure

```
src/
  components/
    common/             Generic, reusable form controls (Button, TextInput,
                         TextArea, RadioGroup, ToggleSwitch, SelectDropdown,
                         ConfirmDialog) — no domain knowledge, used everywhere.
    UserForm/            The record form, shared by Create and Edit pages.
    UserTable/           The records table with row-level Edit/Delete actions.
  pages/
    ListPage/             "/"          — table + Create button
    CreatePage/           "/create"    — create form
    EditPage/             "/edit/:id"  — details/edit form + delete
  routes/
    AppRoutes.jsx        Central react-router route definitions
  hooks/
    useUsers.js          Loads the full list + exposes delete/refresh
    useUser.js           Loads a single record by id
  services/
    UserService.js       Business rules (validation) + JSON seeding,
                         talks to a repository, not to localStorage directly
  repositories/
    IRepository.js       The storage contract (interface)
    LocalStorageRepository.js  Concrete localStorage implementation
  models/
    userModel.js          Field options, default record shape, validation
  styles/
    variables.css         Design tokens (color, type, spacing)
    global.css             Reset + base styles
public/
  data.json               Seed dataset loaded on first run
```

## How this follows SOLID

- **Single Responsibility** — each file has one job: `UserTable` only renders rows, `UserForm` only renders/validates fields, `UserService` only enforces business rules, `LocalStorageRepository` only persists JSON, hooks only manage React state.
- **Open/Closed** — `UserForm` is shared, unmodified, by both Create and Edit; adding a new field means extending `userModel.js` and the form once, not branching logic per page. New common form controls (e.g. a date picker) can be added without changing existing ones.
- **Liskov Substitution** — any class extending `IRepository` (today `LocalStorageRepository`, tomorrow e.g. `ApiRepository`) can be swapped in for `UserService` without breaking it, because they all honor the same `getAll/getById/create/update/remove` contract.
- **Interface Segregation** — components depend only on the small set of props they actually need (e.g. `TextInput` doesn't know about radio groups or dropdowns); pages depend only on the hook methods they use.
- **Dependency Inversion** — `UserService` depends on the abstract `IRepository` contract, not on `localStorage` directly; the concrete repository is injected once, in `UserService.js`, when the singleton is created.

## Tech stack

- React 18
- React Router 6
- Vite (dev server / bundler)
- CSS Modules (no UI framework — styling is hand-written)
