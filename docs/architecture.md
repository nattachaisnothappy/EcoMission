# Architecture — EcoMission AI

## MVP architecture

```text
User Interface
  ↓
Mission Engine
  ↓
Mock AI Verification Engine
  ↓
Reward Engine
  ↓
Impact Analytics Engine
  ↓
AI Report Generator
  ↓
Dashboard + Leaderboard
```

## Suggested folder structure

```text
src/
  app/
    page.tsx
    dashboard/page.tsx
    missions/page.tsx
    impact/page.tsx
    leaderboard/page.tsx
    agent-workflow/page.tsx
  components/
    MissionCard.tsx
    VerificationPanel.tsx
    ImpactMetricCard.tsx
    LeaderboardTable.tsx
    AgentWorkflow.tsx
    BadgePill.tsx
  data/
    mockMissions.ts
    mockUsers.ts
    mockImpact.ts
  lib/
    verification.ts
    rewards.ts
    impact.ts
    report.ts
```

## Core data model

### Mission

```ts
type Mission = {
  id: string;
  title: string;
  description: string;
  category: 'plastic' | 'transport' | 'energy' | 'waste' | 'water' | 'nature';
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  estimatedImpact: string;
  proofType: 'photo' | 'checkbox' | 'receipt' | 'location';
};
```

### VerificationResult

```ts
type VerificationResult = {
  approved: boolean;
  confidence: number;
  detectedEvidence: string[];
  explanation: string;
  pointsAwarded: number;
};
```

### UserStats

```ts
type UserStats = {
  name: string;
  faculty: string;
  points: number;
  streak: number;
  completedMissions: number;
  badges: string[];
};
```

## Agent workflow

1. Mission Agent recommends missions.
2. Vision Agent checks uploaded proof.
3. Reward Agent awards points and badges.
4. Analytics Agent estimates environmental impact.
5. Report Agent summarizes trends and recommendations.

## Production expansion

Later versions can add:

- Supabase database
- Authentication
- Real image upload storage
- OpenAI Vision verification
- OpenAI report generation
- QR code campaign sharing
- Admin dashboard
