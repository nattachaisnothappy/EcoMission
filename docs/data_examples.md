# Mock Data Examples

## Missions

```ts
export const missions = [
  {
    id: 'm1',
    title: 'Bring a reusable bottle',
    description: 'Avoid buying single-use plastic bottles today.',
    category: 'plastic',
    difficulty: 'easy',
    points: 20,
    estimatedImpact: 'Avoids 1 plastic bottle and saves ~0.08 kg CO2e',
    proofType: 'photo'
  },
  {
    id: 'm2',
    title: 'Walk or bike for one short trip',
    description: 'Replace one motorcycle or car trip with walking or cycling.',
    category: 'transport',
    difficulty: 'medium',
    points: 50,
    estimatedImpact: 'Reduces ~0.8 kg CO2e',
    proofType: 'photo'
  },
  {
    id: 'm3',
    title: 'Separate recyclable waste',
    description: 'Sort recyclable waste before disposal.',
    category: 'waste',
    difficulty: 'easy',
    points: 30,
    estimatedImpact: 'Diverts ~0.3 kg waste from landfill',
    proofType: 'photo'
  }
];
```

## Leaderboard

```ts
export const leaderboard = [
  { rank: 1, name: 'Faculty of Environmental Management', points: 12450, missions: 612 },
  { rank: 2, name: 'Faculty of Science', points: 10820, missions: 540 },
  { rank: 3, name: 'Faculty of Engineering', points: 9650, missions: 488 }
];
```

## Impact metrics

```ts
export const impact = {
  missionsCompleted: 782,
  co2ReducedKg: 245,
  plasticAvoided: 320,
  waterSavedLiters: 1840,
  wasteDivertedKg: 96
};
```
