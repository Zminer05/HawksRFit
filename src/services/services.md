## Purpose

The services folder contains the business logic for HawksRFit.

This is where we handle:

- Leaderboard ranking (by streak, consistency, total workouts)
- Workout streak calculations
- Workout split recommendations
- Alternative machine suggestions
- Rec Center busyness + update processing

## Why This Matters

- Services keep logic separate from UI.
- Models → Define what data looks like
- Services → Define what we do with the data
- Pages/Components → Display the data

This keeps our code:

- Clean
- Organized
- Easier to scale
- Easier to test

## What Does NOT Go Here

- React components
- JSX or styling
- Page layout code
- Type definitions
