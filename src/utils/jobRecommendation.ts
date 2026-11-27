import { SENIOR_JOB_CATALOG, SeniorJobItem } from '../data/jobCatalog';
import {
  AxisScoreDetail,
  JobProgramCategory,
  TestResult,
  TraitLetter,
} from '../types/careerTest';

export interface RecommendedJobMatch {
  job: SeniorJobItem;
  matchScore: number; // 0 ~ 100
  isExactTypeMatch: boolean;
  matchedReasons: string[];
  axisBreakdown: {
    axis: string;
    label: string;
    fitPercent: number;
  }[];
}

export interface WorkEnvironmentSummary {
  socialStyle: string;
  taskStyle: string;
  motivationStyle: string;
  scheduleStyle: string;
  idealConditions: string[];
}

/**
 * Computes a normalized user preference vector [-1, +1] for each of the 4 MBTI axes
 * from the percentage breakdown in TestResult.
 * +1 corresponds to E, S, F, J; -1 corresponds to I, N, T, P.
 */
function buildUserAxisVector(axes: AxisScoreDetail[]): Record<'EI' | 'SN' | 'FT' | 'JP', number> {
  const vector: Record<'EI' | 'SN' | 'FT' | 'JP', number> = {
    EI: 0,
    SN: 0,
    FT: 0,
    JP: 0,
  };

  for (const axis of axes) {
    // leftPercent is 0..100 for E, S, F, J -> convert to [-1, +1]
    const normalized = (axis.leftPercent - 50) / 50;
    vector[axis.axis] = Math.max(-1, Math.min(1, normalized));
  }

  return vector;
}

/**
 * Generates synthetic balanced axis scores when browsing a specific MBTI type
 * from the 16-type directory without having taken the quiz.
 */
export function buildSyntheticResultForType(code: string): TestResult {
  const letters = code.split('') as TraitLetter[];
  const axesMeta: {
    axis: 'EI' | 'SN' | 'FT' | 'JP';
    left: TraitLetter;
    right: TraitLetter;
    leftLabel: string;
    rightLabel: string;
  }[] = [
    { axis: 'EI', left: 'E', right: 'I', leftLabel: '교류형 (E)', rightLabel: '몰입형 (I)' },
    { axis: 'SN', left: 'S', right: 'N', leftLabel: '실무형 (S)', rightLabel: '지식·기획형 (N)' },
    { axis: 'FT', left: 'F', right: 'T', leftLabel: '공감·돌봄형 (F)', rightLabel: '체계·전문형 (T)' },
    { axis: 'JP', left: 'J', right: 'P', leftLabel: '안정·루틴형 (J)', rightLabel: '유연·자율형 (P)' },
  ];

  const axes: AxisScoreDetail[] = axesMeta.map((meta, idx) => {
    const winner = letters[idx] ?? meta.left;
    const isLeft = winner === meta.left;
    return {
      axis: meta.axis,
      leftTrait: meta.left,
      rightTrait: meta.right,
      leftLabel: meta.leftLabel,
      rightLabel: meta.rightLabel,
      leftPercent: isLeft ? 74 : 26,
      rightPercent: isLeft ? 26 : 74,
      winner,
    };
  });

  return {
    code,
    axes,
    completedAt: new Date().toISOString(),
  };
}

export interface JobPreferenceOverrides {
  activityLevel?: 'any' | 'light' | 'moderate' | 'active';
  socialMode?: 'any' | 'social' | 'quiet';
  scheduleMode?: 'any' | 'fixed' | 'flexible';
}

/**
 * Multi-axis weighted cosine/distance recommendation algorithm:
 * Scores every job in SENIOR_JOB_CATALOG against the user's 4-axis preference vector,
 * applies axis importance weights + exact MBTI archetype affinity bonus + interactive work condition preferences,
 * and returns a sorted list with transparent rationale and matching work environments.
 */
export function recommendSeniorJobs(
  result: TestResult,
  programFilter?: JobProgramCategory | 'ALL',
  preferences?: JobPreferenceOverrides
): RecommendedJobMatch[] {
  const userVec = buildUserAxisVector(result.axes);
  const userTraits = result.axes.map((a) => a.winner);

  const axisMetaLabels: Record<'EI' | 'SN' | 'FT' | 'JP', string> = {
    EI: '활동 무대 (E/I)',
    SN: '경험 활용 (S/N)',
    FT: '보람 기준 (F/T)',
    JP: '근무 리듬 (J/P)',
  };

  const candidates =
    programFilter && programFilter !== 'ALL'
      ? SENIOR_JOB_CATALOG.filter((j) => j.programType === programFilter)
      : SENIOR_JOB_CATALOG;

  const scored: RecommendedJobMatch[] = candidates.map((job) => {
    const keys: ('EI' | 'SN' | 'FT' | 'JP')[] = ['EI', 'SN', 'FT', 'JP'];
    let weightedFitSum = 0;
    let totalWeight = 0;

    const axisBreakdown = keys.map((key) => {
      const uVal = userVec[key];
      const jVal = job.axisProfile[key];
      const weight = job.axisWeights[key];

      // Distance ranges from 0 (identical direction & strength) to 2 (opposite extremes)
      const diff = Math.abs(uVal - jVal);
      // Alignment score 0..100; same sign gets high base, magnitude refines it
      const sameDirection = uVal * jVal >= 0;
      const rawFit = sameDirection
        ? Math.max(72, 100 - diff * 22)
        : Math.max(22, 68 - diff * 26);

      const fitPercent = Math.round(Math.min(99, Math.max(20, rawFit)));
      weightedFitSum += fitPercent * weight;
      totalWeight += weight;

      return {
        axis: key,
        label: axisMetaLabels[key],
        fitPercent,
      };
    });

    const isExactTypeMatch = job.idealTypes.includes(result.code);
    const baseScore = totalWeight > 0 ? weightedFitSum / totalWeight : 70;
    const exactBonus = isExactTypeMatch ? 4.5 : 0;

    // Interactive condition preference delta
    let prefDelta = 0;
    const prefReasons: string[] = [];

    if (preferences?.activityLevel && preferences.activityLevel !== 'any') {
      const demand = job.workEnvironment.physicalDemand;
      const isLight = demand.startsWith('가벼움');
      const isModerate = demand.startsWith('보통');
      const isActive = demand.startsWith('활동적');

      if (preferences.activityLevel === 'light') {
        if (isLight) {
          prefDelta += 6;
          prefReasons.push('선택하신 “가벼운 실내·앉아서 하는 활동” 조건에 딱 맞습니다.');
        } else if (isActive) {
          prefDelta -= 9;
        }
      } else if (preferences.activityLevel === 'moderate') {
        if (isModerate) {
          prefDelta += 5;
          prefReasons.push('선택하신 “적당한 실내외 보행·순회” 조건과 잘 어울립니다.');
        }
      } else if (preferences.activityLevel === 'active') {
        if (isActive) {
          prefDelta += 6;
          prefReasons.push('선택하신 “활발한 현장 이동” 선호 조건과 잘 맞습니다.');
        } else if (isLight) {
          prefDelta -= 6;
        }
      }
    }

    if (preferences?.socialMode && preferences.socialMode !== 'any') {
      if (preferences.socialMode === 'social') {
        if (job.axisProfile.EI >= 0.3) {
          prefDelta += 5;
          prefReasons.push('사람들과 어울려 소통하는 근무 환경을 우선 반영했습니다.');
        } else if (job.axisProfile.EI <= -0.3) {
          prefDelta -= 7;
        }
      } else if (preferences.socialMode === 'quiet') {
        if (job.axisProfile.EI <= 0.1) {
          prefDelta += 5;
          prefReasons.push('조용히 집중하거나 소규모로 일하는 환경을 우선 반영했습니다.');
        } else if (job.axisProfile.EI >= 0.5) {
          prefDelta -= 7;
        }
      }
    }

    if (preferences?.scheduleMode && preferences.scheduleMode !== 'any') {
      if (preferences.scheduleMode === 'fixed') {
        if (job.axisProfile.JP >= 0.3) {
          prefDelta += 4;
          prefReasons.push('정해진 요일·시간표에 맞춰 규칙적으로 출근하는 조건에 맞습니다.');
        } else if (job.axisProfile.JP <= -0.3) {
          prefDelta -= 6;
        }
      } else if (preferences.scheduleMode === 'flexible') {
        if (job.axisProfile.JP <= 0.1) {
          prefDelta += 4;
          prefReasons.push('일정을 유연하게 조율할 수 있는 근무 형태를 우선 반영했습니다.');
        } else if (job.axisProfile.JP >= 0.6) {
          prefDelta -= 6;
        }
      }
    }

    const matchScore = Math.round(
      Math.min(99, Math.max(38, baseScore + exactBonus + prefDelta))
    );

    // Collect matched human-readable reasons from preference overrides + dominant traits
    const matchedReasons: string[] = [...prefReasons];
    for (const trait of userTraits) {
      const reason = job.traitReasons[trait];
      if (reason) {
        matchedReasons.push(reason);
      }
    }

    // Ensure at least 2 concrete reasons are always present
    if (matchedReasons.length < 2) {
      matchedReasons.push(job.preparationTip);
    }

    return {
      job,
      matchScore,
      isExactTypeMatch,
      matchedReasons: matchedReasons.slice(0, 3),
      axisBreakdown,
    };
  });

  return scored.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return Number(b.isExactTypeMatch) - Number(a.isExactTypeMatch);
  });
}

/**
 * Generates an environment fit checklist tailored to the user's 4 MBTI axes.
 */
export function buildWorkEnvironmentSummary(result: TestResult): WorkEnvironmentSummary {
  const [ei, sn, ft, jp] = result.axes;
  const isE = ei.winner === 'E';
  const isS = sn.winner === 'S';
  const isF = ft.winner === 'F';
  const isJ = jp.winner === 'J';

  const socialStyle = isE
    ? '이웃·방문객·동료와 수시로 소통할 수 있는 개방형 현장'
    : '불필요한 감정 소모 없이 차분히 자기 일에 몰입할 수 있는 정돈된 공간';

  const taskStyle = isS
    ? '구체적인 손기술·생활 노하우·현장 점검처럼 결과가 눈에 보이는 실무'
    : '지식·이야기·경험을 풀어서 설명하거나 개선안을 기획하는 지식 나눔 업무';

  const motivationStyle = isF
    ? '타인에게 따뜻한 도움이 되었다는 정서적 감사와 온기를 느낄 수 있는 역할'
    : '명확한 기준과 공정한 원칙에 따라 문제를 해결하고 신뢰를 얻는 역할';

  const scheduleStyle = isJ
    ? '매주 고정된 요일과 시간에 규칙적으로 출퇴근하는 예측 가능한 일정'
    : '컨디션과 개인 일정에 맞춰 요일·시간대를 탄력적으로 조율할 수 있는 일정';

  const idealConditions = [
    isE ? '사람 응대·안내·팀 협업이 자연스럽게 포함된 근무지' : '1인 또는 2인 소규모로 조용히 집중하는 실내·순회 구역',
    isS ? '단계별 매뉴얼과 실제 사례가 명확히 갖춰진 실무 환경' : '스토리텔링·교육·자문처럼 자율적 표현이 허용되는 환경',
    isF ? '상호 배려와 다정한 분위기가 우선시되는 복지·돌봄·문화 현장' : '역할 분담과 책임 범위가 투명하게 정해진 전문·관리 현장',
    isJ ? '주간/월간 계획표가 미리 확정되어 생활 리듬이 지켜지는 일터' : '탄력 근무나 교대 조율이 가능해 여백을 남길 수 있는 일터',
  ];

  return {
    socialStyle,
    taskStyle,
    motivationStyle,
    scheduleStyle,
    idealConditions,
  };
}
