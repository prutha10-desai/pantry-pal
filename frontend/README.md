# Pantry Pal frontend

The frontend is a Next.js App Router application using React 18, TypeScript, and Tailwind CSS. The existing Express/MongoDB backend remains separate.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:3000`. To use a non-default backend URL, set `NEXT_PUBLIC_API_BASE` to the backend API base URL, including `/api`.

## Existing backend integration

The UI calls the existing endpoints:

- `POST /auth/register`, `POST /auth/login`
- `GET /auth/profile`, `PUT /auth/profile`
- `POST /generate-recipe`, `GET /my-recipes`
- `GET /recipe-chat/:generatedRecipeId`, `POST /recipe-chat`

There are no backend endpoints for pantry quantities, saved/favourite state, or deleting recipes. Pantry quantities and cookbook bookmarks therefore stay in browser `localStorage`; recipe content and profile changes use the existing API.

## Production build

```bash
npm run build
npm run start
```
