import { JobProgramCategory } from '../types/careerTest';

export interface SeniorBusinessUnit {
  id: string;
  name: string;
  programType: JobProgramCategory;
  operatingAgency: string;
  recruitTiming: string;
  targetCondition: string;
  compensationHint: string;
  summary: string;
  activities: string[];
  recommendedTypes: string[];
}

export const SENIOR_BUSINESS_UNITS: SeniorBusinessUnit[] = [
  // 1. 공익활동형 (7개)
  {
    id: 'unit-school-safety',
    name: '아동안전지킴이 · 스쿨존 교통지원 사업단',
    programType: '공익활동형',
    operatingAgency: '대한노인회 지회 · 시니어클럽 · 노인복지관',
    recruitTiming: '매년 11~12월 정기 모집 (결원 시 수시)',
    targetCondition: '만 65세 이상 기초연금 수급자',
    compensationHint: '월 30시간 기준 활동비 약 29만 원 내외',
    summary:
      '초등학교 통학로와 횡단보도에서 아이들의 등하교 안전을 살피고, 차량 서행 유도와 따뜻한 아침 인사를 전하는 대표적인 지역 공익 사업단입니다.',
    activities: [
      '학교 앞 횡단보도 보행 안전 지도',
      '등하교 시간대 위험 요소 관찰 및 안내',
      '아동 보호 캠페인 참여',
    ],
    recommendedTypes: ['ESFJ', 'ESTJ', 'ISFJ'],
  },
  {
    id: 'unit-nono-care',
    name: '노노케어(취약어르신 돌봄) 사업단',
    programType: '공익활동형',
    operatingAgency: '노인복지관 · 시니어클럽 · 종합사회복지관',
    recruitTiming: '매년 11~12월 정기 모집',
    targetCondition: '만 65세 이상 기초연금 수급자 (2인 1조 활동 다수)',
    compensationHint: '월 30시간 기준 활동비 약 29만 원 내외',
    summary:
      '건강한 시니어가 거동이 불편하거나 홀로 지내시는 선배 어르신 댁을 찾아 말벗이 되어드리고, 식사·복약·생활 안전을 함께 확인하는 따뜻한 돌봄 사업단입니다.',
    activities: [
      '주 2~3회 가정 방문 및 안부 전화 확인',
      '정서적 말벗 및 가벼운 산책 동행',
      '응급 상황·생활 불편 발생 시 복지관 연계',
    ],
    recommendedTypes: ['ISFJ', 'ESFJ', 'INFJ', 'ENFJ'],
  },
  {
    id: 'unit-eco-park',
    name: '우리동네 환경·도시공원 가꾸기 사업단',
    programType: '공익활동형',
    operatingAgency: '읍·면·동 주민센터 · 시니어클럽',
    recruitTiming: '매년 11~12월 및 상반기 수시 모집',
    targetCondition: '만 65세 이상 기초연금 수급자',
    compensationHint: '월 30시간 기준 활동비 약 29만 원 내외',
    summary:
      '동네 공원, 화단, 하천 산책로, 경로당 주변을 쾌적하게 가꾸고 분리수거 및 환경 캠페인을 진행해 살기 좋은 마을을 만드는 야외 중심 사업단입니다.',
    activities: [
      '동네 공원·산책로 환경 정화 및 꽃밭 관리',
      '공공시설 주변 안전·청결 상태 순찰',
      '재활용 분리배출 안내 활동',
    ],
    recommendedTypes: ['ISFP', 'ISTP', 'ISFJ', 'INFP'],
  },
  {
    id: 'unit-senior-hall-meal',
    name: '경로당 급식 · 행복도우미 지원 사업단',
    programType: '공익활동형',
    operatingAgency: '대한노인회 지회 · 읍·면·동 노인복지관',
    recruitTiming: '매년 11~12월 정기 모집',
    targetCondition: '만 65세 이상 기초연금 수급자',
    compensationHint: '월 30시간 기준 활동비 약 29만 원 내외',
    summary:
      '마을 경로당을 이용하는 어르신들의 점심 식사 준비와 배식을 돕고, 회계·청결·프로그램 운영을 살뜰하게 보조하는 생활 밀착형 사업단입니다.',
    activities: [
      '경로당 중식 식재료 손질 및 배식 보조',
      '식당·휴게실 위생 정리 및 환기 관리',
      '어르신 여가 프로그램 출석·안내 지원',
    ],
    recommendedTypes: ['ESFJ', 'ISFJ', 'ESFP'],
  },
  {
    id: 'unit-story-sharing',
    name: '1·3세대 동화구연 · 전통놀이 나눔 사업단',
    programType: '공익활동형',
    operatingAgency: '노인복지관 · 지역문화원 · 한국국학진흥원 연계',
    recruitTiming: '연초(1~2월) 및 정기 모집',
    targetCondition: '만 65세 이상 (일부 사업 만 56세 이상 여성 등 별도 기준)',
    compensationHint: '월 30시간 기준 활동비 약 29만 원 내외 (파견 수당 별도 유형 있음)',
    summary:
      '유치원·어린이집·지역아동센터를 찾아 옛이야기와 전래놀이를 들려주며 조손 세대 간의 따뜻한 정을 잇는 문화 봉사형 사업단입니다.',
    activities: [
      '전래동화·그림책 구연 및 인형극 보조',
      '투호·제기차기·고누 등 전통놀이 체험 지도',
      '예절 교육 및 세대 공감 대화 나누기',
    ],
    recommendedTypes: ['ENFP', 'ENFJ', 'INFP', 'ESFJ'],
  },
  {
    id: 'unit-community-watch',
    name: '불법촬영 예방 · 지역안전 파수꾼 사업단',
    programType: '공익활동형',
    operatingAgency: '시니어클럽 · 지자체 안전총괄과 협업',
    recruitTiming: '매년 11~12월 및 상반기 수시 모집',
    targetCondition: '만 65세 이상 기초연금 수급자',
    compensationHint: '월 30시간 기준 활동비 약 29만 원 내외',
    summary:
      '공공화장실, 지하철역, 전통시장 등 다중이용시설의 안전 장비 점검과 보이스피싱·범죄 예방 캠페인을 수행해 안전한 지역 환경을 지킵니다.',
    activities: [
      '다중이용시설 안심비상벨·몰래카메라 탐지 점검',
      '전통시장·은행 주변 보이스피싱 예방 안내',
      '야간 취약지 가로등·보안등 작동 여부 확인',
    ],
    recommendedTypes: ['ESTJ', 'ISTJ', 'ESTP'],
  },
  {
    id: 'unit-station-guide',
    name: '지하철 · 공공청사 질서계도 및 안내 사업단',
    programType: '공익활동형',
    operatingAgency: '시니어클럽 · 도시철도공사 · 구청 협업',
    recruitTiming: '매년 11~12월 정기 모집',
    targetCondition: '만 65세 이상 기초연금 수급자',
    compensationHint: '월 30시간 기준 활동비 약 29만 원 내외',
    summary:
      '역사 내 에스컬레이터 안전 이용 안내, 민원실 무인발급기 위치 안내, 환승 동선 길잡이 등 시민의 안전한 이동을 돕는 사업단입니다.',
    activities: [
      '지하철 승강장·에스컬레이터 안전 계도',
      '공공청사 방문객 창구 안내 및 번호표 발급 보조',
      '노약자·장애인 이동 동선 친절 안내',
    ],
    recommendedTypes: ['ESFJ', 'ISFJ', 'ISTJ'],
  },

  // 2. 역량활용형 (8개)
  {
    id: 'unit-childcare-support',
    name: '보육·초등돌봄시설 지원 사업단',
    programType: '역량활용형',
    operatingAgency: '시니어클럽 · 노인복지관 (사회서비스형 수행기관)',
    recruitTiming: '매년 12월~1월 모집 및 학기 중 추가 모집',
    targetCondition: '만 65세 이상 (보건증 발급 가능자)',
    compensationHint: '월 60시간 기준 약 63만~76만 원 수준 (주휴·연차 포함 시 변동)',
    summary:
      '어린이집, 유치원, 초등돌봄교실, 지역아동센터에 배치되어 보육교사의 손이 닿기 어려운 배식, 환경 위생, 등하원 인솔을 든든히 뒷받침합니다.',
    activities: [
      '영유아·초등학생 급식 배식 및 식사 예절 지도',
      '교구·장난감 소독 및 교실 정리 정돈',
      '등원 맞이 및 안전한 하원 동행 보조',
    ],
    recommendedTypes: ['ESFJ', 'ISFJ', 'ESFP', 'ENFJ'],
  },
  {
    id: 'unit-digital-supporters',
    name: '시니어 디지털 · 금융 서포터즈 사업단',
    programType: '역량활용형',
    operatingAgency: '시니어클럽 · 노인인력개발원 연계 기관',
    recruitTiming: '상반기(1~2월) 및 하반기 수시 모집',
    targetCondition: '만 60세 이상 스마트폰·PC 기초 활용 가능자',
    compensationHint: '월 60시간 기준 약 70만 원 내외',
    summary:
      '경로당, 복지관, 공공기관 무인민원발급기·키오스크 앞에서 디지털 기기 사용이 낯선 또래 어르신들을 눈높이에 맞춰 친절히 돕는 역량활용 사업단입니다.',
    activities: [
      '스마트폰 길찾기·병원 예약·메신저 1:1 안내',
      '음식점·카페·관공서 키오스크 주문 실습 지원',
      '보이스피싱 예방 및 디지털 금융 안전 홍보',
    ],
    recommendedTypes: ['ENFJ', 'ENFP', 'ENTJ', 'ENTP'],
  },
  {
    id: 'unit-safety-facility',
    name: '공공시설 · 승강기 · 놀이터 안전점검 사업단',
    programType: '역량활용형',
    operatingAgency: '시니어클럽 · 지자체 시설관리공단 협업',
    recruitTiming: '매년 12월~2월 집중 모집',
    targetCondition: '만 60~65세 이상 (시설·안전 분야 유경험자 우대)',
    compensationHint: '월 60시간 기준 약 70만 원 내외',
    summary:
      '어린이 놀이터, 경로당, 지하철·공공청사 시설물 등을 정해진 점검표에 따라 순회 점검하고 사진·체크리스트로 보고해 사고를 예방합니다.',
    activities: [
      '공원 놀이기구 및 운동기구 파손·볼트 풀림 점검',
      '경로당 소방·전기·가스 안전 체크리스트 작성',
      '보수 필요 시설물 관할 기관 즉시 보고',
    ],
    recommendedTypes: ['ISTJ', 'ESTJ', 'ISTP'],
  },
  {
    id: 'unit-culture-docent',
    name: '박물관 · 도서관 · 숲해설 문화나눔 사업단',
    programType: '역량활용형',
    operatingAgency: '시니어클럽 · 문화원 · 공립박물관 연계 기관',
    recruitTiming: '연초(1~3월) 양성 교육 연계 모집',
    targetCondition: '만 60~65세 이상 (관련 교육 수료자 또는 관심자)',
    compensationHint: '월 60시간 기준 약 65만~75만 원 내외',
    summary:
      '지역 박물관·전시관·생태공원·도서관에서 관람객에게 전시와 자연 이야기를 들려주거나 서가·아카이브 관리를 맡는 품격 있는 지식 나눔 사업단입니다.',
    activities: [
      '전시물·지역 문화유산·생태 숲 해설 진행',
      '어린이·가족 대상 동화 구연 및 체험 안내',
      '공공도서관 도서 분류·배가 및 열람 안내',
    ],
    recommendedTypes: ['ENFP', 'INFJ', 'INFP', 'INTP', 'INTJ'],
  },
  {
    id: 'unit-care-hospital-escort',
    name: '어르신 병원동행 · 통합돌봄 서포터즈 사업단',
    programType: '역량활용형',
    operatingAgency: '시니어클럽 · 지자체 돌봄센터 · 지역보건소',
    recruitTiming: '매년 12월~2월 및 분기별 추가 모집',
    targetCondition: '만 60~65세 이상 (간단한 스마트폰 앱 기록 가능자)',
    compensationHint: '월 60시간 기준 약 70만 원 내외',
    summary:
      '혼자 병원에 가기 힘든 거동 불편 어르신의 접수·수납·약국 수령을 함께 동행하고, 지역 통합돌봄 대상자의 안부를 꼼꼼히 연결합니다.',
    activities: [
      '병원 외래 진료 접수·진료실 동행 및 수납 지원',
      '처방전 약국 수령 및 복약 안내 메모 전달',
      '귀가 안전 확인 및 보호자·센터 결과 보고',
    ],
    recommendedTypes: ['ESFJ', 'ISFJ', 'ESTJ', 'ENFJ'],
  },
  {
    id: 'unit-nursing-home-cognitive',
    name: '요양기관 · 주간보호센터 인지활동 지원 사업단',
    programType: '역량활용형',
    operatingAgency: '노인복지관 · 시니어클럽 · 장기요양기관 협업',
    recruitTiming: '매년 12월~1월 정기 모집',
    targetCondition: '만 65세 이상 (요양보호사·사회복지사·간호조무사 우대)',
    compensationHint: '월 60시간 기준 약 68만~75만 원 내외',
    summary:
      '주간보호센터와 요양원에서 어르신들의 색칠하기·체조·회상 놀이 등 치매 예방 인지 프로그램을 돕고 정서적 말벗이 됩니다.',
    activities: [
      '치매 예방 보드게임·미술·손체조 프로그램 보조',
      '기관 내 어르신 산책 및 식사 말벗 지원',
      '프로그램 교구 준비 및 활동 기록 작성',
    ],
    recommendedTypes: ['ISFJ', 'INFJ', 'ESFJ', 'INFP'],
  },
  {
    id: 'unit-afterschool-learning',
    name: '초등 늘봄교실 · 지역아동센터 학습지도 사업단',
    programType: '역량활용형',
    operatingAgency: '시니어클럽 · 교육청 연계 수행기관',
    recruitTiming: '신학기(1~2월, 8월) 중심 모집',
    targetCondition: '만 60~65세 이상 (전직 교원·교육·독서지도 경력자 우대)',
    compensationHint: '월 60시간 기준 약 70만~76만 원 내외',
    summary:
      '방과 후 돌봄교실과 지역아동센터에서 아이들의 기초 한글·연산·독서 습관을 다정하게 봐주고 숙제와 독후 활동을 함께합니다.',
    activities: [
      '초등 저학년 기초 읽기·쓰기·독서 지도',
      '방과 후 숙제 확인 및 1:1 학습 격려',
      '독서 감상문·한자·서예 등 특기 지도',
    ],
    recommendedTypes: ['ENFJ', 'INFJ', 'INTP', 'ENFP'],
  },
  {
    id: 'unit-library-archive',
    name: '공공 · 작은도서관 장서관리 및 북큐레이션 사업단',
    programType: '역량활용형',
    operatingAgency: '시니어클럽 · 구립·시립 도서관',
    recruitTiming: '매년 12월~2월 정기 모집',
    targetCondition: '만 65세 이상 (도서 정리·분류 관심자)',
    compensationHint: '월 60시간 기준 약 65만~72만 원 내외',
    summary:
      '공공도서관과 동네 작은도서관에서 반납 도서 배가, 파손 도서 보수, 시니어 맞춤 추천 도서 코너 구성을 맡는 조용하고 품격 있는 사업단입니다.',
    activities: [
      '십진분류 기준 서가 정리 및 오배가 도서 점검',
      '훼손 도서 테이핑·바코드 정비',
      '어린이·어르신 이용객 도서 검색 및 대출 안내',
    ],
    recommendedTypes: ['ISTJ', 'INTP', 'INTJ', 'ISFJ'],
  },

  // 3. 공동체사업단 (7개)
  {
    id: 'unit-silver-cafe',
    name: '실버카페 · 시니어 베이커리 공동체사업단 (예: 남산의봄·버들의봄·카페 별무리)',
    programType: '공동체사업단',
    operatingAgency: '천안시시니어클럽 등 지역 시니어클럽 · 복지관 시장형 사업단',
    recruitTiming: '연중 수시 모집 (바리스타 기초 교육 연계)',
    targetCondition: '만 60세 이상 매장 교대 근무 가능자',
    compensationHint: '시급·매출 수익 배분형 (주 15~25시간 기준 월 60만~110만 원대)',
    summary:
      '천안시시니어클럽의 ‘남산의봄’, ‘버들의봄’, ‘카페 별무리’처럼 지역 거점 카페를 시니어 바리스타가 직접 운영하며 품질 좋은 커피와 디저트를 제공하는 활기찬 매장형 사업단입니다.',
    activities: [
      '에스프레소·핸드드립 음료 제조 및 디저트 플레이팅',
      '포스기 주문 접수 및 밝은 손님 응대',
      '원두·우유 재고 관리 및 매장 위생 정돈',
    ],
    recommendedTypes: ['ESFP', 'ESFJ', 'ISFP', 'ESTP'],
  },
  {
    id: 'unit-craft-workshop',
    name: '공동작업장 · 수공예 · 특산품 제작 사업단 (예: 별꽃공작소·너두나두 호두과자)',
    programType: '공동체사업단',
    operatingAgency: '천안시시니어클럽 등 지역 시니어클럽 · 마을기업 연계 기관',
    recruitTiming: '연중 수시 모집',
    targetCondition: '만 60세 이상 손작업·식품 위생 적격자',
    compensationHint: '작업량 및 판매 수익 배분형 (월 50만~90만 원대)',
    summary:
      '‘별꽃공작소’의 수공예 소품이나 ‘너두나두 호두과자’·참기름·수제청처럼 지역 특산품과 생활소품을 정성껏 제작·포장해 지역 주민과 온라인에 판매하는 사업단입니다.',
    activities: [
      '지역 특산물·간식·반찬·착유 식품 위생 제조 및 포장',
      '바느질·목공·뜨개·친환경 생활소품 제작',
      '지역 장터 및 시니어 스토어 납품 물량 검수',
    ],
    recommendedTypes: ['ISFP', 'ISTP', 'ISFJ', 'INFP'],
  },
  {
    id: 'unit-silver-delivery',
    name: '실버택배 · 우리동네 로컬배송 사업단',
    programType: '공동체사업단',
    operatingAgency: '시니어클럽 · 아파트 입주자대표회의 협업',
    recruitTiming: '연중 수시 모집 (단지 내 거점별 선발)',
    targetCondition: '만 60세 이상 보행 및 카트 운반 가능자',
    compensationHint: '건당 수수료 또는 월 기본급+성과급 형태',
    summary:
      '대단지 아파트 거점 보관소까지 온 택배나 지역 상점 물품을 전동 카트·손수레로 각 세대 문 앞까지 안전하게 배송하는 활동적인 시장형 사업단입니다.',
    activities: [
      '거점 물품 분류 및 동·호수별 배송 경로 정리',
      '전동 카트 활용한 아파트 단지 내 문 앞 배송',
      '세탁물 수거·배달 또는 도시락 안심 배송 연계',
    ],
    recommendedTypes: ['ESTP', 'ISTP', 'ESTJ'],
  },
  {
    id: 'unit-side-dish-kitchen',
    name: '시니어 한식·분식 매장 · 도시락 사업단 (예: 고기밥상·밥상피자)',
    programType: '공동체사업단',
    operatingAgency: '천안시시니어클럽 등 시니어클럽 · 사회적협동조합 공동주방',
    recruitTiming: '연중 수시 모집 (조리·위생 면담 후 배치)',
    targetCondition: '만 60세 이상 (조리기능사·한식 조리 경력 우대)',
    compensationHint: '근무시간·매출 연동 (월 70만~120만 원대)',
    summary:
      '‘고기밥상’, ‘밥상피자’처럼 어르신의 정갈한 손맛으로 든든한 한식·반찬과 외식 메뉴를 직접 조리해 지역 주민과 직장인에게 선보이는 인기 높은 음식 매장 사업단입니다.',
    activities: [
      '제철 식재료 다듬기 및 한식·반찬·매장 메뉴 조리',
      '소분 포장, 유통기한 라벨 부착 및 홀 서빙',
      '정기 구독 도시락 주문 접수 및 포장 관리',
    ],
    recommendedTypes: ['ESFJ', 'ISFJ', 'ISFP', 'ESFP'],
  },
  {
    id: 'unit-car-wash-clean',
    name: '시니어 스팀세차 · 생활방역 케어 사업단 (예: 실버크린)',
    programType: '공동체사업단',
    operatingAgency: '천안시시니어클럽 등 시니어클럽 · 공공청사 주차장·아파트 협약',
    recruitTiming: '연중 수시 모집 (장비 사용 교육 제공)',
    targetCondition: '만 60세 이상 야외·현장 작업 가능자',
    compensationHint: '건당 정산 및 기본수당 (월 70만~110만 원대)',
    summary:
      '‘실버크린’처럼 친환경 스팀·청소 장비를 활용해 차량 세차, 공공·상가 시설 위생 관리 및 방역 케어를 수행하는 전문 기술형 공동체사업단입니다.',
    activities: [
      '친환경 고온 스팀 세차 및 차량 실내 꼼꼼 클리닝',
      '예약 고객 차량 위치 확인 및 완료 안내',
      '공동 시설 소독·방역 및 위생 환경 유지 관리',
    ],
    recommendedTypes: ['ISTP', 'ESTP', 'ESTJ'],
  },
  {
    id: 'unit-alley-tour-cafe',
    name: '골목길 문화투어 · 은빛 북카페 사업단',
    programType: '공동체사업단',
    operatingAgency: '시니어클럽 · 지역 문화재단 · 마을기업',
    recruitTiming: '상·하반기 및 수시 모집',
    targetCondition: '만 60세 이상 지역 스토리텔링·책 공간 관심자',
    compensationHint: '매장·투어 수익 배분형 (월 60만~100만 원대)',
    summary:
      '전통시장과 근대 골목길의 이야기를 엮어 도보 투어 상품을 운영하거나, 동네 작은 북카페에서 차와 책을 추천하며 모임을 여는 문화형 공동체사업단입니다.',
    activities: [
      '로컬 골목 투어 코스 안내 및 맛집·명소 스토리텔링',
      '북카페 음료 서빙 및 주제별 추천 도서 큐레이션',
      '동네 독서 모임·사진 전시 등 소규모 문화 행사 운영',
    ],
    recommendedTypes: ['ENTP', 'ENFP', 'INFP', 'INFJ'],
  },
  {
    id: 'unit-repair-laundry',
    name: '우리동네 의류수선 · 이불빨래 공방 사업단',
    programType: '공동체사업단',
    operatingAgency: '시니어클럽 · 자활·마을공방 연계',
    recruitTiming: '연중 수시 모집',
    targetCondition: '만 60세 이상 재봉·수선·세탁기 다루기 가능자',
    compensationHint: '작업 수익 배분형 (월 65만~100만 원대)',
    summary:
      '바지 단 수선, 지퍼 교체, 옷 리폼과 취약계층·1인가구 대형 이불 빨래 수거·건조 서비스를 함께 운영해 동네 사랑방 역할을 하는 실속형 사업단입니다.',
    activities: [
      '생활 의류 기장 수선·단추 달기·지퍼 수리',
      '이불·커튼 대형 세탁 및 살균 건조 포장',
      '단골 고객 접수 관리 및 수거·인수 안내',
    ],
    recommendedTypes: ['ISFP', 'ISTP', 'ISTJ', 'ISFJ'],
  },

  // 4. 취업알선형 · 시니어인턴십 (6개)
  {
    id: 'unit-senior-internship',
    name: '시니어인턴십 · 민간기업 취업 연계 사업단',
    programType: '취업알선형',
    operatingAgency: '한국노인인력개발원 지정 시니어인턴십 운영기관 · 중장년내일센터',
    recruitTiming: '연중 상시 매칭 (예산 소진 전 상반기 집중)',
    targetCondition: '만 60세 이상 구직 등록자',
    compensationHint: '채용 기업 급여 기준 (최저임금 이상 정식 근로계약)',
    summary:
      '일반 민간 기업에서 3개월간 인턴으로 근무한 뒤 계속 고용으로 이어지도록 지원하는 제도로, 경리·사무·시설관리·조리·운전 등 폭넓은 직무에 도전할 수 있습니다.',
    activities: [
      '중소기업 행정·회계·고객지원 및 현장 반장 근무',
      '제조·물류 사업장 품질 검수 및 자재 정리',
      '서비스·유통 매장 판매 및 재고 관리',
    ],
    recommendedTypes: ['ESTJ', 'ISTJ', 'ENTJ', 'INTJ'],
  },
  {
    id: 'unit-expert-advisory',
    name: '퇴직전문가 경영 · 기술 · 창업 자문단',
    programType: '취업알선형',
    operatingAgency: '중장년내일센터 · 지자체 50+센터 · 소상공인진흥공단 연계',
    recruitTiming: '상·하반기 전문가 풀 등록 후 프로젝트 매칭',
    targetCondition: '만 55~60세 이상 관련 직무 경력 10년 이상 보유자',
    compensationHint: '자문 회차별 수당 또는 프로젝트 계약',
    summary:
      '대기업·공공기관·전문직에서 쌓은 재무, 인사, 품질, 기술, 마케팅 역량을 중소기업과 청년 창업가에게 전수하는 고경력 시니어 특화 자문단입니다.',
    activities: [
      '소상공인·초기 창업기업 1:1 경영 및 판로 멘토링',
      '제조 현장 공정 개선 및 품질·안전 컨설팅',
      '공공기관·대학 산학협력단 심사·평가 위원 참여',
    ],
    recommendedTypes: ['INTJ', 'ENTJ', 'INTP', 'ISTJ'],
  },
  {
    id: 'unit-apt-facility-security',
    name: '공동주택 · 빌딩 시설관리 · 보안 연계 사업단',
    programType: '취업알선형',
    operatingAgency: '시니어클럽 취업알선팀 · 고용24(워크넷) 연계',
    recruitTiming: '연중 상시 알선 및 면접 연계',
    targetCondition: '만 60세 이상 (전기·소방·경비신임교육 이수자 우대)',
    compensationHint: '채용 단지·기업 근로계약 기준 (월 150만~230만 원대)',
    summary:
      '아파트 관리사무소, 오피스텔, 상가 건물의 시설 영선·보일러 점검·주차·출입 보안 직무로 안정적인 민간 취업을 연결하는 사업단입니다.',
    activities: [
      '건물 공용부 조명·배관·시설물 일상 점검 및 보수',
      '단지 출입 차량 안내 및 순찰·방범 관리',
      '입주민 민원 접수 및 택배 보관실 관리',
    ],
    recommendedTypes: ['ISTJ', 'ESTJ', 'ISTP'],
  },
  {
    id: 'unit-shuttle-driver',
    name: '복지차량 · 스쿨버스 · 셔틀 안전운전 연계 사업단',
    programType: '취업알선형',
    operatingAgency: '시니어클럽 · 한국교통안전공단·지자체 취업지원센터',
    recruitTiming: '연중 상시 모집 (운전 적성정밀검사 확인)',
    targetCondition: '만 60세 이상 1종 보통·대형 운전면허 및 무사고 경력자',
    compensationHint: '시간제·월급제 계약 (주 20~40시간 기준 협의)',
    summary:
      '주간보호센터 송영 차량, 학원·유치원 통학버스, 병원 셔틀버스 등을 안전하게 운행하며 이동 편의를 돕는 운전 특화 취업 연계 사업단입니다.',
    activities: [
      '노선별 정시 운행 및 승하차 안전 확인',
      '차량 내외부 청결 유지 및 일일 안전 점검',
      '어르신·어린이 탑승자 다정히 맞이하기',
    ],
    recommendedTypes: ['ISTP', 'ESTP', 'ISTJ'],
  },
  {
    id: 'unit-hospital-desk-guide',
    name: '병원 · 공공기관 민원안내 · 수납도우미 사업단',
    programType: '취업알선형',
    operatingAgency: '시니어인턴십 운영기관 · 지역 의료원·종합병원 협약',
    recruitTiming: '연중 수시 채용 연계',
    targetCondition: '만 60세 이상 밝은 응대와 기본 키오스크 안내 가능자',
    compensationHint: '시간제 또는 주 5일 단시간 근로계약 (최저임금 이상)',
    summary:
      '종합병원 로비, 보건소, 구청 민원실 등에서 무인 수납기·처방전 발급기 이용을 돕고 진료과 위치를 친절하게 안내하는 실내 서비스 취업 사업단입니다.',
    activities: [
      '무인 진료비 수납·번호표 발급 키오스크 사용 보조',
      '초진 환자·고령 내원객 검사실 동선 안내',
      '휠체어 대여 정리 및 로비 질서 안내',
    ],
    recommendedTypes: ['ESFJ', 'ENFJ', 'ESFP', 'ISFJ'],
  },
  {
    id: 'unit-cafeteria-kitchen',
    name: '구내식당 · 학교급식 조리보조 취업 연계 사업단',
    programType: '취업알선형',
    operatingAgency: '시니어클럽 취업지원팀 · 여성인력개발센터 협업',
    recruitTiming: '연중 상시 및 신학기(2월·8월) 집중 알선',
    targetCondition: '만 60세 이상 보건증 발급 가능자',
    compensationHint: '오전 단시간 파트타임 또는 전일제 급여 기준',
    summary:
      '기업 구내식당, 복지관 경로식당, 학교·유치원 급식실에서 전처리·배식·세척 보조 업무를 맡아 오전 중심의 규칙적인 소득을 얻는 취업 사업단입니다.',
    activities: [
      '식재료 세척·다듬기 및 조리실 위생 보조',
      '점심시간 배식 및 식판·조리도구 세척 정리',
      '식당 홀 테이블 정리 및 안전 수칙 준수',
    ],
    recommendedTypes: ['ISFJ', 'ESFJ', 'ISFP', 'ISTJ'],
  },
];

export interface ApplicationStep {
  step: string;
  title: string;
  detail: string;
}

export const APPLICATION_STEPS: ApplicationStep[] = [
  {
    step: '01',
    title: '모집 일정 및 수행기관 확인',
    detail:
      '공익활동형과 역량활용형은 매년 11~12월에 다음 해 본 모집이 집중적으로 열리며, 공동체사업단과 취업알선형은 연중 수시 모집이 많습니다.',
  },
  {
    step: '02',
    title: '가까운 창구 또는 온라인 신청',
    detail:
      '거주지 읍·면·동 주민센터, 시니어클럽, 노인복지관에 신분증을 지참해 방문 접수하거나 ‘노인일자리여기(seniorro.or.kr)’에서 검색 후 신청합니다.',
  },
  {
    step: '03',
    title: '기초 상담 및 선발 기준 확인',
    detail:
      '수행기관 담당자와 간단한 면담을 통해 건강 상태, 희망 활동 시간, 성향에 맞는 사업단을 조율하고 선정 결과를 문자로 안내받습니다.',
  },
  {
    step: '04',
    title: '사전 안전·직무 교육 후 활동 시작',
    detail:
      '활동 전 필수 안전교육과 직무 안내를 이수한 뒤 현장에 배치되며, 활동 중 궁금한 점이나 변경 요청은 담당 사회복지사가 함께 지원합니다.',
  },
];
