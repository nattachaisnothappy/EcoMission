# AGENTS.md — Instructions for Codex

You are building **EcoMission AI**, a polished hackathon MVP.

## Product goal

Create a visually attractive web application that demonstrates how AI agents can encourage sustainable behavior through daily environmental missions, proof verification, points, streaks, badges, leaderboards, and environmental impact analytics.

## Non-negotiable constraints

- This is an individual hackathon project.
- Presentation time is only 5 minutes.
- The app must be simple, beautiful, and demo-friendly.
- Avoid complicated admin workflows.
- Use mock data where needed.
- Prioritize frontend completeness and storytelling over production complexity.
- Do not make the UI look like a plain database app.

## MVP pages

Build these pages or sections:

1. `/` Landing page
2. `/dashboard` Student dashboard
3. `/missions` Mission list and completion flow
4. `/impact` Organization impact dashboard
5. `/leaderboard` Faculty leaderboard
6. `/agent-workflow` AI agent workflow explanation

If routing is too time-consuming, implement them as tabs/sections in one page.

## Design direction

Modern, soft, nature-inspired, student-friendly.
Use rounded cards, gradient backgrounds, clean icons, simple charts, and obvious calls to action.
The app should look polished enough for judges within seconds.

## Agentic AI concept to show in UI

Represent the system as five AI agents:

1. Mission Agent — generates personalized missions.
2. Vision Agent — verifies proof photo.
3. Reward Agent — calculates points, badges, and streaks.
4. Analytics Agent — converts actions into impact metrics.
5. Report Agent — writes sustainability summaries.

## Mock AI behavior

For the demo, fake the AI verification with realistic results:

- Reusable bottle mission: 94% confidence, approved.
- Recycling mission: 89% confidence, approved.
- Walk/bike mission: 91% confidence, approved.

Show the verification as if it is powered by AI Vision, but keep implementation local and deterministic unless API keys are available.

## Acceptance criteria

The MVP is successful if a user can:

- Understand the app within 10 seconds.
- View missions.
- Complete a mission.
- See AI verification feedback.
- See points/streak update.
- View leaderboard and impact dashboard.
- Explain the agentic workflow during the presentation.
