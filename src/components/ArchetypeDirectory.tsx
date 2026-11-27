import { useMemo, useState } from 'react';
import { ArrowRight, GitCompare, Search } from 'lucide-react';
import { ARCHETYPE_ORDER, SENIOR_ARCHETYPES } from '../data/archetypes';
import { ArchetypeFamily } from '../types/careerTest';
import { EditorialImage } from './EditorialImage';

interface ArchetypeDirectoryProps {
  onSelectArchetype: (code: string) => void;
  onStartQuiz: () => void;
}

const FAMILY_TABS: { id: ArchetypeFamily | 'ALL'; label: string }[] = [
  { id: 'ALL', label: '전체 16유형' },
  { id: 'community_care', label: '교류 · 돌봄형' },
  { id: 'culture_mentor', label: '지식 · 문화형' },
  { id: 'craft_artisan', label: '실무 · 장인형' },
  { id: 'system_advisor', label: '체계 · 전문형' },
];

export function ArchetypeDirectory({
  onSelectArchetype,
  onStartQuiz,
}: ArchetypeDirectoryProps) {
  const [familyFilter, setFamilyFilter] = useState<ArchetypeFamily | 'ALL'>('ALL');
  const [query, setQuery] = useState('');
  const [showCompare, setShowCompare] = useState(false);
  const [compareA, setCompareA] = useState('ESFJ');
  const [compareB, setCompareB] = useState('ISFJ');

  const filteredArchetypes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHETYPE_ORDER.map((code) => SENIOR_ARCHETYPES[code]).filter((item) => {
      if (familyFilter !== 'ALL' && item.family !== familyFilter) {
        return false;
      }
      if (!q) return true;
      const jobMatches = item.recommendedJobs.some((j) =>
        j.title.toLowerCase().includes(q)
      );
      return (
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        jobMatches
      );
    });
  }, [familyFilter, query]);

  const synergySummary = useMemo(() => {
    const typeA = SENIOR_ARCHETYPES[compareA];
    const typeB = SENIOR_ARCHETYPES[compareB];
    if (!typeA || !typeB) return null;

    if (compareA === compareB) {
      return {
        headline: '같은 성향이 만나 호흡이 빠른 일심동체 콤비',
        detail:
          '일하는 속도와 가치관이 꼭 닮아 별다른 설명 없이도 금방 손발을 맞출 수 있습니다. 다만 지나치게 한쪽으로 치우치지 않도록 규칙이나 휴식을 함께 챙기면 좋습니다.',
        sharedJob: typeA.recommendedJobs[0]?.title,
      };
    }

    const diffCount = [0, 1, 2, 3].filter((i) => compareA[i] !== compareB[i]).length;
    const isBestMatch =
      typeA.bestMatch.code === compareB || typeB.bestMatch.code === compareA;

    const headline = isBestMatch
      ? '서로의 강점이 빛나는 최고 궁합 시니어 파트너'
      : diffCount <= 2
        ? '공통점이 많아 편안하게 어울리는 안정형 콤비'
        : '서로 다른 시선으로 빈틈을 채워주는 상호보완 파트너';

    const detail = isBestMatch
      ? typeA.bestMatch.code === compareB
        ? typeA.bestMatch.reason
        : typeB.bestMatch.reason
      : `활동 방식과 보람 포인트에서 ${4 - diffCount}가지 공통점을 바탕으로 편안히 어울리고, 나머지 ${diffCount}가지 차이점이 현장의 균형을 잡아줍니다.`;

    const aJobTitles = typeA.recommendedJobs.map((j) => j.title);
    const shared = typeB.recommendedJobs.find((j) => aJobTitles.includes(j.title));

    return {
      headline,
      detail,
      sharedJob: shared?.title ?? `${typeA.recommendedJobs[0].title} · ${typeB.recommendedJobs[0].title}`,
    };
  }, [compareA, compareB]);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E5E0D8]">
        <div>
          <p className="text-sm font-semibold text-[#9B111E] mb-1.5">
            시니어 커리어 MBTI 백과
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#181615]">
            16가지 시니어 일자리 성향 유형 도감
          </h1>
          <p className="mt-2.5 text-base text-[#5C5650] max-w-2xl">
            유형 카드를 누르면 해당 성향의 강점, 어울리는 근무 환경, 알고리즘 추천 직무 리스트를
            자세히 확인하실 수 있습니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowCompare((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap min-h-[46px] ${
              showCompare
                ? 'bg-[#7D5E32] text-white border-[#7D5E32]'
                : 'bg-white text-[#181615] border-[#DCD6CC] hover:border-[#181615]'
            }`}
          >
            <GitCompare className="w-4 h-4" />
            <span>두 유형 궁합 비교하기</span>
          </button>

          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#9B111E] hover:bg-[#7C0D18] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
          >
            <span>내 성향 직접 테스트하기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Two-Type Synergy Explorer */}
      {showCompare && synergySummary && (
        <section className="bg-white border border-[#9B111E]/40 rounded-[2px] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#EFEBE4]">
            <div>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#181615]">
                두 유형 함께 일하기 궁합 비교기
              </h2>
              <p className="text-sm text-[#5C5650]">
                배우자, 친구, 동료 어르신의 유형을 선택해 일터에서의 호흡을 확인해 보세요.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-4 space-y-1.5">
              <label htmlFor="compare-a" className="block text-xs font-semibold text-[#76706A]">
                첫 번째 유형
              </label>
              <select
                id="compare-a"
                value={compareA}
                onChange={(e) => setCompareA(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm sm:text-base font-medium bg-[#FAF8F5] border border-[#DCD6CC] rounded-[2px] text-[#181615] focus:outline-none focus:border-[#9B111E] min-h-[46px]"
              >
                {ARCHETYPE_ORDER.map((code) => (
                  <option key={code} value={code}>
                    {code} · {SENIOR_ARCHETYPES[code].title}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4 space-y-1.5">
              <label htmlFor="compare-b" className="block text-xs font-semibold text-[#76706A]">
                두 번째 유형
              </label>
              <select
                id="compare-b"
                value={compareB}
                onChange={(e) => setCompareB(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm sm:text-base font-medium bg-[#FAF8F5] border border-[#DCD6CC] rounded-[2px] text-[#181615] focus:outline-none focus:border-[#9B111E] min-h-[46px]"
              >
                {ARCHETYPE_ORDER.map((code) => (
                  <option key={code} value={code}>
                    {code} · {SENIOR_ARCHETYPES[code].title}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4 bg-[#FAF8F5] border border-[#E5E0D8] rounded-[2px] p-4">
              <div className="text-xs font-semibold text-[#9B111E] mb-1">
                {compareA} × {compareB} 시너지
              </div>
              <div className="font-editorial text-base font-bold text-[#181615]">
                {synergySummary.headline}
              </div>
            </div>
          </div>

          <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-[2px] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <p className="text-sm sm:text-base text-[#4D4844] leading-relaxed">
                {synergySummary.detail}
              </p>
              <p className="text-xs sm:text-sm text-[#7D5E32] font-semibold">
                함께 어울리는 일자리: {synergySummary.sharedJob}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onSelectArchetype(compareA)}
                className="px-3.5 py-2 text-xs font-semibold bg-white border border-[#DCD6CC] hover:border-[#9B111E] rounded-[2px] cursor-pointer"
              >
                {compareA} 상세 보기
              </button>
              <button
                type="button"
                onClick={() => onSelectArchetype(compareB)}
                className="px-3.5 py-2 text-xs font-semibold bg-white border border-[#DCD6CC] hover:border-[#9B111E] rounded-[2px] cursor-pointer"
              >
                {compareB} 상세 보기
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Filter Tabs & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-[2px] border border-[#E5E0D8]"
          role="tablist"
          aria-label="성향 그룹 필터"
        >
          {FAMILY_TABS.map((tab) => {
            const active = familyFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFamilyFilter(tab.id)}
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

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#76706A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="유형, 직무명 검색 (예: 바리스타, 도슨트)"
            aria-label="시니어 성향 유형 또는 직무 검색"
            className="w-full pl-10 pr-4 py-2.5 text-sm sm:text-base bg-white border border-[#DCD6CC] rounded-[2px] text-[#181615] placeholder:text-[#8A837C] focus:outline-none focus:border-[#9B111E] min-h-[44px]"
          />
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredArchetypes.length === 0 ? (
        <div className="bg-white border border-[#E5E0D8] rounded-[2px] p-12 text-center">
          <p className="text-lg font-medium text-[#181615]">
            검색 조건에 맞는 성향 유형을 찾지 못했습니다.
          </p>
          <button
            type="button"
            onClick={() => {
              setFamilyFilter('ALL');
              setQuery('');
            }}
            className="mt-4 px-5 py-2.5 text-sm font-semibold text-[#9B111E] border border-[#9B111E] rounded-[2px] hover:bg-[#9B111E]/5 cursor-pointer"
          >
            전체 유형 다시 보기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredArchetypes.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onSelectArchetype(item.code)}
              className="group text-left bg-white border border-[#E5E0D8] hover:border-[#9B111E] rounded-[2px] overflow-hidden flex flex-col transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B111E]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#EFEBE4] bg-[#F4F1EC]">
                <EditorialImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  fallbackLabel={item.code}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#76706A] mb-2">
                    <span className="font-code-mono text-base font-semibold text-[#9B111E]">
                      {item.code}
                    </span>
                    <span>{item.familyLabel}</span>
                  </div>
                  <h2 className="font-editorial text-[18px] font-bold text-[#181615] tracking-tight leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4D4844] leading-[1.65]">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EFEBE4] text-xs text-[#76706A] leading-relaxed">
                  대표 직무: <span className="text-[#181615] font-medium">{item.recommendedJobs[0].title}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </main>
  );
}
