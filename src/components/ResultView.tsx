import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Link2,
  Phone,
  RotateCcw,
  SlidersHorizontal,
  Type,
  Users,
} from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyInfo';
import { SENIOR_ARCHETYPES } from '../data/archetypes';
import { SeniorJobAgency } from '../data/seniorAgencies';
import { JobProgramCategory, TestResult } from '../types/careerTest';
import {
  buildWorkEnvironmentSummary,
  JobPreferenceOverrides,
  recommendSeniorJobs,
} from '../utils/jobRecommendation';
import { EditorialImage } from './EditorialImage';
import { NearestAgencyFinder } from './NearestAgencyFinder';

interface ResultViewProps {
  result: TestResult;
  isPreviewFromDirectory: boolean;
  largeText: boolean;
  bookmarkedIds: string[];
  selectedAgencyId?: string | null;
  onToggleLargeText: () => void;
  onRetakeQuiz: () => void;
  onSelectArchetype: (code: string) => void;
  onOpenDirectory: () => void;
  onToggleBookmark: (id: string) => void;
  onSelectAgency: (agency: SeniorJobAgency, distanceKm?: number) => void;
  onOpenConsultationDrawer: () => void;
}

const PROGRAM_FILTERS: { id: JobProgramCategory | 'ALL'; label: string }[] = [
  { id: 'ALL', label: '전체 직무' },
  { id: '공익활동형', label: '공익활동형' },
  { id: '역량활용형', label: '역량활용형' },
  { id: '공동체사업단', label: '공동체사업단' },
  { id: '취업알선형', label: '취업알선형' },
];

export function ResultView({
  result,
  isPreviewFromDirectory,
  largeText,
  bookmarkedIds,
  selectedAgencyId,
  onToggleLargeText,
  onRetakeQuiz,
  onSelectArchetype,
  onOpenDirectory,
  onToggleBookmark,
  onSelectAgency,
  onOpenConsultationDrawer,
}: ResultViewProps) {
  const archetype = SENIOR_ARCHETYPES[result.code] ?? SENIOR_ARCHETYPES.ESFJ;
  const [programFilter, setProgramFilter] = useState<JobProgramCategory | 'ALL'>('ALL');
  const [preferences, setPreferences] = useState<JobPreferenceOverrides>({
    activityLevel: 'any',
    socialMode: 'any',
    scheduleMode: 'any',
  });
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);
  const [showAllJobs, setShowAllJobs] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  const rankedJobs = useMemo(
    () => recommendSeniorJobs(result, programFilter, preferences),
    [result, programFilter, preferences]
  );

  const hasCustomPreferences =
    preferences.activityLevel !== 'any' ||
    preferences.socialMode !== 'any' ||
    preferences.scheduleMode !== 'any';

  const visibleJobs = showAllJobs ? rankedJobs : rankedJobs.slice(0, 5);
  const envSummary = useMemo(() => buildWorkEnvironmentSummary(result), [result]);

  const bestPartner = SENIOR_ARCHETYPES[archetype.bestMatch.code];
  const growthPartner = SENIOR_ARCHETYPES[archetype.growthMatch.code];

  const triggerFeedback = (msg: string) => {
    setCopyFeedback(msg);
    window.setTimeout(() => setCopyFeedback(null), 2600);
  };

  const handleCopySummary = async () => {
    const topJobsText = rankedJobs
      .slice(0, 3)
      .map(
        (m, idx) =>
          `${idx + 1}. ${m.job.title} (${m.job.programType} · 적합도 ${m.matchScore}%)\n   - 근무환경: ${m.job.workEnvironment.location} / ${m.job.workEnvironment.schedulePattern}`
      )
      .join('\n');

    const axisText = result.axes
      .map(
        (a) =>
          `- ${a.leftLabel} ${a.leftPercent}% : ${a.rightPercent}% ${a.rightLabel}`
      )
      .join('\n');

    const text = `[${AGENCY_INFO.shortName} · 시니어 일자리 성향 테스트 결과]\n\n나의 유형: ${archetype.code} · ${archetype.title}\n"${archetype.subtitle}"\n\n[4대 성향 분석]\n${axisText}\n\n[추천 직무 TOP 3]\n${topJobsText}\n\n어울리는 근무 환경:\n- ${envSummary.socialStyle}\n- ${envSummary.scheduleStyle}\n\n상담 및 신청 문의: ${AGENCY_INFO.fullName} (${AGENCY_INFO.phones[0]}) · ${AGENCY_INFO.websiteUrl}`;

    try {
      await navigator.clipboard.writeText(text);
      triggerFeedback('결과 요약이 클립보드에 복사되었습니다.');
    } catch {
      triggerFeedback('복사에 실패했습니다. 브라우저 권한을 확인해 주세요.');
    }
  };

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}?type=${archetype.code}`;
    try {
      await navigator.clipboard.writeText(url);
      triggerFeedback('결과 공유 링크가 복사되었습니다.');
    } catch {
      triggerFeedback('링크 복사에 실패했습니다.');
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5E0D8]">
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#76706A]">
          <span className="text-[#181615] font-medium">
            {isPreviewFromDirectory ? '유형 도감 상세 보기' : '나의 시니어 성향 진단 결과'}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-code-mono font-semibold text-[#9B111E]">{archetype.code}</span>
          <span aria-hidden="true">·</span>
          <span>{archetype.familyLabel}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenConsultationDrawer}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-[#9B111E] bg-white border border-[#9B111E]/50 hover:border-[#9B111E] rounded-[2px] transition-colors cursor-pointer min-h-[40px]"
          >
            <BookmarkCheck className="w-4 h-4" />
            <span>상담 준비표 ({bookmarkedIds.length})</span>
          </button>

          <button
            type="button"
            onClick={onToggleLargeText}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-[2px] border transition-colors cursor-pointer min-h-[40px] ${
              largeText
                ? 'bg-[#9B111E] text-white border-[#9B111E]'
                : 'bg-white text-[#4D4844] border-[#DCD6CC] hover:border-[#181615] hover:text-[#181615]'
            }`}
          >
            <Type className="w-4 h-4" />
            <span>{largeText ? '큰 글씨 켜짐' : '큰 글씨'}</span>
          </button>

          <button
            type="button"
            onClick={onRetakeQuiz}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#181615] bg-white border border-[#DCD6CC] hover:border-[#181615] rounded-[2px] transition-colors cursor-pointer min-h-[40px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{isPreviewFromDirectory ? '직접 테스트 해보기' : '다시 테스트하기'}</span>
          </button>
        </div>
      </div>

      {/* Archetype Editorial Cover Spread */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch bg-white border border-[#E5E0D8] rounded-[2px] p-6 sm:p-10">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-baseline gap-3 mb-3">
              <span className="font-code-mono text-4xl sm:text-5xl font-semibold tracking-tight text-[#9B111E]">
                {archetype.code}
              </span>
              <span className="text-sm font-medium text-[#76706A]">
                {archetype.familyLabel}
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#181615] leading-[1.35]">
              {archetype.title}
            </h1>
            <p className="mt-2.5 text-lg font-semibold text-[#7D5E32]">{archetype.subtitle}</p>

            <p className="mt-5 text-base sm:text-lg text-[#4D4844] leading-[1.8]">
              {archetype.summary}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E5E0D8] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#9B111E] hover:bg-[#7C0D18] rounded-[2px] transition-colors cursor-pointer min-h-[46px]"
            >
              <Copy className="w-4 h-4" />
              <span>결과 요약 복사하기</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-[#181615] bg-white border border-[#181615] hover:bg-[#F4F1EC] rounded-[2px] transition-colors cursor-pointer min-h-[46px]"
            >
              <Link2 className="w-4 h-4" />
              <span>공유 링크 복사</span>
            </button>

            {copyFeedback && (
              <span className="text-sm font-semibold text-[#7D5E32]" role="status">
                {copyFeedback}
              </span>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-full min-h-[250px] rounded-[2px] overflow-hidden border border-[#E5E0D8] bg-[#F4F1EC]">
            <EditorialImage
              src={archetype.image}
              alt={`${archetype.title} 성향을 표현한 시니어 일자리 일러스트`}
              className="w-full h-full object-cover"
              fallbackLabel={`${archetype.code} · ${archetype.title}`}
            />
          </div>
        </div>
      </section>

      {/* 4-Axis Breakdown + Work Environment Profile */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 4-Axis Meter */}
        <div className="lg:col-span-6 bg-white border border-[#E5E0D8] rounded-[2px] p-6 sm:p-8">
          <h2 className="font-editorial text-2xl font-bold text-[#181615]">
            네 가지 성향 지표 비율
          </h2>
          <p className="text-sm text-[#76706A] mt-1">
            {isPreviewFromDirectory
              ? `${archetype.code} 유형의 대표 성향 분포 기준입니다.`
              : '16개 문항 응답을 바탕으로 산출된 나의 성향 균형입니다.'}
          </p>

          <div className="mt-6 space-y-6">
            {result.axes.map((axis) => {
              const leftWins = axis.winner === axis.leftTrait;
              return (
                <div key={axis.axis} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span
                      className={
                        leftWins ? 'font-bold text-[#9B111E]' : 'font-medium text-[#76706A]'
                      }
                    >
                      {axis.leftLabel}{' '}
                      <span className="font-code-mono ml-1">{axis.leftPercent}%</span>
                    </span>
                    <span
                      className={
                        !leftWins ? 'font-bold text-[#7D5E32]' : 'font-medium text-[#76706A]'
                      }
                    >
                      <span className="font-code-mono mr-1">{axis.rightPercent}%</span>
                      {axis.rightLabel}
                    </span>
                  </div>

                  <div className="h-2 w-full bg-[#EFEBE4] overflow-hidden flex">
                    <div
                      className={leftWins ? 'bg-[#9B111E]' : 'bg-[#D6D0C6]'}
                      style={{ width: `${axis.leftPercent}%` }}
                    />
                    <div
                      className={!leftWins ? 'bg-[#7D5E32]' : 'bg-[#E5E0D8]'}
                      style={{ width: `${axis.rightPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-[#E5E0D8]">
            <h3 className="text-base font-bold text-[#181615] mb-3">
              일터에서 빛나는 핵심 강점
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#4D4844]">
              {archetype.strengths.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-code-mono text-xs font-semibold text-[#9B111E] mt-1.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Ideal Work Environment Conditions */}
        <div className="lg:col-span-6 bg-white border border-[#E5E0D8] rounded-[2px] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[#181615]">
              어울리는 근무 환경 조건
            </h2>
            <p className="text-sm text-[#76706A] mt-1">
              성향 분석 알고리즘이 추출한 {archetype.code} 유형의 최적 일터 환경입니다.
            </p>

            <dl className="mt-6 divide-y divide-[#EFEBE4] border-t border-b border-[#EFEBE4]">
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-sm font-semibold text-[#181615] whitespace-nowrap">
                  대인 교류 환경
                </dt>
                <dd className="sm:col-span-2 text-sm sm:text-base text-[#4D4844]">
                  {envSummary.socialStyle}
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-sm font-semibold text-[#181615] whitespace-nowrap">
                  업무 성격
                </dt>
                <dd className="sm:col-span-2 text-sm sm:text-base text-[#4D4844]">
                  {envSummary.taskStyle}
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-sm font-semibold text-[#181615] whitespace-nowrap">
                  보람 포인트
                </dt>
                <dd className="sm:col-span-2 text-sm sm:text-base text-[#4D4844]">
                  {envSummary.motivationStyle}
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-sm font-semibold text-[#181615] whitespace-nowrap">
                  권장 근무 리듬
                </dt>
                <dd className="sm:col-span-2 text-sm sm:text-base text-[#4D4844]">
                  {envSummary.scheduleStyle}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 pt-5 border-t border-[#E5E0D8]">
            <h3 className="text-sm font-bold text-[#7D5E32] mb-1.5">
              일자리 선택 시 챙기면 좋은 점
            </h3>
            <p className="text-sm sm:text-base text-[#4D4844] leading-relaxed">
              {archetype.caution}
            </p>
          </div>
        </div>
      </section>

      {/* Ranked Senior Job Recommendation Engine Output */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#E5E0D8]">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#9B111E] mb-1.5">
              <SlidersHorizontal className="w-4 h-4" />
              <span>4축 가중치 매칭 알고리즘 추천 리스트</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#181615]">
              {archetype.code} 성향 맞춤 시니어 직무 및 근무 환경
            </h2>
            <p className="text-sm sm:text-base text-[#5C5650] mt-1">
              아래 희망 조건을 선택하면 추천 순위와 적합도 점수가 실시간으로 다시 계산됩니다.
            </p>
          </div>

          {/* Interactive Program Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-[2px] border border-[#E5E0D8]"
            role="tablist"
            aria-label="일자리 유형 필터"
          >
            {PROGRAM_FILTERS.map((tab) => {
              const active = programFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setProgramFilter(tab.id)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                    active
                      ? 'bg-[#9B111E] text-white font-semibold'
                      : 'text-[#5C5650] hover:text-[#181615]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Real-Time Work Condition Tuner */}
        <div className="bg-white border border-[#E5E0D8] rounded-[2px] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm font-bold text-[#181615]">
              내 체력 · 희망 근무 조건 실시간 맞춤 조율
            </div>
            {hasCustomPreferences && (
              <button
                type="button"
                onClick={() =>
                  setPreferences({
                    activityLevel: 'any',
                    socialMode: 'any',
                    scheduleMode: 'any',
                  })
                }
                className="text-xs font-semibold text-[#9B111E] hover:underline underline-offset-4 cursor-pointer"
              >
                조건 초기화
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            {/* Activity Demand */}
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[#76706A]">희망 활동 강도</div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'any', label: '전체' },
                  { id: 'light', label: '실내·가벼움' },
                  { id: 'moderate', label: '적당한 보행' },
                  { id: 'active', label: '활발한 이동' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setPreferences((prev) => ({
                        ...prev,
                        activityLevel: opt.id as JobPreferenceOverrides['activityLevel'],
                      }))
                    }
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-[2px] border cursor-pointer transition-colors ${
                      preferences.activityLevel === opt.id
                        ? 'bg-[#181615] text-white border-[#181615]'
                        : 'bg-[#FAF8F5] text-[#4D4844] border-[#E5E0D8] hover:border-[#181615]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Social Density */}
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[#76706A]">사람 만나는 정도</div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'any', label: '전체' },
                  { id: 'social', label: '여럿과 소통' },
                  { id: 'quiet', label: '조용한 집중' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setPreferences((prev) => ({
                        ...prev,
                        socialMode: opt.id as JobPreferenceOverrides['socialMode'],
                      }))
                    }
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-[2px] border cursor-pointer transition-colors ${
                      preferences.socialMode === opt.id
                        ? 'bg-[#181615] text-white border-[#181615]'
                        : 'bg-[#FAF8F5] text-[#4D4844] border-[#E5E0D8] hover:border-[#181615]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Schedule Pattern */}
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[#76706A]">선호 근무 시간표</div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'any', label: '전체' },
                  { id: 'fixed', label: '규칙적 고정' },
                  { id: 'flexible', label: '유연·탄력' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setPreferences((prev) => ({
                        ...prev,
                        scheduleMode: opt.id as JobPreferenceOverrides['scheduleMode'],
                      }))
                    }
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-[2px] border cursor-pointer transition-colors ${
                      preferences.scheduleMode === opt.id
                        ? 'bg-[#181615] text-white border-[#181615]'
                        : 'bg-[#FAF8F5] text-[#4D4844] border-[#E5E0D8] hover:border-[#181615]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ranked Job List */}
        <div className="space-y-4">
          {visibleJobs.map((match, idx) => {
            const { job } = match;
            const isExpanded = expandedJobId === job.id;
            const isBookmarked = bookmarkedIds.includes(job.id);

            return (
              <article
                key={job.id}
                className="bg-white border border-[#E5E0D8] hover:border-[#9B111E]/50 rounded-[2px] p-6 sm:p-7 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#76706A]">
                      <span className="font-code-mono font-semibold text-[#181615]">
                        추천 {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#9B111E]">{job.programType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.jobGroup}</span>
                      {match.isExactTypeMatch && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#7D5E32]">대표 권장 직무</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#181615]">
                      {job.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4D4844] leading-relaxed max-w-3xl">
                      {job.summary}
                    </p>
                  </div>

                  {/* Tabular Match Score Readout */}
                  <div className="shrink-0 flex md:flex-col items-baseline md:items-end justify-between gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-[#EFEBE4]">
                    <span className="text-xs text-[#76706A]">성향 적합도</span>
                    <span className="font-code-mono text-2xl sm:text-3xl font-semibold text-[#9B111E]">
                      {match.matchScore}%
                    </span>
                  </div>
                </div>

                {/* Structured Work Environment Specs */}
                <div className="mt-5 pt-5 border-t border-[#EFEBE4] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div>
                    <div className="text-xs font-medium text-[#76706A]">근무 장소</div>
                    <div className="mt-1 font-medium text-[#181615]">
                      {job.workEnvironment.location}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#76706A]">대인 접촉</div>
                    <div className="mt-1 font-medium text-[#181615]">
                      {job.workEnvironment.socialDensity}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#76706A]">근무 일정</div>
                    <div className="mt-1 font-medium text-[#181615]">
                      {job.workEnvironment.schedulePattern}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#76706A]">시간 및 활동량</div>
                    <div className="mt-1 font-medium text-[#181615]">
                      {job.workEnvironment.weeklyHours} · {job.workEnvironment.physicalDemand}
                    </div>
                  </div>
                </div>

                {/* Matched Trait Rationale + Actions */}
                <div className="mt-5 pt-4 border-t border-[#EFEBE4] flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <p className="text-sm text-[#5C5650]">
                    <span className="font-semibold text-[#181615]">추천 이유: </span>
                    {match.matchedReasons[0]}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(job.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-[2px] border transition-colors cursor-pointer min-h-[36px] ${
                        isBookmarked
                          ? 'bg-[#7D5E32] text-white border-[#7D5E32]'
                          : 'bg-[#FAF8F5] text-[#181615] border-[#DCD6CC] hover:border-[#9B111E]'
                      }`}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                      <span>{isBookmarked ? '관심 직무 담김' : '관심 목록 담기'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedJobId(isExpanded ? null : job.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9B111E] hover:text-[#7C0D18] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 py-1"
                    >
                      <span>{isExpanded ? '매칭 분석 접기' : '산출 근거 보기'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-[#E5E0D8] grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#FAF8F5] p-4 sm:p-5 rounded-[2px]">
                    <div className="lg:col-span-6 space-y-2.5">
                      <h4 className="text-sm font-bold text-[#181615]">
                        4대 성향 축별 적합도 산출 내역
                      </h4>
                      <div className="space-y-2">
                        {match.axisBreakdown.map((item) => (
                          <div
                            key={item.axis}
                            className="flex items-center justify-between text-sm gap-4"
                          >
                            <span className="text-[#4D4844]">{item.label}</span>
                            <div className="flex items-center gap-3 flex-1 max-w-[200px]">
                              <div className="h-1.5 flex-1 bg-[#E5E0D8] overflow-hidden">
                                <div
                                  className="h-full bg-[#9B111E]"
                                  style={{ width: `${item.fitPercent}%` }}
                                />
                              </div>
                              <span className="font-code-mono text-xs font-semibold text-[#181615] w-9 text-right">
                                {item.fitPercent}%
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-2.5">
                      <h4 className="text-sm font-bold text-[#181615]">
                        맞춤 추천 근거 및 지원 팁
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#4D4844]">
                        {match.matchedReasons.map((r, rIdx) => (
                          <li key={rIdx}>· {r}</li>
                        ))}
                      </ul>
                      <p className="text-sm text-[#7D5E32] font-semibold pt-1">
                        준비 팁: {job.preparationTip}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {rankedJobs.length > 5 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setShowAllJobs((prev) => !prev)}
              className="px-6 py-3 text-sm sm:text-base font-semibold text-[#181615] bg-white border border-[#181615] hover:bg-[#F4F1EC] rounded-[2px] transition-colors cursor-pointer min-h-[46px]"
            >
              {showAllJobs
                ? '상위 5개 직무만 보기'
                : `추천 직무 전체 보기 (${rankedJobs.length}개)`}
            </button>
          </div>
        )}
      </section>

      {/* Partner Archetypes */}
      <section className="pt-8 border-t border-[#E5E0D8]">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[#181615] flex items-center gap-2">
              <Users className="w-5 h-5 text-[#9B111E]" />
              <span>함께 일하면 좋은 동료 유형</span>
            </h2>
            <p className="text-sm text-[#5C5650] mt-1">
              카드를 누르면 해당 유형의 상세 결과와 추천 직무를 바로 확인하실 수 있습니다.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDirectory}
            className="text-sm font-semibold text-[#9B111E] hover:text-[#7C0D18] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            16가지 유형 모두 보기
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bestPartner && (
            <button
              type="button"
              onClick={() => onSelectArchetype(bestPartner.code)}
              className="text-left bg-white border border-[#E5E0D8] hover:border-[#9B111E] rounded-[2px] p-6 transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-[#9B111E] mb-1.5">
                손발이 척척 맞는 짝꿍 유형
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-code-mono text-xl font-semibold text-[#181615]">
                  {bestPartner.code}
                </span>
                <span className="font-editorial text-xl font-bold text-[#181615]">
                  {bestPartner.title}
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-base text-[#4D4844] leading-relaxed">
                {archetype.bestMatch.reason}
              </p>
            </button>
          )}

          {growthPartner && (
            <button
              type="button"
              onClick={() => onSelectArchetype(growthPartner.code)}
              className="text-left bg-white border border-[#E5E0D8] hover:border-[#7D5E32] rounded-[2px] p-6 transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-[#7D5E32] mb-1.5">
                서로의 빈틈을 채워주는 보완 유형
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-code-mono text-xl font-semibold text-[#181615]">
                  {growthPartner.code}
                </span>
                <span className="font-editorial text-xl font-bold text-[#181615]">
                  {growthPartner.title}
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-base text-[#4D4844] leading-relaxed">
                {archetype.growthMatch.reason}
              </p>
            </button>
          )}
        </div>
      </section>

      {/* Nearest Senior Job Agency Finder by Address */}
      <NearestAgencyFinder
        selectedAgencyId={selectedAgencyId}
        onSelectAgency={onSelectAgency}
        title="내 집 주소로 가장 가까운 노인일자리 기관 찾기"
        subtitle="검사 결과를 들고 방문·전화 상담을 받을 수 있는 가까운 시니어클럽과 복지관을 바로 찾아보세요."
      />

      {/* Cheonan Senior Club Luxury Concierge Integration Card */}
      <section className="pt-4">
        <div className="bg-[#181615] text-[#FAF8F5] rounded-[2px] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs sm:text-sm font-semibold text-[#D6B88D]">
              {AGENCY_INFO.fullName} 연계 안내
            </div>
            <h2 className="font-editorial text-2xl font-bold text-white">
              검사 결과를 가지고 {AGENCY_INFO.shortName} 일자리 상담을 받아보세요
            </h2>
            <p className="text-sm sm:text-base text-[#D4CEC6] leading-relaxed">
              공식 홈페이지에서 현재 모집 중인 사업단 공고를 바로 확인하거나, 위의 ‘상담
              준비표’를 눌러 방문·전화 상담 시 담당자에게 성향 결과를 전달하실 수 있습니다.
            </p>
            <div className="pt-1 text-xs sm:text-sm text-[#A8A199]">
              <span>{AGENCY_INFO.address}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span className="font-code-mono text-white">{AGENCY_INFO.phones[0]}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={AGENCY_INFO.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#9B111E] hover:bg-[#B81626] rounded-[2px] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
            >
              <span>{AGENCY_INFO.shortName} 홈페이지</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={`tel:${AGENCY_INFO.phones[0]}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-transparent border border-white/30 hover:border-white rounded-[2px] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
            >
              <Phone className="w-4 h-4" />
              <span>전화 상담 ({AGENCY_INFO.phones[0]})</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
