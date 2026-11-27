import { useState } from 'react';
import {
  BookmarkCheck,
  Check,
  Copy,
  MapPin,
  Phone,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import { SENIOR_ARCHETYPES } from '../data/archetypes';
import { SENIOR_BUSINESS_UNITS } from '../data/businessUnits';
import { SENIOR_JOB_CATALOG } from '../data/jobCatalog';
import { SeniorJobAgency } from '../data/seniorAgencies';

export interface SavedBookmarkItem {
  id: string;
  kind: 'job' | 'unit';
  title: string;
  programType: string;
}

interface ConsultationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedTypeCode?: string;
  savedItemIds: string[];
  onRemoveItem: (id: string) => void;
  onClearItems: () => void;
  selectedAgency: SeniorJobAgency | null;
  selectedAgencyDistanceKm?: number;
}

export function resolveBookmarkItem(id: string): SavedBookmarkItem | null {
  const job = SENIOR_JOB_CATALOG.find((j) => j.id === id);
  if (job) {
    return {
      id: job.id,
      kind: 'job',
      title: job.title,
      programType: job.programType,
    };
  }
  const unit = SENIOR_BUSINESS_UNITS.find((u) => u.id === id);
  if (unit) {
    return {
      id: unit.id,
      kind: 'unit',
      title: unit.name,
      programType: unit.programType,
    };
  }
  return null;
}

export function ConsultationDrawer({
  isOpen,
  onClose,
  savedTypeCode,
  savedItemIds,
  onRemoveItem,
  onClearItems,
  selectedAgency,
  selectedAgencyDistanceKm,
}: ConsultationDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const archetype = savedTypeCode ? SENIOR_ARCHETYPES[savedTypeCode] : undefined;
  const resolvedItems = savedItemIds
    .map(resolveBookmarkItem)
    .filter((item): item is SavedBookmarkItem => item !== null);

  const handleCopyPacket = async () => {
    const lines: string[] = ['[시니어 일자리 상담 준비표]'];
    if (archetype) {
      lines.push(`\n■ 나의 성향 유형: ${archetype.code} · ${archetype.title}`);
      lines.push(`  (${archetype.subtitle})`);
    }
    if (resolvedItems.length > 0) {
      lines.push('\n■ 관심 직무 · 사업단 찜 목록:');
      resolvedItems.forEach((item, idx) => {
        lines.push(
          `  ${idx + 1}. ${item.title} (${item.programType} · ${
            item.kind === 'job' ? '추천 직무' : '운영 사업단'
          })`
        );
      });
    }
    if (selectedAgency) {
      lines.push(
        `\n■ 방문 희망 노인일자리 기관: ${selectedAgency.name}${
          selectedAgencyDistanceKm !== undefined ? ` (약 ${selectedAgencyDistanceKm}km)` : ''
        }`
      );
      lines.push(`  - 주소: ${selectedAgency.address}`);
      lines.push(`  - 전화: ${selectedAgency.phone}`);
    }
    lines.push('\n■ 방문 시 준비물: 신분증, 기초연금 수급확인(해당 시), 희망 근무 시간 메모');

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#181615]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="내 일자리 상담 준비표"
    >
      <div className="w-full max-w-lg bg-white h-full border-l border-[#E5E0D8] flex flex-col justify-between overflow-y-auto">
        <div>
          <div className="sticky top-0 bg-white border-b border-[#E5E0D8] px-6 py-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <BookmarkCheck className="w-5 h-5 text-[#9B111E]" />
              <h2 className="font-editorial text-xl font-bold text-[#181615]">
                내 일자리 상담 준비표
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="상담 준비표 닫기"
              className="p-2 text-[#5C5650] hover:text-[#181615] hover:bg-[#FAF8F5] rounded-[2px] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Step 1: MBTI Summary */}
            <div className="bg-[#FAF8F5] border border-[#E5E0D8] rounded-[2px] p-4">
              <div className="text-xs font-semibold text-[#76706A] mb-1">
                나의 성향 진단 유형
              </div>
              {archetype ? (
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-code-mono text-lg font-semibold text-[#9B111E]">
                      {archetype.code}
                    </span>
                    <span className="font-editorial text-lg font-bold text-[#181615]">
                      {archetype.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C5650] mt-1">{archetype.subtitle}</p>
                </div>
              ) : (
                <p className="text-sm text-[#5C5650]">
                  아직 성향 테스트를 완료하지 않으셨습니다. 테스트 후 유형이 자동 반영됩니다.
                </p>
              )}
            </div>

            {/* Step 2: Nearest Selected Agency */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#76706A]">
                선택한 가까운 상담 기관
              </div>
              {selectedAgency ? (
                <div className="border border-[#9B111E]/40 bg-white rounded-[2px] p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial text-base font-bold text-[#181615]">
                      {selectedAgency.name}
                    </span>
                    {selectedAgencyDistanceKm !== undefined && (
                      <span className="font-code-mono text-xs font-semibold text-[#9B111E]">
                        약 {selectedAgencyDistanceKm} km
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#4D4844] flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9B111E] shrink-0 mt-0.5" />
                    <span>{selectedAgency.address}</span>
                  </p>
                  <p className="text-xs font-code-mono font-semibold text-[#181615] flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#7D5E32]" />
                    <span>{selectedAgency.phone}</span>
                  </p>
                </div>
              ) : (
                <div className="border border-dashed border-[#DCD6CC] rounded-[2px] p-4 text-sm text-[#76706A]">
                  ‘가까운 기관 찾기’에서 거주지 주소를 입력해 원하는 기관을 담아보세요.
                </div>
              )}
            </div>

            {/* Step 3: Saved Jobs & Business Units */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#76706A]">
                  찜한 관심 직무 · 사업단 ({resolvedItems.length}건)
                </span>
                {resolvedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearItems}
                    className="text-xs text-[#76706A] hover:text-[#9B111E] underline underline-offset-4 cursor-pointer"
                  >
                    모두 비우기
                  </button>
                )}
              </div>

              {resolvedItems.length === 0 ? (
                <div className="border border-dashed border-[#DCD6CC] rounded-[2px] p-4 text-sm text-[#76706A]">
                  추천 직무나 사업단 카드에서 ‘관심 목록 담기’를 누르면 상담 시 비교하기 좋게
                  모아둘 수 있습니다.
                </div>
              ) : (
                <ul className="divide-y divide-[#EFEBE4] border border-[#E5E0D8] rounded-[2px]">
                  {resolvedItems.map((item) => (
                    <li
                      key={item.id}
                      className="p-3.5 flex items-center justify-between gap-3 bg-white"
                    >
                      <div>
                        <div className="text-xs text-[#9B111E] font-semibold">
                          {item.programType} · {item.kind === 'job' ? '추천 직무' : '운영 사업단'}
                        </div>
                        <div className="text-sm font-bold text-[#181615] mt-0.5">
                          {item.title}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`${item.title} 삭제`}
                        className="p-2 text-[#76706A] hover:text-[#9B111E] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Drawer Footer Actions */}
        <div className="border-t border-[#E5E0D8] bg-[#FAF8F5] p-5 space-y-2.5">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleCopyPacket}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#9B111E] hover:bg-[#7C0D18] rounded-[2px] transition-colors cursor-pointer min-h-[46px]"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '복사 완료!' : '상담 메모 복사'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#181615] bg-white border border-[#181615] hover:bg-[#F4F1EC] rounded-[2px] transition-colors cursor-pointer min-h-[46px]"
            >
              <Printer className="w-4 h-4" />
              <span>화면 인쇄하기</span>
            </button>
          </div>
          <p className="text-xs text-[#76706A] text-center">
            방문·전화 상담 시 복사한 메모를 가족이나 기관 담당자에게 바로 보여주세요.
          </p>
        </div>
      </div>
    </div>
  );
}
