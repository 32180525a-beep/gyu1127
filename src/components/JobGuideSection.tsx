import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Building2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
  Sparkles,
} from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyInfo';
import {
  APPLICATION_STEPS,
  SENIOR_BUSINESS_UNITS,
} from '../data/businessUnits';
import { FAQ_ITEMS, JOB_PROGRAMS } from '../data/jobPrograms';
import { SeniorJobAgency } from '../data/seniorAgencies';
import { JobProgramCategory } from '../types/careerTest';
import { NearestAgencyFinder } from './NearestAgencyFinder';

interface JobGuideSectionProps {
  savedCode?: string;
  bookmarkedIds: string[];
  selectedAgencyId?: string | null;
  onStartQuiz: () => void;
  onSelectArchetype: (code: string) => void;
  onToggleBookmark: (id: string) => void;
  onSelectAgency: (agency: SeniorJobAgency, distanceKm?: number) => void;
}

const UNIT_TABS: { id: JobProgramCategory | 'ALL'; label: string }[] = [
  { id: 'ALL', label: '전체 사업단' },
  { id: '공익활동형', label: '공익활동형' },
  { id: '역량활용형', label: '역량활용형' },
  { id: '공동체사업단', label: '공동체사업단' },
  { id: '취업알선형', label: '취업알선형' },
];

export function JobGuideSection({
  savedCode,
  bookmarkedIds,
  selectedAgencyId,
  onStartQuiz,
  onSelectArchetype,
  onToggleBookmark,
  onSelectAgency,
}: JobGuideSectionProps) {
  const [unitFilter, setUnitFilter] = useState<JobProgramCategory | 'ALL'>('ALL');
  const [onlyMyType, setOnlyMyType] = useState(false);
  const [unitQuery, setUnitQuery] = useState('');
  const [showAllUnits, setShowAllUnits] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const countsByType = useMemo(() => {
    const counts: Record<JobProgramCategory | 'ALL', number> = {
      ALL: SENIOR_BUSINESS_UNITS.length,
      공익활동형: 0,
      역량활용형: 0,
      공동체사업단: 0,
      취업알선형: 0,
    };
    for (const u of SENIOR_BUSINESS_UNITS) {
      counts[u.programType] += 1;
    }
    return counts;
  }, []);

  const filteredUnits = useMemo(() => {
    const q = unitQuery.trim().toLowerCase();
    return SENIOR_BUSINESS_UNITS.filter((unit) => {
      if (unitFilter !== 'ALL' && unit.programType !== unitFilter) {
        return false;
      }
      if (onlyMyType && savedCode && !unit.recommendedTypes.includes(savedCode)) {
        return false;
      }
      if (!q) return true;
      return (
        unit.name.toLowerCase().includes(q) ||
        unit.operatingAgency.toLowerCase().includes(q) ||
        unit.summary.toLowerCase().includes(q) ||
        unit.activities.some((a) => a.toLowerCase().includes(q)) ||
        unit.recommendedTypes.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [unitFilter, onlyMyType, savedCode, unitQuery]);

  const isFiltered = unitFilter !== 'ALL' || onlyMyType || unitQuery.trim().length > 0;
  const visibleUnits =
    isFiltered || showAllUnits ? filteredUnits : filteredUnits.slice(0, 10);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-16">
      {/* Section 0: Interactive Address-Based Nearest Agency Finder */}
      <NearestAgencyFinder
        selectedAgencyId={selectedAgencyId}
        onSelectAgency={onSelectAgency}
      />

      {/* Section 1: Business Units Directory (사업단 안내) */}
      <section id="business-units" className="pt-8 border-t border-[#E5E0D8] space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5E0D8]">
          <div>
            <p className="text-sm font-semibold text-[#9B111E] mb-1.5">
              전국 시니어클럽 · 복지관 운영 모델
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#181615]">
              시니어 일자리 주요 사업단 안내
            </h1>
            <p className="mt-2.5 text-base text-[#5C5650] max-w-2xl">
              실제로 지역 시니어클럽과 복지관에서 운영하는{' '}
              <span className="font-code-mono font-semibold text-[#181615]">
                {SENIOR_BUSINESS_UNITS.length}
              </span>
              개 대표 사업단입니다. 운영 기관, 모집 시기, 활동비 수준과 어울리는 성향 유형을
              한눈에 살펴보세요.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#9B111E] hover:bg-[#7C0D18] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[46px]"
          >
            <span>내 성향 테스트하기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-[2px] border border-[#E5E0D8]"
              role="tablist"
              aria-label="사업단 유형 필터"
            >
              {UNIT_TABS.map((tab) => {
                const active = unitFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setUnitFilter(tab.id)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                      active
                        ? 'bg-[#9B111E] text-white font-semibold'
                        : 'text-[#5C5650] hover:text-[#181615]'
                    }`}
                  >
                    {tab.label}{' '}
                    <span
                      className={`font-code-mono text-xs ml-0.5 ${
                        active ? 'text-white/85' : 'text-[#76706A]'
                      }`}
                    >
                      {countsByType[tab.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {savedCode && (
                <button
                  type="button"
                  onClick={() => setOnlyMyType((prev) => !prev)}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${
                    onlyMyType
                      ? 'bg-[#7D5E32] text-white border-[#7D5E32]'
                      : 'bg-white text-[#181615] border-[#DCD6CC] hover:border-[#181615]'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>내 성향({savedCode}) 추천 사업단만</span>
                </button>
              )}

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#76706A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={unitQuery}
                  onChange={(e) => setUnitQuery(e.target.value)}
                  placeholder="사업단·수행기관 검색 (예: 실버카페)"
                  aria-label="사업단 또는 수행기관 검색"
                  className="w-full pl-10 pr-4 py-2.5 text-sm sm:text-base bg-white border border-[#DCD6CC] rounded-[2px] text-[#181615] placeholder:text-[#8A837C] focus:outline-none focus:border-[#9B111E] min-h-[44px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Business Units Grid */}
        {filteredUnits.length === 0 ? (
          <div className="bg-white border border-[#E5E0D8] rounded-[2px] p-10 text-center">
            <p className="text-lg font-medium text-[#181615]">
              조건에 해당하는 사업단을 찾지 못했습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                setUnitFilter('ALL');
                setOnlyMyType(false);
                setUnitQuery('');
              }}
              className="mt-4 px-5 py-2.5 text-sm font-semibold text-[#9B111E] border border-[#9B111E] rounded-[2px] hover:bg-[#9B111E]/5 cursor-pointer"
            >
              전체 사업단 다시 보기
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {visibleUnits.map((unit) => {
                const matchesSaved = savedCode
                  ? unit.recommendedTypes.includes(savedCode)
                  : false;
                const isBookmarked = bookmarkedIds.includes(unit.id);

                return (
                  <article
                    key={unit.id}
                    className={`bg-white rounded-[2px] p-6 sm:p-7 flex flex-col justify-between border transition-colors ${
                      matchesSaved
                        ? 'border-[#9B111E]'
                        : 'border-[#E5E0D8] hover:border-[#B8B0A4]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#76706A] mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#9B111E]">
                            {unit.programType}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{unit.recruitTiming}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(unit.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-[2px] border transition-colors cursor-pointer ${
                            isBookmarked
                              ? 'bg-[#7D5E32] text-white border-[#7D5E32]'
                              : 'bg-[#FAF8F5] text-[#4D4844] border-[#E5E0D8] hover:border-[#9B111E] hover:text-[#9B111E]'
                          }`}
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                          <span>{isBookmarked ? '찜 완료' : '관심 담기'}</span>
                        </button>
                      </div>

                      <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#181615] leading-snug">
                        {unit.name}
                      </h2>

                      <p className="mt-2.5 text-sm sm:text-base text-[#4D4844] leading-relaxed">
                        {unit.summary}
                      </p>

                      <div className="mt-4 pt-4 border-t border-[#EFEBE4]">
                        <h3 className="text-xs font-semibold text-[#76706A] mb-2">
                          주요 현장 활동
                        </h3>
                        <ul className="space-y-1.5 text-sm text-[#4D4844]">
                          {unit.activities.map((act, aIdx) => (
                            <li key={aIdx}>· {act}</li>
                          ))}
                        </ul>
                      </div>

                      <dl className="mt-4 pt-4 border-t border-[#EFEBE4] space-y-2 text-sm">
                        <div className="flex flex-col sm:flex-row sm:gap-3">
                          <dt className="font-semibold text-[#181615] shrink-0 w-28 whitespace-nowrap">
                            수행 기관
                          </dt>
                          <dd className="text-[#4D4844]">{unit.operatingAgency}</dd>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:gap-3">
                          <dt className="font-semibold text-[#181615] shrink-0 w-28 whitespace-nowrap">
                            참여 조건
                          </dt>
                          <dd className="text-[#4D4844]">{unit.targetCondition}</dd>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:gap-3">
                          <dt className="font-semibold text-[#181615] shrink-0 w-28 whitespace-nowrap">
                            활동비·급여
                          </dt>
                          <dd className="text-[#7D5E32] font-semibold">
                            {unit.compensationHint}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Clickable Recommended Archetypes */}
                    <div className="mt-5 pt-4 border-t border-[#EFEBE4] flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#76706A]">
                        어울리는 성향 유형 (눌러서 상세 보기)
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {unit.recommendedTypes.map((code) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => onSelectArchetype(code)}
                            className={`font-code-mono text-sm font-semibold px-2.5 py-1 rounded-[2px] border transition-colors cursor-pointer ${
                              savedCode === code
                                ? 'bg-[#9B111E] text-white border-[#9B111E]'
                                : 'bg-[#FAF8F5] text-[#181615] border-[#DCD6CC] hover:border-[#9B111E]'
                            }`}
                          >
                            {code}
                          </button>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {!isFiltered && filteredUnits.length > 10 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllUnits((prev) => !prev)}
                  className="px-6 py-3 text-sm sm:text-base font-semibold text-[#181615] bg-white border border-[#181615] hover:bg-[#F4F1EC] rounded-[2px] transition-colors cursor-pointer min-h-[46px]"
                >
                  {showAllUnits
                    ? '대표 10개 사업단만 보기'
                    : `전체 사업단 모두 보기 (총 ${filteredUnits.length}개)`}
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Section 2: Application Workflow & Official Portals */}
      <section className="pt-8 border-t border-[#E5E0D8] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#181615]">
              사업단 참여 신청 절차 및 공식 안내 창구
            </h2>
            <p className="text-sm sm:text-base text-[#5C5650] mt-1">
              방문 접수와 온라인 신청 모두 가능하며, 거주지 기준 수행기관에서 친절히 안내해
              드립니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {APPLICATION_STEPS.map((item) => (
            <article
              key={item.step}
              className="bg-white border border-[#E5E0D8] rounded-[2px] p-6"
            >
              <div className="font-code-mono text-sm font-semibold text-[#9B111E] mb-2">
                STEP {item.step}
              </div>
              <h3 className="font-editorial text-lg font-bold text-[#181615]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#4D4844] leading-relaxed">{item.detail}</p>
            </article>
          ))}
        </div>

        {/* Official Contact Directory Strip */}
        <div className="bg-white border border-[#E5E0D8] rounded-[2px] overflow-hidden">
          <div className="bg-[#181615] text-[#FAF8F5] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#D6B88D]">
                <Building2 className="w-4 h-4" />
                <span>{AGENCY_INFO.fullName} (운영 연계 기관)</span>
              </div>
              <p className="text-sm sm:text-base text-[#E5E0D8] leading-relaxed max-w-3xl">
                {AGENCY_INFO.address} · 대표전화{' '}
                <span className="font-code-mono font-semibold text-white">
                  {AGENCY_INFO.phones.join(' / ')}
                </span>{' '}
                · 이메일 <span className="font-code-mono text-white">{AGENCY_INFO.email}</span>
              </p>
              <p className="text-xs sm:text-sm text-[#A8A199]">
                주요 운영 사업단: {AGENCY_INFO.cheonanUnitsSummary.join(' · ')}
              </p>
            </div>

            <a
              href={AGENCY_INFO.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#9B111E] hover:bg-[#B81626] rounded-[2px] transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
            >
              <span>공식 홈페이지 바로가기</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-sm font-bold text-[#7D5E32] mb-1.5">
                노인일자리여기 (온라인 통합 포털)
              </div>
              <p className="text-sm text-[#4D4844] leading-relaxed">
                전국 및 천안 지역 시니어클럽·복지관의 실시간 모집 중인 사업단을 검색하고
                온라인 신청할 수 있습니다.
              </p>
              <a
                href="https://www.seniorro.or.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-sm font-semibold text-[#181615] underline underline-offset-4 hover:text-[#9B111E]"
              >
                seniorro.or.kr 바로가기
              </a>
            </div>

            <div>
              <div className="text-sm font-bold text-[#7D5E32] mb-1.5">
                오프라인 방문 · 전화 상담
              </div>
              <p className="text-sm text-[#4D4844] leading-relaxed">
                신분증을 지참해 천안시시니어클럽, 거주지 읍·면·동 주민센터, 대한노인회 지회
                또는 노인복지관을 방문하시면 접수를 도와드립니다.
              </p>
              <p className="mt-2 text-sm font-semibold text-[#181615]">
                보건복지상담센터 <span className="font-code-mono">129</span> (국번 없이)
              </p>
            </div>

            <div>
              <div className="text-sm font-bold text-[#7D5E32] mb-1.5">
                만 50~64세 민간·경력직 연계
              </div>
              <p className="text-sm text-[#4D4844] leading-relaxed">
                퇴직 전 경력을 살린 자문·시니어인턴십·재취업을 원하신다면 고용24(워크넷) 및
                지역 중장년내일센터를 함께 활용하세요.
              </p>
              <a
                href="https://www.work24.go.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-sm font-semibold text-[#181615] underline underline-offset-4 hover:text-[#9B111E]"
              >
                고용24(work24.go.kr) 바로가기
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Program Tracks Guide (일자리 제도) */}
      <section id="programs" className="pt-8 border-t border-[#E5E0D8] space-y-6">
        <div>
          <p className="text-sm font-semibold text-[#9B111E] mb-1.5">
            알아두면 쉬운 시니어 일자리 제도
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#181615]">
            네 가지 시니어 일자리 유형 비교
          </h2>
          <p className="mt-2 text-base text-[#5C5650] max-w-2xl">
            사업단별로 참여 연령, 월 활동 시간, 급여·활동비 체계가 다르므로 내 상황에 맞는
            유형을 비교해 보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {JOB_PROGRAMS.map((prog, idx) => (
            <article
              key={prog.id}
              className="bg-white border border-[#E5E0D8] rounded-[2px] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#76706A] mb-2">
                  <span className="font-code-mono font-semibold text-[#9B111E]">
                    0{idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{prog.shortName}</span>
                </div>

                <h3 className="font-editorial text-2xl font-bold text-[#181615]">
                  {prog.officialName}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#4D4844] leading-relaxed">
                  {prog.summary}
                </p>

                <dl className="mt-5 pt-5 border-t border-[#EFEBE4] space-y-2.5 text-sm">
                  <div className="flex flex-col sm:flex-row sm:gap-3">
                    <dt className="font-semibold text-[#181615] shrink-0 w-28 whitespace-nowrap">
                      참여 대상
                    </dt>
                    <dd className="text-[#4D4844]">{prog.targetAge}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-3">
                    <dt className="font-semibold text-[#181615] shrink-0 w-28 whitespace-nowrap">
                      활동 시간
                    </dt>
                    <dd className="text-[#4D4844]">{prog.hoursHint}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-3">
                    <dt className="font-semibold text-[#181615] shrink-0 w-28 whitespace-nowrap">
                      대표 직무
                    </dt>
                    <dd className="text-[#4D4844]">{prog.examples.join(' · ')}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-3">
                    <dt className="font-semibold text-[#181615] shrink-0 w-28 whitespace-nowrap">
                      신청 창구
                    </dt>
                    <dd className="text-[#7D5E32] font-semibold">{prog.whereToApply}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 4: FAQ Section */}
      <section id="faq" className="pt-8 border-t border-[#E5E0D8] space-y-6">
        <div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#181615]">
            자주 묻는 질문
          </h2>
          <p className="text-sm sm:text-base text-[#5C5650] mt-1">
            성향 테스트 이용 방법과 시니어 사업단 신청 전 궁금한 점을 모았습니다.
          </p>
        </div>

        <div className="bg-white border border-[#E5E0D8] rounded-[2px] divide-y divide-[#EFEBE4]">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer min-h-[44px]"
                >
                  <span className="font-editorial text-base sm:text-lg font-bold text-[#181615]">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#9B111E] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#76706A] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm sm:text-base text-[#4D4844] leading-relaxed max-w-3xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
