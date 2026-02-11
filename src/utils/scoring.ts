import { QuestionId, OperatorProfile, QuizResult } from '../types';
import { QUESTIONS, PROFILES } from '../data/content';

export function calculateResult(
answers: Record<QuestionId, string>)
: QuizResult {
  let totalScore = 0;
  let maxPossibleScore = 0;

  // Profile counting
  const profileCounts: Record<OperatorProfile, number> = {
    'ruta-first': 0,
    'tech-constraint': 0,
    'tool-dependent': 0,
    'reactive-survivor': 0,
    balanced: 0
  };

  QUESTIONS.forEach((question) => {
    const answerValue = answers[question.id];
    const selectedOption = question.options.find(
      (opt) => opt.value === answerValue
    );

    if (selectedOption) {
      totalScore += selectedOption.scoreWeight;
      maxPossibleScore += 5; // Max weight is 5

      if (selectedOption.profileWeight) {
        profileCounts[selectedOption.profileWeight]++;
      }
    }
  });

  // Calculate normalized score 1-5
  // (total / max) * 5, but ensure min is 1
  const normalizedScore = Math.max(
    1,
    Math.round(totalScore / maxPossibleScore * 5 * 10) / 10
  );

  // Determine dominant profile
  let dominantProfile: OperatorProfile = 'balanced';
  let maxCount = -1;

  (Object.keys(profileCounts) as OperatorProfile[]).forEach((profile) => {
    if (profileCounts[profile] > maxCount) {
      maxCount = profileCounts[profile];
      dominantProfile = profile;
    }
  });

  return {
    score: normalizedScore,
    profile: dominantProfile,
    quickWins: PROFILES[dominantProfile].quickWins
  };
}