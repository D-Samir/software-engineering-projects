# FoundIt – College Lost & Found System

A web-based application that helps college students report lost items, report found items, and get them back to their owners through one organized system.

## Project Idea

When an item is lost, people usually rely on scattered social media posts, word of mouth, or paper notices, which makes reports hard to find, compare, and update. FoundIt gives the college one central place where:

- Users submit **lost** or **found** item reports (with an image).
- The system **automatically matches** a found item with possible lost reports and notifies the owner.
- Owners submit a **claim**, and the **administrator** reviews it, approves or rejects it, and marks the item as returned.

## Team Members

| Name | Role |
|------|------|
| Mirna El-Ghoneimy | UI/UX Design & Testing |
| Omnia Ismail | Frontend Development |
| Mariam Attia | Frontend Development |
| Renad El-Hourany | Backend Development, Database Design & Documentation (SRS and diagrams) |

## Features

**User**
- Register and log in with a university email (`@university.edu`); passwords are stored encrypted.
- Create lost-item and found-item reports with details (title, description, category, date, location) and an image.
- Browse and search reports, and view the details of any report.
- Update or delete their own reports.
- Submit a claim for an item.
- Receive in-system notifications at each step of the matching and claim process.

**Administrator**
- Review and moderate reports, and remove or update inappropriate entries.
- Approve or reject item claims and mark items as returned.
- When a claim is approved, the other pending claims on the same item are rejected automatically.
- See the answer to an item's verification question (hidden from regular users).

**System**
- Automatic matching: when a found-item report is submitted, the system searches for matching lost-item reports and notifies the owner.
- Clear confirmation and error messages after every user action.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React (Vite) |
| Backend | Node.js, Express |
| Database | MongoDB Atlas |
| Design | Figma |
| Version Control | Git / GitHub |

## Project Structure

```
foundit/
├── foundit-backend/     # FoundIt API (Node.js + Express)
├── foundit-frontend/    # React (Vite) application
├── docs/                # SRS, diagrams, presentation (PDF)
└── README.md
```

## How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) (with npm)
- A MongoDB Atlas connection string

### 1. Backend

```bash
cd foundit-backend
npm install
```

Create a `.env` file inside `foundit-backend/` (it is not included in the repository for security reasons):

```env
MONGO_URI=<your MongoDB Atlas connection string>
JWT_SECRET=<any secret string>
PORT=5000
```

Start the server:

```bash
npm start
```

### 2. Frontend

Open a second terminal:

```bash
cd foundit-frontend
npm install
npm run dev
```

Then open the link shown in the terminal (usually http://localhost:5173).

## Documentation

All project documents are in the [`docs/`](./docs) folder:

- Software Requirements Specification (SRS)
- Diagrams (Context Diagram, Use Case, Sequence)
- Project presentation (PDF)

## Demo Video

[Watch the demo video](https://drive.google.com/file/d/1nkSWvYs8PcrnWLFdVhi_9MufN_2kxaM4/view?usp=drivesdk)
