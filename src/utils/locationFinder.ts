import { SENIOR_JOB_AGENCIES, SeniorJobAgency } from '../data/seniorAgencies';

export interface GeocodedLocation {
  label: string;
  lat: number;
  lng: number;
  source: 'nominatim' | 'district_gazetteer' | 'gps';
}

export interface AgencyDistanceResult {
  agency: SeniorJobAgency;
  distanceKm: number;
  estimatedTransitMinutes: number;
  bearingDeg: number;
}

interface GazetteerEntry {
  keywords: string[];
  label: string;
  lat: number;
  lng: number;
}

const KOREA_GAZETTEER: GazetteerEntry[] = [
  // 천안시 동남구 / 서북구 세부 생활권
  { keywords: ['불당동', '불당', '천안시청'], label: '충청남도 천안시 서북구 불당동', lat: 36.8147, lng: 127.1086 },
  { keywords: ['쌍용동', '쌍용', '미라'], label: '충청남도 천안시 서북구 쌍용동', lat: 36.8016, lng: 127.1258 },
  { keywords: ['성정동', '성정'], label: '충청남도 천안시 서북구 성정동', lat: 36.8206, lng: 127.1369 },
  { keywords: ['두정동', '두정', '두정역'], label: '충청남도 천안시 서북구 두정동', lat: 36.8336, lng: 127.1456 },
  { keywords: ['백석동', '백석'], label: '충청남도 천안시 서북구 백석동', lat: 36.8235, lng: 127.1211 },
  { keywords: ['성환읍', '성환'], label: '충청남도 천안시 서북구 성환읍', lat: 36.9154, lng: 127.1312 },
  { keywords: ['직산읍', '직산'], label: '충청남도 천안시 서북구 직산읍', lat: 36.8806, lng: 127.1449 },
  { keywords: ['성거읍', '성거'], label: '충청남도 천안시 서북구 성거읍', lat: 36.8768, lng: 127.2022 },
  { keywords: ['입장면', '입장'], label: '충청남도 천안시 서북구 입장면', lat: 36.9112, lng: 127.2189 },
  { keywords: ['신부동', '신부', '천안터미널'], label: '충청남도 천안시 동남구 신부동', lat: 36.8192, lng: 127.1586 },
  { keywords: ['사직동', '사직', '중앙동', '천안천'], label: '충청남도 천안시 동남구 사직동', lat: 36.8018, lng: 127.1528 },
  { keywords: ['대흥동', '대흥', '천안역'], label: '충청남도 천안시 동남구 대흥동', lat: 36.8098, lng: 127.1465 },
  { keywords: ['신방동', '신방', '통정지구'], label: '충청남도 천안시 동남구 신방동', lat: 36.7834, lng: 127.1318 },
  { keywords: ['청수동', '청당동', '청수', '청당'], label: '충청남도 천안시 동남구 청당동', lat: 36.7836, lng: 127.1566 },
  { keywords: ['원성동', '원성', '유량동', '안서동'], label: '충청남도 천안시 동남구 원성동', lat: 36.8124, lng: 127.1675 },
  { keywords: ['병천면', '병천', '아우내'], label: '충청남도 천안시 동남구 병천면', lat: 36.7598, lng: 127.2981 },
  { keywords: ['목천읍', '목천', '독립기념관'], label: '충청남도 천안시 동남구 목천읍', lat: 36.7864, lng: 127.2248 },
  { keywords: ['풍세면', '풍세', '광덕면', '광덕'], label: '충청남도 천안시 동남구 풍세면', lat: 36.7276, lng: 127.1144 },
  { keywords: ['천안시', '천안'], label: '충청남도 천안시 중심', lat: 36.8151, lng: 127.1139 },
  // 아산 및 충청권
  { keywords: ['배방읍', '배방', '천안아산역'], label: '충청남도 아산시 배방읍', lat: 36.7746, lng: 127.0582 },
  { keywords: ['온양', '용화동', '아산시', '아산'], label: '충청남도 아산시', lat: 36.7898, lng: 127.0018 },
  { keywords: ['세종', '조치원', '보람동'], label: '세종특별자치시', lat: 36.4801, lng: 127.2890 },
  { keywords: ['오창', '오창읍'], label: '충청북도 청주시 청원구 오창읍', lat: 36.7124, lng: 127.4348 },
  { keywords: ['흥덕', '복대동', '오송'], label: '충청북도 청주시 흥덕구', lat: 36.6395, lng: 127.4342 },
  { keywords: ['청주시', '청주', '상당', '서원'], label: '충청북도 청주시', lat: 36.6424, lng: 127.4890 },
  { keywords: ['유성구', '유성', '노은'], label: '대전광역시 유성구', lat: 36.3622, lng: 127.3563 },
  { keywords: ['대전', '둔산', '서구 문정'], label: '대전광역시', lat: 36.3504, lng: 127.3845 },
  // 수도권 및 주요 광역시
  { keywords: ['마포', '홍대', '합정', '서교'], label: '서울특별시 마포구', lat: 37.5663, lng: 126.9014 },
  { keywords: ['강남', '역삼', '논현', '삼성동'], label: '서울특별시 강남구', lat: 37.5172, lng: 127.0473 },
  { keywords: ['송파', '잠실', '가락'], label: '서울특별시 송파구', lat: 37.5145, lng: 127.1059 },
  { keywords: ['관악', '신림', '봉천'], label: '서울특별시 관악구', lat: 37.4784, lng: 126.9516 },
  { keywords: ['종로', '광화문', '혜화', '서울'], label: '서울특별시 종로구', lat: 37.5730, lng: 126.9794 },
  { keywords: ['수원', '팔달', '영통', '권선'], label: '경기도 수원시', lat: 37.2636, lng: 127.0286 },
  { keywords: ['용인', '수지', '기흥', '처인'], label: '경기도 용인시', lat: 37.2411, lng: 127.1776 },
  { keywords: ['성남', '분당', '판교'], label: '경기도 성남시', lat: 37.4200, lng: 127.1267 },
  { keywords: ['고양', '일산'], label: '경기도 고양시', lat: 37.6584, lng: 126.8320 },
  { keywords: ['부천', '소사', '중동'], label: '경기도 부천시', lat: 37.5034, lng: 126.7660 },
  { keywords: ['인천', '계양', '부평', '송도'], label: '인천광역시', lat: 37.4563, lng: 126.7052 },
  { keywords: ['원주'], label: '강원특별자치도 원주시', lat: 37.3422, lng: 127.9202 },
  { keywords: ['춘천'], label: '강원특별자치도 춘천시', lat: 37.8813, lng: 127.7298 },
  { keywords: ['전주'], label: '전북특별자치도 전주시', lat: 35.8242, lng: 127.1480 },
  { keywords: ['대구', '달서'], label: '대구광역시', lat: 35.8714, lng: 128.6014 },
  { keywords: ['부산', '해운대', '서면', '남포'], label: '부산광역시', lat: 35.1796, lng: 129.0756 },
  { keywords: ['창원', '마산', '진해'], label: '경상남도 창원시', lat: 35.2279, lng: 128.6811 },
  { keywords: ['제주', '서귀포'], label: '제주특별자치도 제주시', lat: 33.4996, lng: 126.5312 },
];

export function haversineDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function calculateBearingDeg(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const toDeg = (rad: number) => (rad * 180) / Math.PI;
  const dLng = toRad(lng2 - lng1);
  const y = Math.sin(dLng) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLng);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function estimateTransitMinutes(distanceKm: number): number {
  if (distanceKm < 1.2) {
    return Math.max(4, Math.round(distanceKm * 12)); // 도보/가까운 버스
  }
  if (distanceKm < 15) {
    return Math.max(8, Math.round(distanceKm * 2.8 + 4)); // 시내버스·차량
  }
  return Math.max(20, Math.round(distanceKm * 1.4 + 10)); // 광역 이동
}

export function findNearestAgencies(
  lat: number,
  lng: number,
  limit = 4
): AgencyDistanceResult[] {
  return SENIOR_JOB_AGENCIES.map((agency) => {
    const rawDist = haversineDistanceKm(lat, lng, agency.lat, agency.lng);
    const distanceKm = Math.round(rawDist * 10) / 10;
    return {
      agency,
      distanceKm,
      estimatedTransitMinutes: estimateTransitMinutes(distanceKm),
      bearingDeg: calculateBearingDeg(lat, lng, agency.lat, agency.lng),
    };
  })
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}

function matchGazetteer(address: string): GeocodedLocation | null {
  const normalized = address.trim().replace(/\s+/g, '');
  if (!normalized) return null;

  for (const entry of KOREA_GAZETTEER) {
    if (entry.keywords.some((kw) => normalized.includes(kw.replace(/\s+/g, '')))) {
      return {
        label: address.trim(),
        lat: entry.lat,
        lng: entry.lng,
        source: 'district_gazetteer',
      };
    }
  }
  return null;
}

export async function geocodeKoreanAddress(
  rawAddress: string
): Promise<GeocodedLocation | null> {
  const query = rawAddress.trim();
  if (!query) return null;

  // 1. Live OpenStreetMap Nominatim lookup for exact Korean street/dong addresses
  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 3200);
    const url = `https://nominatim.openstreetmap.org/search?format=json&countrycodes=kr&limit=1&accept-language=ko&q=${encodeURIComponent(
      query
    )}`;
    const res = await fetch(url, { signal: controller.signal });
    window.clearTimeout(timeoutId);

    if (res.ok) {
      const data = (await res.json()) as Array<{
        lat?: string;
        lon?: string;
        display_name?: string;
      }>;
      if (Array.isArray(data) && data.length > 0 && data[0].lat && data[0].lon) {
        const lat = Number.parseFloat(data[0].lat);
        const lng = Number.parseFloat(data[0].lon);
        if (Number.isFinite(lat) && Number.isFinite(lng)) {
          return {
            label: query,
            lat,
            lng,
            source: 'nominatim',
          };
        }
      }
    }
  } catch {
    // Fall back silently to Korean administrative district gazetteer
  }

  // 2. Fallback to built-in Korean district & neighborhood gazetteer
  return matchGazetteer(query);
}
