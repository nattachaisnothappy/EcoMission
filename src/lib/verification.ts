export type VerificationResult = {
  approved: boolean;
  confidence: number;
  detectedEvidence: string[];
  explanation: string;
  pointsAwarded: number;
};

export function mockVerifyMission(missionId: string, points: number): VerificationResult {
  const results: Record<string, Omit<VerificationResult, 'pointsAwarded'>> = {
    m1: {
      approved: true,
      confidence: 94,
      detectedEvidence: ['Reusable bottle', 'Student desk environment'],
      explanation: 'Proof review detected a reusable bottle and approved the mission.'
    },
    m2: {
      approved: true,
      confidence: 91,
      detectedEvidence: ['Bicycle', 'Faculty courtyard path'],
      explanation: 'Proof review detected low-carbon transportation evidence.'
    },
    m3: {
      approved: true,
      confidence: 89,
      detectedEvidence: ['Separated recyclable waste', 'Plastic container'],
      explanation: 'Proof review detected sorted recyclable items.'
    },
    m4: {
      approved: true,
      confidence: 90,
      detectedEvidence: ['Reusable lunch setup', 'No visible single-use plastic'],
      explanation: 'Proof review detected a low-waste lunch and approved the mission.'
    },
    m5: {
      approved: true,
      confidence: 88,
      detectedEvidence: ['Lights switched off', 'Empty classroom'],
      explanation: 'Proof review detected an energy-saving classroom action.'
    },
    m6: {
      approved: true,
      confidence: 92,
      detectedEvidence: ['Refill station', 'Reusable bottle'],
      explanation: 'Proof review detected refill behavior instead of a new plastic bottle.'
    },
    m7: {
      approved: true,
      confidence: 90,
      detectedEvidence: ['Reusable food container', 'Takeaway meal'],
      explanation: 'Proof review detected reusable food packaging evidence.'
    },
    m8: {
      approved: true,
      confidence: 86,
      detectedEvidence: ['Faculty green space', 'Plant care or litter removal'],
      explanation: 'Proof review detected a small action that supports shared green space.'
    }
  };

  const fallback = {
    approved: true,
    confidence: 87,
    detectedEvidence: ['Mission evidence'],
    explanation: 'The uploaded proof matches the selected mission.'
  };

  return {
    ...(results[missionId] ?? fallback),
    pointsAwarded: points
  };
}
