# Smart Trip Planner

A React + Vite front end for planning trips. Enter a destination, budget and interest, and the app shows a trip summary.

Live demo: https://smart-trip-planner-blue.vercel.app/

## Status

The current app is a prototype. The form collects destination, budget and interest, then shows a template sentence. It does not yet generate a day-by-day itinerary or fetch live weather or traffic data.

## Agent skill

The itinerary logic is packaged as an agent skill in the `skill/smart-trip-planner` folder of the packaging workspace. It plans day by day, checks the total against the budget, and can use maps and weather tools when the agent has them.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Tech

React 19, Vite, Framer Motion, Lucide icons.
