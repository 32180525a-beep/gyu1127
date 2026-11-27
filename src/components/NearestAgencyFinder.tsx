import { FormEvent, useMemo, useState } from 'react';
import {
  Check,
  Compass,
  ExternalLink,
  LocateFixed,
  MapPin,
  Navigation,
  Phone,
  Search,
} from 'lucide-react';
import { SeniorJobAgency } from '../data/seniorAgencies';
import {
  AgencyDistanceResult,
  findNearestAgencies,
  geocodeKoreanAddress,
  GeocodedLocation,
} from '../utils/locationFinder';

interface NearestAgencyFinderProps {
  selectedAgencyId?: string | null;
  onSelectAgency?: (agency: SeniorJobAgency, distanceKm?: number) => void;
  title?: string;
  subtitle?: string;
}

const PRESET_ADDRESSES = [
  '천안시 동남구 신부동',
  '천안시 서북구 불당동',
  '천안시 동남구 병천면',
  '아산시 배방읍',
  '청주시 흥덕구',
  '서울 마포구',
];

const DEFAULT_LOCATION: GeocodedLocation = {
  label: '충청남도 천안시 동남구 사직동 (천안역·터미널 생활권)',
  lat: 36.8098,
  lng: 127.1465,
  source: 'district_gazetteer',
};

export function NearestAgencyFinder({
  selectedAgencyId,
  onSelectAgency,
  title = '우리 집에서 가장 가까운 노인일자리 기관 찾기',
  subtitle = '거주하시는 동·읍·면 또는 도로명 주소를 입력하시면 가장 가까운 시니어클럽과 복지관을 거리순으로 안내해 드립니다.',
}: NearestAgencyFinderProps) {
  const [addressInput, setAddressInput] = useState('');
  const [activeLocation, setActiveLocation] = useState<GeocodedLocation>(DEFAULT_LOCATION);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const nearestList: AgencyDistanceResult[] = useMemo(
    () => findNearestAgencies(activeLocation.lat, activeLocation.lng, 4),
    [activeLocation]
  );

  const focusedItem = nearestList[focusedIndex] ?? nearestList[0];

  const runSearch = async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) {
      setErrorMessage('거주하시는 시·군·구 또는 동 이름을 입력해 주세요.');
      return;
    }
    setIsSearching(true);
    setErrorMessage(null);
    const resolved = await geocodeKoreanAddress(trimmed);
    setIsSearching(false);

    if (!resolved) {
      setErrorMessage(
        '입력하신 주소를 정확히 찾지 못했습니다. 시·군·구와 동/읍/면 이름을 함께 적어주세요. (예: 천안시 서북구 쌍용동)'
      );
      return;
    }

    setActiveLocation(resolved);
    setHasSearched(true);
    setFocusedIndex(0);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runSearch(addressInput);
  };

  const handlePresetClick = (preset: string) => {
    setAddressInput(preset);
    void runSearch(preset);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setErrorMessage('이 브라우저에서는 위치 확인 기능을 지원하지 않습니다. 주소를 직접 입력해 주세요.');
      return;
    }
    setIsSearching(true);
    setErrorMessage(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsSearching(false);
        setActiveLocation({
          label: '현재 내 위치 (GPS 측정)',
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          source: 'gps',
        });
        setHasSearched(true);
        setFocusedIndex(0);
      },
      () => {
        setIsSearching(false);
        setErrorMessage(
          '위치 접근 권한이 허용되지 않아 현재 위치를 가져올 수 없습니다. 아래 입력창에 동네 주소를 입력해 주세요.'
        );
      },
      { enableHighAccuracy: false, timeout: 6000 }
    );
  };

  // Compute radar plot positions for top 4 agencies around center (160, 140)
  const maxDist = Math.max(nearestList[nearestList.length - 1]?.distanceKm ?? 10, 1.5);
  const plottedNodes = nearestList.map((item, idx) => {
    const minRadius = 38;
    const maxRadius = 110;
    const ratio = Math.min(1, Math.sqrt(item.distanceKm / maxDist));
    const r = minRadius + ratio * (maxRadius - minRadius);
    const rad = ((item.bearingDeg - 90) * Math.PI) / 180;
    return {
      idx,
      item,
      x: 160 + r * Math.cos(rad),
      y: 140 + r * Math.sin(rad),
    };
  });

  return (
    <section
      id="nearest-agency"
      className="bg-white border border-[#E5E0D8] rounded-[2px] p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#E5E0D8]">
        <div>
          <p className="text-sm font-semibold text-[#9B111E] mb-1.5 flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            <span>주소 기반 맞춤 기관 매칭</span>
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#181615]">
            {title}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#5C5650] max-w-2xl">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={isSearching}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#181615] bg-[#FAF8F5] border border-[#DCD6CC] hover:border-[#181615] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] disabled:opacity-60"
        >
          <LocateFixed className="w-4 h-4 text-[#9B111E]" />
          <span>내 현재 위치로 찾기</span>
        </button>
      </div>

      {/* Address Input Form & Quick Presets */}
      <div className="space-y-3">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#76706A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              placeholder="주소를 입력하세요 (예: 천안시 서북구 불당동, 동남구 병천면, 서울 마포구)"
              aria-label="거주지 주소 입력"
              className="w-full pl-10 pr-4 py-3 text-base bg-[#FAF8F5] border border-[#DCD6CC] rounded-[2px] text-[#181615] placeholder:text-[#8A837C] focus:outline-none focus:border-[#9B111E] focus:bg-white min-h-[48px]"
            />
          </div>

          <button
            type="submit"
            disabled={isSearching}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-[#9B111E] hover:bg-[#7C0D18] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[48px] disabled:opacity-60"
          >
            <MapPin className="w-4 h-4" />
            <span>{isSearching ? '기관 찾는 중...' : '가까운 기관 찾기'}</span>
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
          <span className="text-[#76706A] mr-1">빠른 지역 선택:</span>
          {PRESET_ADDRESSES.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handlePresetClick(preset)}
              className="px-3 py-1.5 text-xs sm:text-sm font-medium text-[#4D4844] bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#9B111E] hover:text-[#9B111E] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              {preset}
            </button>
          ))}
        </div>

        {errorMessage && (
          <p className="text-sm font-medium text-[#9B111E]" role="alert">
            {errorMessage}
          </p>
        )}
      </div>

      {/* Interactive Compass Map + Ranked Agency Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">
        {/* Left: Interactive Proximity Compass Plot */}
        <div className="lg:col-span-5 bg-[#FAF8F5] border border-[#E5E0D8] rounded-[2px] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#76706A] pb-3 border-b border-[#E5E0D8]">
              <span className="font-semibold text-[#181615]">
                {hasSearched ? '검색 기준 위치' : '기본 기준 위치'}
              </span>
              <span className="truncate max-w-[200px]" title={activeLocation.label}>
                {activeLocation.label}
              </span>
            </div>

            <div className="my-4 flex items-center justify-center">
              <svg
                viewBox="0 0 320 280"
                className="w-full max-w-[320px] h-auto select-none"
                role="img"
                aria-label="입력한 주소 기준 가까운 노인일자리 기관 방향과 거리 분포도"
              >
                {/* Cardinal Axes */}
                <line x1="160" y1="16" x2="160" y2="264" stroke="#E5E0D8" strokeDasharray="3 3" />
                <line x1="28" y1="140" x2="292" y2="140" stroke="#E5E0D8" strokeDasharray="3 3" />

                {/* Concentric Distance Rings */}
                <circle cx="160" cy="140" r="42" fill="none" stroke="#E5E0D8" strokeWidth="1" />
                <circle cx="160" cy="140" r="78" fill="none" stroke="#E5E0D8" strokeWidth="1" />
                <circle cx="160" cy="140" r="114" fill="none" stroke="#E5E0D8" strokeWidth="1" />

                {/* Cardinal Labels */}
                <text x="160" y="14" textAnchor="middle" fontSize="10" fill="#76706A">
                  북
                </text>
                <text x="160" y="276" textAnchor="middle" fontSize="10" fill="#76706A">
                  남
                </text>
                <text x="20" y="143" textAnchor="middle" fontSize="10" fill="#76706A">
                  서
                </text>
                <text x="300" y="143" textAnchor="middle" fontSize="10" fill="#76706A">
                  동
                </text>

                {/* Connecting Lines from User Location to Agencies */}
                {plottedNodes.map(({ idx, x, y }) => {
                  const isFocused = focusedIndex === idx;
                  return (
                    <line
                      key={`line-${idx}`}
                      x1="160"
                      y1="140"
                      x2={x}
                      y2={y}
                      stroke={isFocused ? '#9B111E' : '#D6D0C6'}
                      strokeWidth={isFocused ? 2 : 1}
                      strokeDasharray={isFocused ? undefined : '2 2'}
                    />
                  );
                })}

                {/* User Anchor Pin at Center */}
                <circle cx="160" cy="140" r="9" fill="#181615" />
                <circle cx="160" cy="140" r="3.5" fill="#FFFFFF" />
                <text
                  x="160"
                  y="162"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#181615"
                >
                  내 주소
                </text>

                {/* Interactive Clickable Agency Nodes */}
                {plottedNodes.map(({ idx, item, x, y }) => {
                  const isFocused = focusedIndex === idx;
                  return (
                    <g
                      key={item.agency.id}
                      onClick={() => setFocusedIndex(idx)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isFocused ? 15 : 12}
                        fill={isFocused ? '#9B111E' : '#FFFFFF'}
                        stroke={isFocused ? '#9B111E' : '#7D5E32'}
                        strokeWidth="2"
                      />
                      <text
                        x={x}
                        y={y + 4}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill={isFocused ? '#FFFFFF' : '#181615'}
                      >
                        {idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Focused Node Preview Strip */}
          {focusedItem && (
            <div className="bg-white border border-[#E5E0D8] rounded-[2px] p-4 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#9B111E]">
                  선택된 기관 · {focusedIndex + 1}순위
                </span>
                <span className="font-code-mono font-semibold text-[#181615]">
                  직선 {focusedItem.distanceKm} km · 약 {focusedItem.estimatedTransitMinutes}분
                </span>
              </div>
              <div className="font-editorial text-base font-bold text-[#181615]">
                {focusedItem.agency.name}
              </div>
              <p className="text-xs text-[#5C5650] leading-relaxed">
                {focusedItem.agency.address}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3 text-xs font-semibold">
                <a
                  href={`https://map.kakao.com/link/search/${encodeURIComponent(
                    focusedItem.agency.name
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#9B111E] hover:underline underline-offset-4"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>카카오맵 길찾기</span>
                </a>
                <a
                  href={`https://map.naver.com/p/search/${encodeURIComponent(
                    focusedItem.agency.name
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#181615] hover:underline underline-offset-4"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>네이버 지도 보기</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Right: Top 4 Ranked Agencies List */}
        <div className="lg:col-span-7 space-y-3">
          {nearestList.map((entry, idx) => {
            const { agency, distanceKm, estimatedTransitMinutes } = entry;
            const isFocused = focusedIndex === idx;
            const isSaved = selectedAgencyId === agency.id;

            return (
              <article
                key={agency.id}
                onClick={() => setFocusedIndex(idx)}
                className={`border rounded-[2px] p-5 transition-colors cursor-pointer ${
                  isFocused
                    ? 'bg-[#FAF8F5] border-[#9B111E]'
                    : 'bg-white border-[#E5E0D8] hover:border-[#B8B0A4]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-code-mono font-semibold text-[#9B111E]">
                        {String(idx + 1).padStart(2, '0')}순위
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#76706A]">{agency.category}</span>
                      {idx === 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#7D5E32]">가장 가까운 기관</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#181615]">
                      {agency.name}
                    </h3>
                    <p className="text-sm text-[#4D4844]">{agency.address}</p>
                    <p className="text-xs text-[#76706A]">{agency.note}</p>
                  </div>

                  <div className="shrink-0 flex sm:flex-col items-baseline sm:items-end justify-between gap-1 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#EFEBE4]">
                    <span className="font-code-mono text-xl font-semibold text-[#9B111E]">
                      {distanceKm} km
                    </span>
                    <span className="text-xs text-[#76706A]">
                      이동 약 {estimatedTransitMinutes}분
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EFEBE4] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                    <a
                      href={`tel:${agency.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#181615] hover:text-[#9B111E]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#9B111E]" />
                      <span className="font-code-mono">{agency.phone}</span>
                    </a>
                    {agency.websiteUrl && (
                      <a
                        href={agency.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-medium text-[#5C5650] hover:text-[#181615] underline underline-offset-4"
                      >
                        <span>홈페이지</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  {onSelectAgency && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectAgency(agency, distanceKm);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-[2px] border transition-colors cursor-pointer min-h-[36px] ${
                        isSaved
                          ? 'bg-[#7D5E32] text-white border-[#7D5E32]'
                          : 'bg-white text-[#181615] border-[#DCD6CC] hover:border-[#9B111E]'
                      }`}
                    >
                      {isSaved && <Check className="w-3.5 h-3.5" />}
                      <span>{isSaved ? '상담 기관으로 선택됨' : '내 상담 기관으로 담기'}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
