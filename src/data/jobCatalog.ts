import { JobProgramCategory, TraitLetter } from '../types/careerTest';

export interface SeniorJobItem {
  id: string;
  title: string;
  jobGroup: string;
  programType: JobProgramCategory;
  /** Target preference on each axis: -1 (I/N/T/P) to +1 (E/S/F/J) */
  axisProfile: {
    EI: number; // +1 = E, -1 = I
    SN: number; // +1 = S, -1 = N
    FT: number; // +1 = F, -1 = T
    JP: number; // +1 = J, -1 = P
  };
  /** Relative importance of each axis for this job (sum ≈ 4) */
  axisWeights: {
    EI: number;
    SN: number;
    FT: number;
    JP: number;
  };
  idealTypes: string[];
  workEnvironment: {
    location: string;
    socialDensity: string;
    schedulePattern: string;
    physicalDemand: '가벼움 (앉아서·실내 위주)' | '보통 (실내외 순회·가벼운 보행)' | '활동적 (현장 이동·서서 근무)';
    weeklyHours: string;
  };
  summary: string;
  preparationTip: string;
  traitReasons: Partial<Record<TraitLetter, string>>;
}

export const SENIOR_JOB_CATALOG: SeniorJobItem[] = [
  {
    id: 'school-zone-safety',
    title: '아동안전지킴이 · 스쿨존 등하교 지원',
    jobGroup: '지역사회 안전·보호 직군',
    programType: '공익활동형',
    axisProfile: { EI: 0.75, SN: 0.8, FT: 0.85, JP: 0.9 },
    axisWeights: { EI: 1.0, SN: 0.9, FT: 1.1, JP: 1.2 },
    idealTypes: ['ESFJ', 'ISFJ', 'ESTJ'],
    workEnvironment: {
      location: '초등학교 앞 횡단보도 및 통학로 (야외)',
      socialDensity: '학부모·학생·주민과 짧은 인사 및 소통 잦음',
      schedulePattern: '등교·하교 고정 시간대 (평일 오전/오후 규칙 근무)',
      physicalDemand: '보통 (실내외 순회·가벼운 보행)',
      weeklyHours: '월 30시간 내외 (하루 3시간, 주 2~3회)',
    },
    summary: '아이들의 등하굣길 횡단보도 안전을 지키고 따뜻한 인사로 동네 분위기를 밝히는 활동입니다.',
    preparationTip: '정해진 출근 시간을 지키는 성실함과 밝은 인사가 가장 중요합니다.',
    traitReasons: {
      E: '아이들과 이웃에게 먼저 건네는 반가운 인사가 현장과 잘 어울립니다.',
      S: '눈앞의 신호와 차량 흐름을 꼼꼼히 살피는 실전 감각이 빛납니다.',
      F: '어린이를 아끼고 보호하려는 따뜻한 마음이 큰 보람으로 이어집니다.',
      J: '매일 같은 등교 시간표에 맞춰 규칙적으로 출근하는 리듬이 맞습니다.',
    },
  },
  {
    id: 'senior-barista',
    title: '실버카페 시니어 바리스타',
    jobGroup: '생활서비스 · 식음료 매장 직군',
    programType: '공동체사업단',
    axisProfile: { EI: 0.8, SN: 0.85, FT: 0.45, JP: 0.25 },
    axisWeights: { EI: 1.1, SN: 1.2, FT: 0.8, JP: 0.8 },
    idealTypes: ['ESFP', 'ESFJ', 'ISFP', 'ESTP'],
    workEnvironment: {
      location: '복지관·구청·공원 내 시니어 카페 (실내)',
      socialDensity: '손님 응대 및 동료와 교대·협업 활발',
      schedulePattern: '오전/오후 교대제 (주 3~5회 탄력 조율 가능)',
      physicalDemand: '활동적 (현장 이동·서서 근무)',
      weeklyHours: '주 15~25시간 (매장별 교대)',
    },
    summary: '정성껏 내린 커피와 음료를 손님에게 전하며 활기찬 매장 분위기를 만드는 시장형 일자리입니다.',
    preparationTip: '지자체 시니어클럽 바리스타 기초 교육을 수료하면 우선 배정되는 경우가 많습니다.',
    traitReasons: {
      E: '손님과 짧게 안부를 나누며 활기를 얻는 성향과 잘 맞습니다.',
      S: '레시피 계량과 손기술을 익혀 일정한 맛을 내는 실무 감각이 강점입니다.',
      F: '정성 어린 환대와 미소로 단골손님을 만드는 데 강점이 있습니다.',
      P: '주문 흐름에 따라 유연하게 동선을 맞추는 현장 적응력이 좋습니다.',
    },
  },
  {
    id: 'museum-docent',
    title: '박물관 · 미술관 · 문화유산 해설사(도슨트)',
    jobGroup: '문화·예술·교육 해설 직군',
    programType: '역량활용형',
    axisProfile: { EI: 0.7, SN: -0.9, FT: 0.35, JP: -0.25 },
    axisWeights: { EI: 1.0, SN: 1.4, FT: 0.7, JP: 0.8 },
    idealTypes: ['ENFP', 'ENFJ', 'ENTP', 'INFJ'],
    workEnvironment: {
      location: '시립 박물관, 미술관, 지역 문화재 및 전시관 (실내)',
      socialDensity: '관람객 그룹 대상 설명 및 질의응답 중심',
      schedulePattern: '전시 해설 예약 시간 및 요일별 순번 근무',
      physicalDemand: '보통 (실내외 순회·가벼운 보행)',
      weeklyHours: '주 12~15시간 (월 60시간 내외)',
    },
    summary: '작품과 지역의 역사 이야기를 관람객의 눈높이에 맞춰 흥미롭게 들려주는 지식 나눔 일자리입니다.',
    preparationTip: '문화원·평생학습관의 도슨트 양성 과정이나 지역사 기초 스터디가 큰 도움이 됩니다.',
    traitReasons: {
      E: '관람객 앞에 서서 이야기를 들려주며 교감하는 즐거움이 큽니다.',
      N: '전시물 이면의 맥락과 이야기를 풍부하게 엮어내는 능력이 돋보입니다.',
      F: '청중의 반응을 살피며 따뜻하고 친근하게 소통합니다.',
      P: '질문에 따라 다양한 에피소드를 유연하게 풀어낼 수 있습니다.',
    },
  },
  {
    id: 'library-archive-helper',
    title: '공공도서관 · 작은도서관 도서 정리 및 안내',
    jobGroup: '도서·행정·자료 관리 직군',
    programType: '역량활용형',
    axisProfile: { EI: -0.75, SN: 0.4, FT: 0.1, JP: 0.85 },
    axisWeights: { EI: 1.2, SN: 0.8, FT: 0.6, JP: 1.3 },
    idealTypes: ['ISTJ', 'ISFJ', 'INTJ', 'INTP'],
    workEnvironment: {
      location: '공공도서관 자료실, 주민센터 작은도서관 (조용한 실내)',
      socialDensity: '조용한 환경, 간헐적인 도서 위치 안내 수준',
      schedulePattern: '주 3~4일 고정 오전/오후 파트타임',
      physicalDemand: '가벼움 (앉아서·실내 위주)',
      weeklyHours: '주 15시간 (월 60시간 내외)',
    },
    summary: '반납된 책을 분류 번호에 맞게 서가에 꽂고 훼손 도서를 보수하며 쾌적한 열람 환경을 유지합니다.',
    preparationTip: '십진분류표 기초 안내만 익히면 차분하고 정돈된 성격의 분께 최적입니다.',
    traitReasons: {
      I: '조용한 공간에서 혼자서도 집중력을 오래 유지하는 성향에 딱 맞습니다.',
      S: '분류 번호와 라벨을 빠짐없이 확인하는 꼼꼼함이 강점입니다.',
      T: '체계적인 분류 기준에 따라 서가를 정돈하는 일에서 쾌감을 느낍니다.',
      J: '정해진 루틴과 순서에 따라 오차 없이 마감하는 데 능숙합니다.',
    },
  },
  {
    id: 'care-companion',
    title: '노노케어 · 독거어르신 말벗 및 안부 살피미',
    jobGroup: '복지·돌봄·정서 지원 직군',
    programType: '공익활동형',
    axisProfile: { EI: 0.25, SN: 0.35, FT: 0.95, JP: 0.45 },
    axisWeights: { EI: 0.7, SN: 0.7, FT: 1.5, JP: 0.9 },
    idealTypes: ['ISFJ', 'ESFJ', 'INFJ', 'ENFJ'],
    workEnvironment: {
      location: '수혜 어르신 가정 방문 또는 전화 안부 확인 (실내)',
      socialDensity: '1:1 또는 2인 1조 소규모 정서 교류 중심',
      schedulePattern: '주 2~3회 오전/오후 방문 일정 조율',
      physicalDemand: '보통 (실내외 순회·가벼운 보행)',
      weeklyHours: '월 30시간 내외',
    },
    summary: '홀로 지내는 선배 어르신 댁을 방문해 말벗이 되어드리고 건강·생활 이상 유무를 살핍니다.',
    preparationTip: '상대의 이야기를 경청하는 태도와 위급 시 복지관 보고 절차를 익혀두면 좋습니다.',
    traitReasons: {
      F: '타인의 외로움에 깊이 공감하고 진심으로 챙기는 다정함이 핵심 역량입니다.',
      S: '집안의 작은 불편함이나 식사·약 복용 여부를 세심히 살핍니다.',
      J: '약속된 방문 요일을 꾸준히 지켜 대상자에게 신뢰를 줍니다.',
    },
  },
  {
    id: 'digital-tutor',
    title: '시니어 스마트폰 · 키오스크 디지털 튜터',
    jobGroup: '디지털·생활 교육 강사 직군',
    programType: '역량활용형',
    axisProfile: { EI: 0.55, SN: -0.65, FT: 0.5, JP: -0.15 },
    axisWeights: { EI: 1.0, SN: 1.2, FT: 1.0, JP: 0.7 },
    idealTypes: ['ENFJ', 'ENFP', 'ENTJ', 'INFJ'],
    workEnvironment: {
      location: '복지관 정보화 교실, 주민센터, 경로당 순회 (실내)',
      socialDensity: '소그룹(5~10명) 또는 1:1 눈높이 안내',
      schedulePattern: '강의 회차별 스케줄 (주 2~3회)',
      physicalDemand: '가벼움 (앉아서·실내 위주)',
      weeklyHours: '주 12~15시간',
    },
    summary: '또래 어르신들에게 스마트폰 길찾기, 병원 예약, 무인 주문기 사용법을 알기 쉽게 가르칩니다.',
    preparationTip: '디지털 배움터 보조강사나 지자체 시니어 디지털 서포터즈 과정으로 시작하기 좋습니다.',
    traitReasons: {
      E: '배우려는 분들과 눈을 맞추며 친절히 설명하는 소통력이 빛납니다.',
      N: '복잡한 디지털 기능을 일상 비유로 쉽게 풀어내는 응용력이 좋습니다.',
      F: '“못 하겠어요” 하는 분도 주눅 들지 않게 따뜻하게 격려합니다.',
    },
  },
  {
    id: 'sme-consulting',
    title: '중소기업 · 소상공인 경영·회계·기술 자문위원',
    jobGroup: '전문 경력 활용 · 컨설팅 직군',
    programType: '취업알선형',
    axisProfile: { EI: -0.2, SN: -0.55, FT: -0.95, JP: 0.7 },
    axisWeights: { EI: 0.6, SN: 1.1, FT: 1.5, JP: 1.0 },
    idealTypes: ['INTJ', 'ENTJ', 'ISTJ', 'ESTJ'],
    workEnvironment: {
      location: '중소기업 사무실, 창업지원센터, 재택/방문 병행',
      socialDensity: '대표·실무진과의 1:1 또는 소규모 회의 중심',
      schedulePattern: '프로젝트·자문 일정에 따른 주 1~3회 출근',
      physicalDemand: '가벼움 (앉아서·실내 위주)',
      weeklyHours: '자문 건별 또는 주 10~20시간',
    },
    summary: '은퇴 전 쌓은 경리·인사·품질관리·영업 노하우를 중소기업과 초기 창업자에게 전수합니다.',
    preparationTip: '중장년내일센터(노사발전재단)나 서울시50플러스 등 경력직 매칭 창구에 이력을 등록하세요.',
    traitReasons: {
      T: '현장의 비효율을 객관적으로 진단하고 논리적 해법을 제시합니다.',
      N: '산업 흐름과 구조적 문제를 짚어내는 통찰력이 높습니다.',
      J: '기한과 성과 목표에 맞춰 체계적으로 자문 보고를 마무리합니다.',
    },
  },
  {
    id: 'facility-safety-inspector',
    title: '공공시설 · 놀이터 · 경로당 안전점검원',
    jobGroup: '시설 관리 · 안전 점검 직군',
    programType: '역량활용형',
    axisProfile: { EI: -0.45, SN: 0.9, FT: -0.65, JP: 0.95 },
    axisWeights: { EI: 0.8, SN: 1.3, FT: 0.9, JP: 1.3 },
    idealTypes: ['ISTJ', 'ESTJ', 'ISTP'],
    workEnvironment: {
      location: '관내 공공시설, 공원 운동기구, 복지시설 순회 (실내외)',
      socialDensity: '2인 1조 점검 또는 단독 체크리스트 작성 중심',
      schedulePattern: '정해진 순찰 루트와 주간 점검 일정 준수',
      physicalDemand: '보통 (실내외 순회·가벼운 보행)',
      weeklyHours: '주 15시간 (하루 3~4시간)',
    },
    summary: '시설물의 파손, 소방·전기 위험 요소를 점검표에 따라 확인하고 보수를 요청하는 정밀한 일자리입니다.',
    preparationTip: '체크리스트 기록 앱이나 사진 촬영 보고 연습을 해두시면 선발에 유리합니다.',
    traitReasons: {
      I: '조용히 현장을 둘러보며 세밀한 이상 징후를 찾아내는 집중력이 좋습니다.',
      S: '눈에 띄지 않는 나사 풀림이나 균열도 놓치지 않는 관찰력이 강점입니다.',
      T: '안전 기준과 원칙에 따라 빈틈없이 판정하고 기록합니다.',
      J: '점검표 순서대로 누락 없이 마감하는 책임감이 뛰어납니다.',
    },
  },
  {
    id: 'forest-eco-guide',
    title: '도시숲 · 생태공원 · 둘레길 자연해설가',
    jobGroup: '자연·생태·야외 해설 직군',
    programType: '역량활용형',
    axisProfile: { EI: 0.35, SN: -0.5, FT: 0.65, JP: -0.55 },
    axisWeights: { EI: 0.8, SN: 1.0, FT: 0.9, JP: 1.0 },
    idealTypes: ['ENFP', 'INFP', 'ISFP', 'ENFJ'],
    workEnvironment: {
      location: '수목원, 도시공원, 생태습지, 숲길 (야외 자연)',
      socialDensity: '어린이·가족 탐방객과 소규모 자연 체험 안내',
      schedulePattern: '탐방 예약 및 계절 프로그램에 맞춘 유연 근무',
      physicalDemand: '활동적 (현장 이동·서서 근무)',
      weeklyHours: '주 10~15시간',
    },
    summary: '계절마다 피어나는 나무와 풀꽃 이야기를 들려주며 시민들에게 자연의 치유를 전하는 활동입니다.',
    preparationTip: '산림청 숲해설가나 지자체 시민정원사 기초 강좌를 연계하면 매우 좋습니다.',
    traitReasons: {
      N: '자연의 변화에서 흥미로운 이야기와 생태적 의미를 잘 찾아냅니다.',
      F: '생명을 아끼는 다정한 시선이 탐방객에게 그대로 전해집니다.',
      P: '그날의 날씨와 꽃 개화 상태에 맞춰 유연하게 코스를 바꿀 수 있습니다.',
    },
  },
  {
    id: 'childcare-helper',
    title: '보육시설 · 초등돌봄교실 배식 및 등하원 도우미',
    jobGroup: '아동 돌봄 · 교육 지원 직군',
    programType: '역량활용형',
    axisProfile: { EI: 0.45, SN: 0.7, FT: 0.95, JP: 0.65 },
    axisWeights: { EI: 0.9, SN: 0.9, FT: 1.4, JP: 1.0 },
    idealTypes: ['ESFJ', 'ISFJ', 'ENFJ'],
    workEnvironment: {
      location: '어린이집, 유치원, 초등학교 돌봄교실 (실내)',
      socialDensity: '교사·아이들과의 따뜻하고 빈번한 교류',
      schedulePattern: '평일 오전 또는 점심·하원 시간 고정 근무',
      physicalDemand: '보통 (실내외 순회·가벼운 보행)',
      weeklyHours: '주 15시간 (월 60시간)',
    },
    summary: '아이들의 점심 배식과 위생 정리, 책 읽어주기, 안전한 하원을 보육교사와 함께 돕습니다.',
    preparationTip: '보건증(건강진단결과서)과 범죄경력조회(자동 연계)만 준비되면 참여 장벽이 낮습니다.',
    traitReasons: {
      F: '아이들의 표정과 컨디션을 세심히 살피는 모성·부성적 따뜻함이 강점입니다.',
      S: '위생과 식사 안전 등 현실적인 돌봄 절차를 안정적으로 챙깁니다.',
      J: '아이들 생활 시간표에 맞춰 차분하게 흐름을 뒷받침합니다.',
    },
  },
  {
    id: 'handmade-workshop',
    title: '전통공예 · 업사이클링 · 공동작업장 제작원',
    jobGroup: '수공예 · 제조·포장 직군',
    programType: '공동체사업단',
    axisProfile: { EI: -0.65, SN: 0.85, FT: 0.25, JP: -0.35 },
    axisWeights: { EI: 1.0, SN: 1.4, FT: 0.6, JP: 0.8 },
    idealTypes: ['ISFP', 'ISTP', 'ISFJ', 'INFP'],
    workEnvironment: {
      location: '시니어 공동작업장, 공방, 마을기업 작업실 (실내)',
      socialDensity: '동료들과 나란히 앉아 각자 손작업에 집중',
      schedulePattern: '작업 물량에 맞춰 편안한 분위기 속 주 3~4일 근무',
      physicalDemand: '가벼움 (앉아서·실내 위주)',
      weeklyHours: '주 15~20시간',
    },
    summary: '참기름·수제청·천연비누·에코백 제작 등 손재주를 발휘해 정성스러운 상품을 만듭니다.',
    preparationTip: '평소 바느질, 목공, 요리 등 손으로 만드는 취미가 있었다면 금세 에이스가 됩니다.',
    traitReasons: {
      I: '묵묵히 내 작업에 몰입해 완성도를 높이는 과정에서 큰 만족을 얻습니다.',
      S: '손끝의 감각과 정교한 마무리가 상품의 품질로 바로 이어집니다.',
      P: '다양한 디자인과 소품을 상황에 맞게 응용해 만드는 재미가 있습니다.',
    },
  },
  {
    id: 'book-storyteller',
    title: '1·3세대 이야기할머니 · 동화 구연 활동가',
    jobGroup: '세대 공감 · 인문 교육 직군',
    programType: '역량활용형',
    axisProfile: { EI: 0.65, SN: -0.8, FT: 0.9, JP: -0.1 },
    axisWeights: { EI: 1.0, SN: 1.2, FT: 1.3, JP: 0.6 },
    idealTypes: ['ENFP', 'ENFJ', 'INFP', 'ESFJ'],
    workEnvironment: {
      location: '유치원, 어린이집, 지역아동센터, 도서관 (실내)',
      socialDensity: '아이들 앞에서 생생한 표정과 목소리로 교감',
      schedulePattern: '배정 기관 주 2~3회 오전 방문 수업',
      physicalDemand: '가벼움 (앉아서·실내 위주)',
      weeklyHours: '주 8~12시간',
    },
    summary: '전래동화와 그림책을 맛깔나게 들려주며 어린 세대와 삶의 지혜를 나누는 뜻깊은 활동입니다.',
    preparationTip: '한국국학진흥원 이야기할머니 사업이나 도서관 책읽어주기 봉사단 모집을 확인해 보세요.',
    traitReasons: {
      E: '아이들의 눈빛을 보며 생동감 있게 이야기를 끌어가는 힘이 있습니다.',
      N: '상상력을 자극하는 표현력과 풍부한 감정 전달이 뛰어납니다.',
      F: '아이들에게 따뜻한 정서와 옛이야기의 교훈을 다정하게 건넵니다.',
    },
  },
  {
    id: 'community-leader-admin',
    title: '시니어 일자리 사업단 현장 반장 · 행정 보조',
    jobGroup: '현장 운영 · 행정 조율 직군',
    programType: '취업알선형',
    axisProfile: { EI: 0.6, SN: 0.5, FT: -0.55, JP: 0.9 },
    axisWeights: { EI: 1.0, SN: 0.8, FT: 1.0, JP: 1.3 },
    idealTypes: ['ESTJ', 'ENTJ', 'ESFJ', 'ISTJ'],
    workEnvironment: {
      location: '시니어클럽 사무실, 현장 거점, 지자체 사업단 (실내외)',
      socialDensity: '참여 어르신 및 담당 사회복지사와의 조율 빈번',
      schedulePattern: '출석부 관리·일정 공지 등 정시 중심 운영',
      physicalDemand: '보통 (실내외 순회·가벼운 보행)',
      weeklyHours: '주 15~25시간',
    },
    summary: '함께 일하는 어르신들의 출결을 챙기고 안전 수칙을 안내하며 사업단과 기관 사이의 다리 역할을 합니다.',
    preparationTip: '조직 생활 경험이나 팀장·총무 경력이 있으셨다면 현장에서 신뢰를 크게 얻습니다.',
    traitReasons: {
      E: '여러 동료와 두루 소통하며 현장의 분위기를 하나로 모읍니다.',
      T: '규정과 일정을 공정하게 안내해 불필요한 오해를 줄입니다.',
      J: '출결 기록과 물품 관리를 빈틈없이 챙기는 운영 능력이 돋보입니다.',
    },
  },
  {
    id: 'shuttle-driving-delivery',
    title: '실버택배 · 복지차량 운전 · 로컬 배송 지원',
    jobGroup: '운전 · 이동 · 물류 지원 직군',
    programType: '취업알선형',
    axisProfile: { EI: -0.3, SN: 0.9, FT: -0.3, JP: 0.35 },
    axisWeights: { EI: 0.8, SN: 1.3, FT: 0.6, JP: 0.9 },
    idealTypes: ['ISTP', 'ESTP', 'ISTJ', 'ESTJ'],
    workEnvironment: {
      location: '아파트 단지 거점, 지역 도로 및 복지기관 차량 (이동형)',
      socialDensity: '단독 이동 위주, 수령 시 짧은 안부 인사',
      schedulePattern: '정해진 구역·시간 내 자율 동선 배분',
      physicalDemand: '활동적 (현장 이동·서서 근무)',
      weeklyHours: '주 15~25시간',
    },
    summary: '익숙한 동네 지리와 운전 감각을 활용해 어르신 도시락 배달, 단지 내 택배, 복지 차량 운행을 맡습니다.',
    preparationTip: '무사고 운전 경력이 있거나 동네 지리에 밝으시면 매우 안정적으로 정착할 수 있습니다.',
    traitReasons: {
      I: '혼자만의 이동 시간 동안 차분히 집중하며 스트레스를 적게 받습니다.',
      S: '실제 도로 상황과 지리를 빠르게 파악하는 현장 감각이 뛰어납니다.',
      T: '효율적인 동선을 스스로 계산해 정확히 배송을 마칩니다.',
    },
  },
  {
    id: 'local-tour-planner',
    title: '동네 골목길 문화해설 · 시니어 여행 플래너',
    jobGroup: '지역 콘텐츠 · 관광 기획 직군',
    programType: '공동체사업단',
    axisProfile: { EI: 0.75, SN: -0.8, FT: 0.2, JP: -0.7 },
    axisWeights: { EI: 1.1, SN: 1.2, FT: 0.6, JP: 1.1 },
    idealTypes: ['ENTP', 'ENFP', 'ESTP'],
    workEnvironment: {
      location: '전통시장, 근대문화 거리, 지역 명소 (실내외)',
      socialDensity: '방문객·관광객과 활발히 교류하며 현장 인솔',
      schedulePattern: '투어 예약 및 축제 시즌에 맞춰 탄력 운영',
      physicalDemand: '활동적 (현장 이동·서서 근무)',
      weeklyHours: '주 10~20시간 (탄력 근무)',
    },
    summary: '오래 살아온 동네의 숨은 맛집과 역사를 엮어 방문객에게 살아있는 로컬 투어 코스를 안내합니다.',
    preparationTip: '평소 사진 찍기, 동네 탐방, 새로운 사람과의 대화를 즐기는 분께 강력히 추천합니다.',
    traitReasons: {
      E: '처음 만난 방문객과도 금세 어우러져 분위기를 띄우는 재능이 있습니다.',
      N: '익숙한 풍경 속에서 새로운 스토리와 재미 요소를 엮어냅니다.',
      P: '돌발 상황이나 손님 취향에 맞춰 코스를 즉석에서 유연하게 조율합니다.',
    },
  },
  {
    id: 'park-gardening',
    title: '도시텃밭 · 공원 화단 가꾸기 및 환경 지킴이',
    jobGroup: '원예 · 조경 · 환경 보전 직군',
    programType: '공익활동형',
    axisProfile: { EI: -0.35, SN: 0.85, FT: 0.45, JP: 0.15 },
    axisWeights: { EI: 0.8, SN: 1.3, FT: 0.7, JP: 0.7 },
    idealTypes: ['ISFP', 'ISFJ', 'ISTP', 'INFP'],
    workEnvironment: {
      location: '동네 쌈지공원, 복지관 옥상 텃밭, 하천 산책로 (야외)',
      socialDensity: '소규모 팀으로 각자 구역을 맡아 편안히 작업',
      schedulePattern: '햇살 좋은 오전 시간대 주 2~3회 활동',
      physicalDemand: '활동적 (현장 이동·서서 근무)',
      weeklyHours: '월 30시간 내외',
    },
    summary: '계절 꽃을 심고 텃밭 작물을 돌보며 동네 산책길을 쾌적하게 가꾸는 건강한 야외 활동입니다.',
    preparationTip: '아침 공기를 마시며 적당히 몸을 움직여 건강 관리까지 함께 챙기고 싶은 분께 알맞습니다.',
    traitReasons: {
      I: '식물과 자연을 돌보며 말없이 평온한 성취감을 느끼는 성향과 맞습니다.',
      S: '흙을 만지고 물 주기를 맞추는 세심한 손길과 관찰력이 뛰어납니다.',
      F: '자라나는 꽃과 작물을 보며 따뜻한 보람과 생기를 얻습니다.',
    },
  },
];
