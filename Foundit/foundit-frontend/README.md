# FoundIt · Frontend

Campus lost & found website built with **React + Vite + React Router**.

## Run it

You need **Node.js (LTS)** installed.

```bash
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173).

## Backend

The app talks to **foundit-backend** at `http://localhost:5000/api`, so start the backend first (see its README).

Demo accounts (after `npm run seed` in the backend):

| Email | Password | Role |
|---|---|---|
| `mariam.s@university.edu` | `123456` | Student |
| `admin@university.edu` | `admin123` | Admin |

**No backend?** Set `USE_MOCK = true` in `src/api/api.js` and the site runs on demo data in memory (any password works, refresh resets the data).

## Demo flow for the presentation

1. **Home** → Log in as Mariam.
2. **Browse items** → open the *AirPods Pro case (Found)* → **This is mine, claim it** → answer → **Claim request sent**.
3. **My account** / **Notifications** show the claim under review.
4. **Report an item** → switch between *Lost* and *Found* (the ownership question only shows for Found) → **Your report is posted**.
5. Log out → log in as `admin@university.edu` → **Approve claim** → **Ready for pickup** → **Mark as returned**.

## Pages and routes

| Screen | Route | Who |
|---|---|---|
| Home | `/` | everyone |
| Log in / Sign up | `/login`, `/signup` | everyone |
| Browse items | `/browse` | everyone |
| Item details (Found and Lost) | `/items/:id` | everyone |
| Report an item (Found and Lost) | `/report` | students |
| Report posted | `/report/posted` | students |
| Claim request | `/items/:id/claim` | students |
| Claim sent | `/claim/sent` | students |
| My account | `/account` | students |
| Notifications | `/notifications` | students |
| Admin dashboard | `/admin` | admin |
| Ready for pickup | `/admin/pickup` | admin |

## Folder structure

```
src/
  api/api.js          ← every call to the backend lives here
  api/useApi.js       ← small hook for loading data
  data/mockData.js    ← demo data (shape the backend should return)
  context/AuthContext.jsx
  components/         ← Navbar, Footer, ItemCard, Badge, Icon, AdminLayout...
  pages/              ← one file per screen
  styles/global.css   ← colors, fonts and all styles from the Figma design
```

## API

All backend calls live in `src/api/api.js` (`API_URL` is the backend address). Endpoints used:

| Method | Endpoint | Body | Returns |
|---|---|---|---|
| POST | `/auth/login` | `{ email, password }` | `{ token, user }` |
| POST | `/auth/register` | `{ name, email, password }` | `{ token, user }` |
| GET | `/items` | | `Item[]` |
| GET | `/items/:id` | | `Item` with `reporter` |
| POST | `/items` | item fields | `Item` |
| GET | `/claims` | | `Claim[]` with `item` and `user` |
| POST | `/items/:id/claims` | `{ answer, extra }` | `Claim` |
| PATCH | `/claims/:id` | `{ status }` (approved, rejected, returned) | `Claim` |
| GET | `/notifications` | | `Notification[]` |
| POST | `/notifications/read-all` | | |
| GET | `/admin/stats` | | stats object |

The token is sent as `Authorization: Bearer <token>`. The exact field names are in `src/data/mockData.js`.
