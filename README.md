# HawksRFit Fitness App

Created by the HawksRFit Development Team at the University of North Carolina Wilmington. HawksRFit is a web-based fitness application designed for UNCW students that helps streamline workout planning at the campus recreation center. The application allows users to create workouts, check gym busyness levels, track workout streaks with friends, and stay informed about rec center updates such as broken equipment, events, and closures.

- **Lead Developer:** Patrick Hachicho

## Project Setup

**- Install frontend dependencies:**

  npm install

**- Install backend dependencies in `/server`:**

  npm install

**- Create `.env` in `/server` and paste this:**

  FACILITY_API_KEY=the api key
  PORT=3000
  DATABASE_URL="file:./dev.db"

**- Start the backend server in `/server`:**

  npx tsx index.ts  

**- Confirm the backend prints:**

  Server running on http://localhost:3000

**- Open a second terminal in the project root and run the frontend:**

  npm run dev

## Docker Setup

From the project root, start both services with:

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

If Docker keeps using stale dependencies or old container state, fully recreate volumes:

```bash
docker compose down -v
docker compose up --build
```

## Notes

- The backend Docker container now generates Prisma client code, applies migrations, builds the TypeScript server, and then runs the compiled server from `dist`.
- PR requests in the frontend use `VITE_API_BASE_URL` when it is set, and fall back to same-origin `/api` routes otherwise.
- Live facility count data loads when the home page opens and then refreshes every 5 minutes to avoid excessive API calls.
