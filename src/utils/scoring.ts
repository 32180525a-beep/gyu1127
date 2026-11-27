import { QUIZ_QUESTIONS } from '../data/questions';
import {
  AnswerChoice,
  AxisKey,
  AxisScoreDetail,
  QuizAnswer,
  TestResult,
  TraitLetter,
} from '../types/careerTest';

const AXIS_META: Record<
  AxisKey,
  { left: TraitLetter; right: TraitLetter; leftLabel: string; rightLabel: string }
> = {
  EI: { left: 'E', right: 'I', leftLabel: '교류형 (E)', rightLabel: '몰입형 (I)' },
  SN: { left: 'S', right: 'N', leftLabel: '실무형 (S)', rightLabel: '지식·기획형 (N)' },
  FT: { left: 'F', right: 'T', leftLabel: '공감·돌봄형 (F)', rightLabel: '체계·전문형 (T)' },
  JP: { left: 'J', right: 'P', leftLabel: '안정·루틴형 (J)', rightLabel: '유연·자율형 (P)' },
};

function choiceToDelta(choice: AnswerChoice): number {
  switch (choice) {
    case 'strongA':
      return 2;
    case 'leanA':
      return 1;
    case 'leanB':
      return -1;
    case 'strongB':
      return -2;
  }
}

export function calculateTestResult(answers: QuizAnswer[]): TestResult {
  const answerMap = new Map<number, AnswerChoice>();
  for (const ans of answers) {
    answerMap.set(ans.questionId, ans.choice);
  }

  const axesOrder: AxisKey[] = ['EI', 'SN', 'FT', 'JP'];
  const axes: AxisScoreDetail[] = [];

  for (const axisKey of axesOrder) {
    const meta = AXIS_META[axisKey];
    const axisQuestions = QUIZ_QUESTIONS.filter((q) => q.axis === axisKey);

    let leftScore = 0;
    let rightScore = 0;
    let netScore = 0;

    for (const q of axisQuestions) {
      const choice = answerMap.get(q.id) ?? 'leanA';
      const delta = choiceToDelta(choice) * q.weight;
      netScore += delta;
      if (delta > 0) {
        leftScore += delta;
      } else {
        rightScore += Math.abs(delta);
      }
    }

    const total = leftScore + rightScore;
    let leftPercent = total > 0 ? Math.round((leftScore / total) * 100) : 50;
    // Prevent flat 50/50 ambiguity when netScore clearly leans one way
    if (leftPercent === 50) {
      leftPercent = netScore >= 0 ? 52 : 48;
    }
    const rightPercent = 100 - leftPercent;
    const winner: TraitLetter = netScore >= 0 ? meta.left : meta.right;

    axes.push({
      axis: axisKey,
      leftTrait: meta.left,
      rightTrait: meta.right,
      leftLabel: meta.leftLabel,
      rightLabel: meta.rightLabel,
      leftPercent,
      rightPercent,
      winner,
    });
  }

  const code = axes.map((a) => a.winner).join('');

  return {
    code,
    axes,
    completedAt: new Date().toISOString(),
  };
}
