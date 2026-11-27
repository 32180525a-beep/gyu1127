import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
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

        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#9B111E] hover:bg-[#7C0D18] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[46px]"
        >
          <span>내 성향 직접 테스트하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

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
