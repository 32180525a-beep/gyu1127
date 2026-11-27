import { ArrowRight, BookOpen, ExternalLink, MapPin, Type } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyInfo';
import { EditorialImage } from './EditorialImage';

interface HeroLandingProps {
  largeText: boolean;
  hasSavedResult: boolean;
  savedCode?: string;
  onToggleLargeText: () => void;
  onStartQuiz: () => void;
  onViewSavedResult: () => void;
  onOpenDirectory: () => void;
  onOpenGuide: () => void;
  onOpenNearestAgency: () => void;
}

const FOUR_AXES = [
  {
    index: '01',
    code: 'E / I',
    title: '활동 무대와 에너지',
    desc: '여럿과 어울려 소통하는 교류형인지, 차분히 한 가지에 집중하는 몰입형인지 살핍니다.',
  },
  {
    index: '02',
    code: 'S / N',
    title: '경험 활용 방식',
    desc: '오랜 실무와 손기술을 쓰는 실무형인지, 지혜와 이야기를 나누는 지식형인지 구분합니다.',
  },
  {
    index: '03',
    code: 'F / T',
    title: '일의 보람과 기준',
    desc: '타인을 보듬는 정서적 공감형인지, 기준과 질서를 세우는 체계·전문형인지 분석합니다.',
  },
  {
    index: '04',
    code: 'J / P',
    title: '생활과 근무 리듬',
    desc: '정해진 요일·시간표의 안정형인지, 상황에 맞춰 조율하는 유연·자율형인지 확인합니다.',
  },
];

export function HeroLanding({
  largeText,
  hasSavedResult,
  savedCode,
  onToggleLargeText,
  onStartQuiz,
  onViewSavedResult,
  onOpenDirectory,
  onOpenGuide,
  onOpenNearestAgency,
}: HeroLandingProps) {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-14">
      {/* Editorial Utility Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-10 border-b border-[#E5E0D8]">
        <div className="text-sm text-[#76706A] flex flex-wrap items-center gap-2">
          <span className="text-[#181615] font-medium">시니어 커리어 성향 진단</span>
          <span aria-hidden="true">·</span>
          <span className="font-code-mono font-medium text-[#181615]">16문항</span>
          <span aria-hidden="true">·</span>
          <span>소요 시간 약 3분</span>
          <span aria-hidden="true">·</span>
          <span>맞춤 직무 및 근무환경 추천</span>
        </div>

        <button
          type="button"
          onClick={onToggleLargeText}
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-[2px] border transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0 ${
            largeText
              ? 'bg-[#9B111E] text-white border-[#9B111E]'
              : 'bg-white text-[#4D4844] border-[#DCD6CC] hover:border-[#181615] hover:text-[#181615]'
          }`}
        >
          <Type className="w-4 h-4" />
          <span>{largeText ? '큰 글씨 켜짐' : '글자 크게 보기'}</span>
        </button>
      </div>

      {/* Magazine Editorial 2-Column Cover Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between py-2">
          <div>
            <p className="text-sm font-semibold text-[#9B111E] tracking-wide mb-4">
              인생2막 나침반 · 천안시시니어클럽 연계
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#181615] leading-[1.35] tracking-tight">
              평생 쌓아온 나의 성향,
              <br />
              어떤 시니어 일자리에서
              <br className="hidden sm:inline" /> 가장 빛날까요?
            </h1>
            <p className="mt-6 text-base sm:text-[17px] text-[#4D4844] leading-[1.8] max-w-lg">
              사람과 어울리는 즐거움, 조용히 집중하는 기쁨, 손끝의 기술과 삶의 지혜까지.
              16가지 MBTI 성향 분석과 직무 매칭 알고리즘으로 나에게 편안하고 보람찬 직업군과
              근무 환경을 추천해 드립니다.
            </p>
          </div>

          <div className="mt-10 pt-7 border-t border-[#E5E0D8] space-y-5">
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base sm:text-lg font-semibold text-white bg-[#9B111E] hover:bg-[#7C0D18] rounded-[2px] transition-colors cursor-pointer min-h-[54px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181615]"
              >
                <span>성향 테스트 시작하기</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {hasSavedResult && savedCode && (
                <button
                  type="button"
                  onClick={onViewSavedResult}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-[#181615] bg-white border border-[#181615] hover:bg-[#F4F1EC] rounded-[2px] transition-colors cursor-pointer min-h-[54px] whitespace-nowrap shrink-0"
                >
                  <span>이전 결과({savedCode}) 보기</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5C5650]">
              <button
                type="button"
                onClick={onOpenNearestAgency}
                className="inline-flex items-center gap-1.5 font-semibold text-[#9B111E] hover:text-[#7C0D18] underline underline-offset-4 cursor-pointer py-1 transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>주소로 가까운 기관 찾기</span>
              </button>
              <button
                type="button"
                onClick={onOpenDirectory}
                className="inline-flex items-center gap-1.5 font-medium text-[#181615] hover:text-[#9B111E] underline underline-offset-4 cursor-pointer py-1 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>16가지 성향 유형 둘러보기</span>
              </button>
              <button
                type="button"
                onClick={onOpenGuide}
                className="font-medium text-[#181615] hover:text-[#9B111E] underline underline-offset-4 cursor-pointer py-1 transition-colors"
              >
                사업단 및 제도 안내
              </button>
              <a
                href={AGENCY_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#7D5E32] hover:text-[#181615] underline underline-offset-4 py-1 transition-colors"
              >
                <span>{AGENCY_INFO.shortName} 공식 홈페이지</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[300px] sm:min-h-[420px] rounded-[2px] overflow-hidden border border-[#E5E0D8] bg-[#F4F1EC]">
            <EditorialImage
              src="/src/assets/images/gomushin_hero_compass_1795757017356.jpg"
              alt="따뜻한 한옥 마당에 둘러앉아 이야기를 나누며 인생 2막을 준비하는 시니어들의 모습"
              className="w-full h-full object-cover"
              fallbackLabel="인생2막 나침반"
            />
          </div>
        </div>
      </section>

      {/* 4-Column Curated Editorial Axis Strip */}
      <section className="mt-16 pt-12 border-t border-[#E5E0D8]">
        <div className="mb-8">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#181615]">
            네 가지 기준으로 찾는 맞춤 일자리
          </h2>
          <p className="text-sm sm:text-base text-[#5C5650] mt-2">
            단순 성격 분류가 아니라 실제 시니어 근무 현장의 환경 요소를 함께 대조합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FOUR_AXES.map((item) => (
            <article
              key={item.index}
              className="bg-white border border-[#E5E0D8] hover:border-[#9B111E]/50 rounded-[2px] p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-4 pb-3 border-b border-[#EFEBE4]">
                  <span className="font-code-mono font-medium text-[#76706A]">
                    {item.index}
                  </span>
                  <span className="font-code-mono font-semibold text-[#9B111E]">{item.code}</span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#181615]">{item.title}</h3>
                <p className="mt-2.5 text-sm text-[#4D4844] leading-[1.7]">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
