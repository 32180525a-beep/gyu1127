import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppView = 'landing' | 'quiz' | 'result' | 'directory' | 'guide';

interface HeaderProps {
  currentView: AppView;
  hasSavedResult: boolean;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onStartQuiz: () => void;
}

export function Header({
  currentView,
  hasSavedResult,
  onNavigate,
  onStartQuiz,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E5E0D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single Brand Wordmark / Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('landing')}
          aria-label="사회복지법인 중문복지재단 천안시시니어클럽 홈으로 이동"
          className="flex items-center shrink-0 cursor-pointer hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B111E]"
        >
          <img
            src="/assets/aistudio/image_9a205bd5.png"
            alt="사회복지법인 중문복지재단 천안시시니어클럽"
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#5C5650]">
          <button
            type="button"
            onClick={() => handleLinkClick('landing')}
            className={`whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
              currentView === 'landing'
                ? 'border-[#9B111E] text-[#181615] font-semibold'
                : 'border-transparent hover:text-[#181615] hover:border-[#D6D0C6]'
            }`}
          >
            테스트 소개
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('directory')}
            className={`whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
              currentView === 'directory'
                ? 'border-[#9B111E] text-[#181615] font-semibold'
                : 'border-transparent hover:text-[#181615] hover:border-[#D6D0C6]'
            }`}
          >
            16가지 유형
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('guide', 'business-units')}
            className={`whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
              currentView === 'guide'
                ? 'border-[#9B111E] text-[#181615] font-semibold'
                : 'border-transparent hover:text-[#181615] hover:border-[#D6D0C6]'
            }`}
          >
            사업단 안내
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('guide', 'nearest-agency')}
            className="whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent hover:text-[#181615] hover:border-[#D6D0C6] transition-colors cursor-pointer"
          >
            가까운 기관 찾기
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('guide', 'programs')}
            className="whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent hover:text-[#181615] hover:border-[#D6D0C6] transition-colors cursor-pointer"
          >
            일자리 제도
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              if (hasSavedResult && currentView !== 'result') {
                onNavigate('result');
              } else {
                onStartQuiz();
              }
            }}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#9B111E] hover:bg-[#7C0D18] rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181615]"
          >
            {hasSavedResult && currentView !== 'result' ? '내 결과 보기' : '테스트 시작'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="lg:hidden p-2.5 text-[#4D4844] hover:text-[#181615] hover:bg-[#F4F1EC] rounded-[2px] transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5E0D8] px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleLinkClick('landing')}
            className="w-full text-left px-3 py-3 text-base font-medium text-[#181615] hover:bg-[#FAF8F5] rounded-[2px] cursor-pointer"
          >
            테스트 소개
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('directory')}
            className="w-full text-left px-3 py-3 text-base font-medium text-[#181615] hover:bg-[#FAF8F5] rounded-[2px] cursor-pointer"
          >
            16가지 유형 도감
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('guide', 'nearest-agency')}
            className="w-full text-left px-3 py-3 text-base font-medium text-[#9B111E] hover:bg-[#FAF8F5] rounded-[2px] cursor-pointer"
          >
            주소로 가까운 기관 찾기
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('guide', 'business-units')}
            className="w-full text-left px-3 py-3 text-base font-medium text-[#181615] hover:bg-[#FAF8F5] rounded-[2px] cursor-pointer"
          >
            시니어 사업단 안내
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('guide', 'programs')}
            className="w-full text-left px-3 py-3 text-base font-medium text-[#181615] hover:bg-[#FAF8F5] rounded-[2px] cursor-pointer"
          >
            일자리 제도 안내
          </button>
        </div>
      )}
    </header>
  );
}
