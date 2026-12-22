# FoundIt · Backend

REST API for the FoundIt campus lost & found website.
**Node.js + Express + MongoDB (Mongoose)**, login with **JWT**, passwords hashed with **bcrypt**.

## 1. Set up the database (MongoDB Atlas, free)

1. Create a free account at https://www.mongodb.com/cloud/atlas/register
2. Create a **free cluster** (M0).
3. **Database Access** → add a user (username + password).
4. **Network Access** → *Add IP Address* → *Allow access from anywhere* (`0.0.0.0/0`).
5. **Connect** → *Drivers* → copy the connection string. It looks like:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/`
6. Add the database name `foundit` at the end:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/foundit`

(Or install MongoDB Community Server and use `mongodb://127.0.0.1:27017/foundit`.)

## 2. Run it

```bash
npm install
copy .env.example .env      # Mac/Linux: cp .env.example .env
```
Open `.env` and paste your connection string into `MONGO_URI`, and change `JWT_SECRET` to any long random text.

```bash
npm run seed    # adds the demo data (deletes old data first)
npm run dev     # starts the API on http://localhost:5000/api
```

On Windows PowerShell, if `npm` is blocked, use `npm.cmd` instead.

Then start the frontend (`foundit-frontend`, `npm run dev`). It already points to `http://localhost:5000/api`.

## Demo accounts (after `npm run seed`)

| Role | Email | Password |
|---|---|---|
| Student | `mariam.s@university.edu` | `123456` |
| Admin | `admin@university.edu` | `admin123` |

Other students (`nour.a@`, `youssef.h@`, `ali.m@`, `hana.m@`, `salma.r@`, `omar.k@` `university.edu`) also use `123456`.

## Folder structure

```
src/
  server.js              ← starts Express, connects the routes
  seed.js                ← demo data
  config/db.js           ← MongoDB connection
  models/                ← User, Item, Claim, Notification
  middleware/auth.js     ← reads the login token, checks admin
  routes/                ← auth, items, claims, notifications, admin
  utils/                 ← categories, date labels, JSON shapes
uploads/                 ← item photos
```

## API

All routes start with `/api`. Send the token as `Authorization: Bearer <token>`.

| Method | Route | Who | What it does |
|---|---|---|---|
| POST | `/auth/register` | everyone | `{ name, email, password }` → `{ token, user }`. Only `@university.edu` emails |
| POST | `/auth/login` | everyone | `{ email, password }` → `{ token, user }` |
| GET | `/auth/me` | logged in | the current user |
| GET | `/items` | everyone | all items, newest first |
| GET | `/items/:id` | everyone | one item + `reporter` |
| POST | `/items` | logged in | report a lost/found item. `photo` can be a base64 image |
| POST | `/items/:id/claims` | logged in | `{ answer, extra }` claim a found item |
| GET | `/claims` | logged in | admins: all claims, students: their own |
| PATCH | `/claims/:id` | admin | `{ status }` = `approved`, `rejected` or `returned` |
| GET | `/notifications` | logged in | my notifications |
| POST | `/notifications/read-all` | logged in | mark all as read |
| GET | `/admin/stats` | admin | dashboard numbers |

## Rules the API enforces

- Passwords are hashed; the password is never sent back.
- The private ownership **answer is only sent to admins**, never to students.
- Found items must have an ownership question and answer.
- You can't claim your own item, a lost item, or an item that was already returned, and you can't send two claims for the same item.
- Approving a claim rejects the other pending claims on the same item.
- Marking a claim as returned closes the item and the owner's lost report.
- **Automatic matching:** when a found item is reported, lost reports in the same category with a shared word in the title (or the same place) are marked *Matched* and their owners get a notification. It works the other way too.
- Notifications are created for: report posted, possible match, claim sent, approved, rejected, returned.
