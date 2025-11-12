import type { FlowchartStep } from '../types';

type FlowchartData = {
  [key: string]: FlowchartStep[];
};

export const flowchartData: FlowchartData = {
  '기초파일 작업': [
    {
      title: '기초파일 자재, 장비반입, 운반, 보관',
      description: '파일을 박는 데 필요한 장비를 반입하고 기초파일을 운반하여 보관하는 작업',
      equipment: '지게차',
      materials: '-',
    },
    {
      title: '기초파일 천공',
      description: '파일을 박기 위해 지반에 구멍을 내는 작업',
      equipment: '천공기, 항타기',
      materials: '분진',
    },
    {
      title: '기초파일 항타',
      description: '항타기와 해머를 이용하여 구멍을 낸 지반에 파일을 박는 작업',
      equipment: '항타기, 해머',
      materials: '분진',
    },
    {
      title: '기초파일 두부정리',
      description: '지면 위로 남은 파일을 계획선 레벨까지만 남기고 나머지는 커팅하고 보강을 하는 작업',
      equipment: '파일커터장비',
      materials: '분진',
    },
  ],
  '굴착작업': [
    {
      title: '굴착 장비반입',
      description: '장비반입 트럭으로 현장에 굴착기 반입',
      equipment: '굴착기, 장비반입 트럭',
      materials: '-',
    },
    {
      title: '굴착',
      description: '굴착기로 토사 굴착',
      equipment: '굴착기, 운반 트럭',
      materials: '분진',
    },
    {
      title: '굴착 토사반출',
      description: '굴착된 토사를 운반트럭으로 반출하는 작업',
      equipment: '굴착기, 운반 트럭',
      materials: '분진',
    },
  ],
  '발파작업': [
    {
      title: '발파 천공',
      description: '천공기를 사용하여 폭약을 넣을 구멍을 만드는 작업',
      equipment: '천공기',
      materials: '분진',
    },
    {
      title: '발파 장약',
      description: '천공 구멍에 폭약을 넣는 작업',
      equipment: '-',
      materials: '다이너마이트',
    },
    {
      title: '발파',
      description: '폭약 발파하는 작업',
      equipment: '전기뇌관',
      materials: '다이너마이트, 분진',
    },
    {
      title: '발파 암처리',
      description: '발파 후 생긴 암석, 토사 등을 굴착기로 퍼내는 작업',
      equipment: '덤프트럭, 굴착기',
      materials: '분진',
    },
    {
      title: '발파 화약고 관리',
      description: '사용하기 위한 폭약이나 작업 후 남은 폭약을 별도의 장소에 보관하여 관리하는 작업',
      equipment: '-',
      materials: '다이너마이트',
    }
  ],
  '흙막이 지보공 작업': [
    {
      title: '자재반입',
      description: '흙막이 지보공을 설치할 자재를 반입',
      equipment: '이동식 크레인',
      materials: '-',
    },
    {
      title: '흙막이 지보공 설치',
      description: '크레인을 이용하여 흙막이 지보공 설치',
      equipment: '굴착기',
      materials: '-',
    },
    {
      title: '흙막이 지보공 해체',
      description: '설치된 흙막이 지보공을 해체하는 작업',
      equipment: '굴착기',
      materials: '-',
    },
    {
      title: '자재반출',
      description: '자재반출',
      equipment: '이동식 크레인',
      materials: '-',
    },
  ],
  '되메움 작업': [
    {
      title: '토사 반입 및 되메움 실시',
      description: '토사를 반입하여 굴착면과 구조물 사이에 토사로 메우는 작업',
      equipment: '운반트럭, 굴착기',
      materials: '분진',
    },
    {
      title: '토사 다짐',
      description: '되메움한 토사를 롤러를 이용하여 다짐하는 작업',
      equipment: '롤러',
      materials: '-',
    },
  ],
  '거푸집 작업': [
    {
      title: '자재반입, 가공·운반',
      description: '거푸집 자재를 반입하여 가공하는 작업',
      equipment: '카고크레인, 목재가공용 둥근톱',
      materials: '-',
    },
    {
      title: '거푸집 동바리 조립',
      description: '거푸집 동바리를 조립하는 작업',
      equipment: '-',
      materials: '-',
    },
    {
      title: '거푸집 동바리 해체',
      description: '거푸집 동바리를 해체하는 작업',
      equipment: '작업발판',
      materials: '-',
    },
    {
      title: '거푸집 동바리 인양',
      description: '거푸집 동바리 인양하는 작업',
      equipment: '양중기',
      materials: '-',
    },
  ],
  '갱폼 작업': [
    {
      title: '자재반입',
      description: '갱폼 조립하기 위한 자재 반입하는 작업',
      equipment: '타워크레인, 양중기',
      materials: '-',
    },
    {
      title: '조립',
      description: '반입된 자재로 갱폼 조립하는 작업',
      equipment: '타워크레인, 양중기',
      materials: '-',
    },
    {
      title: '인양, 설치',
      description: '조립된 갱폼을 인양, 설치하는 작업',
      equipment: '타워크레인, 양중기',
      materials: '-',
    },
    {
      title: '해체, 반출',
      description: '설치된 갱폼을 해체하는 작업',
      equipment: '타워크레인, 양중기',
      materials: '-',
    },
  ],
  '철근 작업': [
    {
      title: '철근반입',
      description: '철근 반입 작업',
      equipment: '지게차',
      materials: '-',
    },
    {
      title: '철근 가공 및 운반',
      description: '철근 가공 작업',
      equipment: '양중기, 철근 가공기',
      materials: '-',
    },
    {
      title: '철근 조립',
      description: '가공된 철근 조립',
      equipment: '용접기, 이동식 비계',
      materials: '-',
    },
  ],
  '콘크리트 작업': [
    {
      title: '콘크리트 반입, 운반',
      description: '레미콘 운반트럭에 콘크리트 운반',
      equipment: '레미콘 운반트럭, 펌프카',
      materials: '콘크리트',
    },
    {
      title: '콘크리트 타설 및 다짐',
      description: '설비를 이용하여 거푸집 내에 콘크리트 타설 및 다짐',
      equipment: '호퍼, 진동기, 피니셔',
      materials: '콘크리트',
    },
    {
      title: '콘크리트 양생',
      description: '타설된 콘크리트를 양생시키는 과정',
      equipment: '열풍기',
      materials: '갈탄',
    },
  ],
  '철골 작업': [
    {
      title: '부재반입 및 운반',
      description: 'H-Beam 등 부재 반입 및 운반 작업',
      equipment: '크레인',
      materials: '-',
    },
    {
      title: '인양, 조립',
      description: '조립도에 따라 조립',
      equipment: '크레인',
      materials: '-',
    },
    {
      title: '데크플레이트 설치',
      description: '데크플레이트 설치',
      equipment: '용접기',
      materials: '-',
    },
  ],
  '조적, 미장 및 견출 작업': [
    {
      title: '자재반입 및 운반',
      description: '조적, 미장에 사용되는 자재 반입 및 운반 작업',
      equipment: '작업대차',
      materials: '-',
    },
    {
      title: '조적 시공',
      description: '반입된 자재로 벽돌 등을 쌓는 시공 작업',
      equipment: '이동식 비계',
      materials: '-',
    },
    {
      title: '미장 및 견출시공',
      description: '달비계',
      equipment: '용접기',
      materials: '-',
    },
  ],
  '방수 작업': [
    {
      title: '방수면처리, 방수 및 보호몰탈 등 시공',
      description: '옥외, 지하실 내·외벽면 등의 누수를 방지하는 공정',
      equipment: '이동식 비계, 사다리, 이동식 대차',
      materials: '유독성 가스',
    },
  ],
  '석재 및 타일 붙임': [
    {
      title: '자재반입, 운반',
      description: '석재 및 타일 운반 작업',
      equipment: '윈치, 이동식비계',
      materials: '-',
    },
    {
      title: '석재 및 타일 붙임',
      description: '운반된 석재 및 타일을 벽에 시공하는 작업',
      equipment: '이동식비계',
      materials: '-',
    },
    {
      title: '타일 줄눈, 코킹시공',
      description: '타일 사이마다 줄눈으로 마감 처리하는 작업',
      equipment: '-',
      materials: '-',
    },
  ],
  '도장 작업': [
    {
      title: '면처리',
      description: '도장하기 전 벽체 등 면처리하는 작업',
      equipment: '핸드그라인더, 이동식비계',
      materials: '분진',
    },
    {
      title: '실내 도장',
      description: '실내 도장 작업',
      equipment: '이동식비계',
      materials: '페인트',
    },
    {
      title: '실외 도장',
      description: '실외 도장 작업',
      equipment: '달비계, 고소작업차',
      materials: '페인트',
    },
  ],
  '금속 및 잡철물 작업': [
    {
      title: '자재반입, 가공, 운반',
      description: '금속 및 잡철물 자재를 반입, 운반하고 사용처에 맞게 가공하는 작업',
      equipment: '운반차량, 리프트, 지게차, 고속 절단기',
      materials: '분진, 불티',
    },
    {
      title: '금속 및 잡철물 시공',
      description: '운반 및 가공된 금속 및 잡철물을 시공하는 작업',
      equipment: '핸드그라인더, 말비계, 이동식비계, 교류아크용접기, 연삭기',
      materials: '분진, 불티',
    },
  ],
  '창호 및 유리 작업': [
    {
      title: '자재반입, 가공, 운반',
      description: '창호 및 유리 설치에 필요한 자재를 반입, 운반하는 과정',
      equipment: '지게차, 고속작업대차, 윈치, 고속절단기',
      materials: '-',
    },
    {
      title: '창호 및 유리 설치',
      description: '운반된 자재를 창호 틀에 맞추어 설치하는 과정',
      equipment: '곤돌라, 달비계, 이동식비계',
      materials: '-',
    },
  ],
  '수장 작업': [
    {
      title: '수장 자재반입, 운반',
      description: '수장 자재를 반입하고 운반하는 작업',
      equipment: '운반 차량, 리프트',
      materials: '-',
    },
    {
      title: '수장 시공(석고보드, 도배 등)',
      description: '석고보드, 도배, 카페트 등으로 설치 또는 시공하는 작업',
      equipment: '타카건, 이동식 비계, 사다리, 에어 콤프레샤, 소형 절단기, 용접기',
      materials: '분진',
    },
  ],
  '판넬 등 외부마감 작업': [
    {
      title: '판넬 등 외부마감 자재반입',
      description: '판넬 등 외부마감 자재를 크레인으로 반입하는 작업',
      equipment: '이동식 크레인',
      materials: '-',
    },
    {
      title: '판넬 등 외부마감 시공',
      description: '판넬 등 외부마감 자재를 외부 벽에 설치하는 작업',
      equipment: '곤돌라',
      materials: '-',
    },
  ],
  '전기설비 작업': [
    {
      title: '전기설비 자재반입, 가공, 운반',
      description: '전기설비 자재 반입하는 작업',
      equipment: '이동식 크레인, 운반차량',
      materials: '-',
    },
    {
      title: '전기설비 배선',
      description: '전기 공급하기 위한 배관공사 작업',
      equipment: '이동식비계, 말비계, 사다리',
      materials: '-',
    },
    {
      title: '전기설비 설치',
      description: '변압기, 계량기 등 전기설비 설치 작업',
      equipment: '크레인, 사다리, 변압기 전기설비, 계량기 전기설비',
      materials: '-',
    },
    {
      title: '전기 특고압 선로, 활선 및 전주시공',
      description: '전주, 철탑 등에 이루어지는 특고압선로 활선근접 작업',
      equipment: '이동식 크레인',
      materials: '전류',
    },
  ],
  '기계설비 작업': [
    {
      title: '기계설비 자재반입, 가공, 운반',
      description: '배관, 덕트 등의 자재를 반입, 운반하는 작업',
      equipment: '지게차, 운반트럭',
      materials: '-',
    },
    {
      title: '기계설비 설치',
      description: '배관, 덕트 등의 설비를 설치하는 작업',
      equipment: '사다리, 탱크, 체인블록',
      materials: '가스',
    },
  ],
  '엘리베이터 설치 작업': [
    {
      title: '엘리베이터 기계설치',
      description: '엘리베이터 피트의 상부에 인양기계 설치 작업',
      equipment: '와이어휠, 엘리베이터',
      materials: '-',
    },
    {
      title: '엘리베이터 승강구 조립',
      description: '엘리베이터 승강구를 조립한 후 인양로프로 상부로 인양하는 작업',
      equipment: '승강구 부재, 와이어로프, 작업공구',
      materials: '-',
    },
    {
      title: '엘리베이터 가이드레일 설치',
      description: '피트 벽면에 가이드레일을 설치하는 작업',
      equipment: '가이드레일, 승강기',
      materials: '-',
    },
  ],
  '맨홀 및 관 부설 작업': [
    {
      title: '맨홀 및 관 부설 굴착',
      description: '굴착기를 이용하여 지면을 굴착하는 작업',
      equipment: '굴착기, 운반차량',
      materials: '분진',
    },
    {
      title: '맨홀 및 관 부설',
      description: '굴착된 지면에 맨홀 또는 관을 부설하는 작업',
      equipment: '굴착기, 이동식 크레인',
      materials: '분진',
    },
  ],
  '조경부지작업': [
    {
      title: '조경부지정리',
      description: '조경 식재, 조형물 등을 설치할 부지를 정리',
      equipment: '굴착기',
      materials: '-',
    },
    {
      title: '조경시공 및 설치',
      description: '조경 식재, 조형물 등을 설치',
      equipment: '굴착기, 이동식 크레인',
      materials: '-',
    },
  ],
  '부대토목 작업': [
    {
      title: '부대 토목 옹벽 시공',
      description: '건축물 주변 대지 내에 옹벽 시공하는 작업',
      equipment: '굴착기, 비계',
      materials: '-',
    },
    {
      title: '부대 토목 구내 포장',
      description: '부지정리 및 구내포장',
      equipment: '로울러',
      materials: '-',
    },
  ],
  '가설도로작업': [
    {
      title: '벌목 및 표토제거',
      description: '벌목 및 표토제거 작업',
      equipment: '벌목장비',
      materials: '-',
    },
    {
      title: '가설도로 시공',
      description: '가설도로 시공',
      equipment: '불도저, 굴착기',
      materials: '-',
    },
  ],
  '지장물 조사 및 이설 작업': [
    {
      title: '지장물 조사 굴착',
      description: '전주 및 지중 전력구, 가스관 상하수도관 조사를 위해 굴착',
      equipment: '굴착기',
      materials: '-',
    },
    {
      title: '지장물 보호, 보강',
      description: '전주 및 지중 전력구, 가스관 상하수도관 보호 및 보강',
      equipment: '-',
      materials: '-',
    },
    {
      title: '지장물 이설',
      description: '전주 및 지중 전력구, 가스관 상하수도관 이설',
      equipment: '이동식 크레인',
      materials: '-',
    },
    {
      title: '지장물 되메움',
      description: '전주 및 지중 전력구, 가스관 상하수도관 되메움',
      equipment: '-',
      materials: '-',
    },
  ],
  '제작장 설치 작업': [
    {
      title: '제작장 부지 조성',
      description: '건설현장 내 부재를 제작하기 위한 제작장 부지 조성',
      equipment: '굴착기',
      materials: '-',
    },
    {
      title: '제작장 설치',
      description: '현장 내에 제작장 설치',
      equipment: '교류아크용접기',
      materials: '-',
    },
  ],
  '슬립폼(슬라이딩폼)작업': [
    {
      title: '슬립폼 제작',
      description: '슬라이딩폼 제작',
      equipment: '이동식크레인',
      materials: '-',
    },
    {
      title: '슬립폼 인양',
      description: '슬라이딩폼 인양',
      equipment: '리프트',
      materials: '-',
    },
    {
      title: '슬립폼 해체',
      description: '슬라이딩폼 해체작업',
      equipment: '이동식크레인',
      materials: '-',
    },
  ],
  '포장 작업': [
    {
      title: '포장 장비 반입',
      description: '운반차량으로 반입된 롤러기 등을 인양로프로 인양 하역하는 작업',
      equipment: '운반차량, 롤러기, 이동식 크레인',
      materials: '없음',
    },
    {
      title: '포장시공',
      description: '도로 등에 아스팔트, 콘크리트를 포설하여 롤러기를 이용해 포장층을 형성하는 작업',
      equipment: '아스콘 버킷 롤러, 롤러기',
      materials: '아스팔트',
    },
  ],
  '포설 및 다짐 작업': [
    {
      title: '포설 및 다짐',
      description: '도로면 하부에 자갈, 토사 등 보조기층을 포설하고 다짐하는 작업',
      equipment: '덤프트럭, 굴착기',
      materials: '분진',
    },
  ],
  '수직구 작업': [
    {
      title: '수직구 보강',
      description: '지반을 수직으로 굴착하기 위해 보강하는 작업',
      equipment: '혼합기, 보링기',
      materials: '약액 (규산소다)',
    },
    {
      title: '수직구 굴착',
      description: '지반을 수직으로 굴착하는 공정',
      equipment: '인양장비, 굴착장비',
      materials: '없음',
    },
    {
      title: '수직구 토사반출',
      description: '굴착한 토사를 반출하는 작업',
      equipment: '인양장비, 덤프트럭',
      materials: '없음',
    },
    {
      title: '수직구 흙막이 지보공 시공',
      description: '수직구에 흙막이 지보공을 시공하는 작업',
      equipment: '인양장비',
      materials: '없음',
    },
  ],
  '갱구부 작업': [
    {
      title: '벌목 및 표토제거',
      description: '터널 굴진 전에 벌목 및 표토를 제거하는 작업',
      equipment: '기계톱, 굴착기, 덤프트럭',
      materials: '-',
    },
    {
      title: '갱구부 보강',
      description: '터널 굴진 전에 지반이 연약한 갱 입구를 보강하는 작업',
      equipment: '그라우팅 혼합기, 천공기, 달비계',
      materials: '-',
    },
  ],
  '터널굴착 작업': [
    {
      title: '천공',
      description: '점보드릴을 이용하여 장약을 넣을 수 있도록 천공',
      equipment: '점보드릴, 양수기',
      materials: '-',
    },
    {
      title: '장약',
      description: '장약을 반입하여 결선하는 작업',
      equipment: '작업대차',
      materials: '화약류',
    },
    {
      title: '발파',
      description: '결선완료된 장약을 전기를 이용하여 점화',
      equipment: '발파기',
      materials: '-',
    },
    {
      title: '버럭처리',
      description: '발파 후 발파된 버럭을 적재하고 갱 밖으로 반출',
      equipment: '파워쇼벨, 로우더, 운반차량',
      materials: '-',
    },
  ],
  '터널보강 작업': [
    {
      title: '강지보',
      description: '터널 지보재로 사용되는 강지보 작업',
      equipment: '작업대차, 공구류 등',
      materials: '-',
    },
    {
      title: '숏크리트',
      description: '암반의 이완을 방지하고, 요철부를 채워 응력집중을 방지, 아치를 형성하여 전단저항력을 증대시키는 작업',
      equipment: '숏크리트 타설기, 레미콘 차량, 굴착장비 등',
      materials: '숏크리트',
    },
    {
      title: '락볼트',
      description: '이완된 암반 표면을 천공하여 깊은 곳의 경암까지 bolt로 고정시켜 암반의 탈락을 방지하고 전단저항력을 크게 하는 작업',
      equipment: '천공장비, 작업대차, 공구류 등',
      materials: '-',
    },
    {
      title: '특수보강',
      description: '구조물의 노후부를 보수하는 작업',
      equipment: '천공장비, 작업대차, 공구류, 그라우팅 장비 등',
      materials: '그라우팅 약액',
    },
  ],
  '터널방수 작업': [
    {
      title: '터널방수작업',
      description: '방수시트를 터널면에 설치하여 터널면에 방수층을 형성시켜 침투수를 배수구로 유도시키는 작업',
      equipment: '고소작업대, 열풍용접기',
      materials: '-',
    },
  ],
  '터널 배수 작업': [
    {
      title: '터널 배수 작업',
      description: '터널의 근로자 통행 및 장비의 원활한 이동을 위하여 배수를 통해 지반의 연약화를 방지하고 작업능률을 향상하기 위하여 건조한 상태로 배수 관리하는 작업',
      equipment: '양수기',
      materials: '-',
    },
  ],
  '특수터널 작업': [
    {
      title: '특수터널(TBM)공법',
      description: '암반을 거대한 커터 헤드로 깎아, 깎은 바위를 후방에 배출하면서 파 가는 산악 터널 전단면 굴삭 공법',
      equipment: 'TBM머신, 이동식 크레인',
      materials: '없음',
    },
    {
      title: '특수터널(SHIELD) 공법',
      description: 'SHIELD라는 강재원통형의 기계를 수직 작업구내에 투입시켜 CUTTER HEAD를 회전시키면서 지반을 굴착하고 막장면은 각종 보조공법(압기 약액주입)으로 막장면의 붕괴를 방지하면서 실드기계 후방부에 지보공을 설치하는 것을 반복해가면서 TUNNEL을 굴착하는 공법',
      equipment: 'SHIELD머신, 이동식크레인, 세그먼트',
      materials: '-',
    },
  ],
  '가체절(물막이)작업': [
    {
      title: '가체절(물막이) 장비반입',
      description: '물막이 작업을 하기 위해 장비를 반입하는 작업',
      equipment: '덤프트럭, 항타기, 굴착기 등',
      materials: '-',
    },
    {
      title: '가체절(물막이) 흙막이 시공',
      description: '콘크리트를 타설하기 위해 하천 등의 흐름을 막는 작업',
      equipment: '예인선, 바지선, 덤프트럭,항타기 등',
      materials: '-',
    },
  ],
  '그라우팅 작업': [
    {
      title: '그라우팅 장비 및 자재반입',
      description: '그라우팅 작업을 하기 위해 장비 및 자재를 반입하는 작업',
      equipment: '운반차량, 천공장비, 인양장비 등',
      materials: '-',
    },
    {
      title: '그라우팅 천공 및 시공',
      description: '지반에 주입재, 침투대를 주입하는 작업',
      equipment: 'Rod, 천공기 등',
      materials: '그라우팅 약액',
    },
  ],
  '작업환경': [
    {
      title: '조명',
      description: '어두운 장소 등에서 작업을 원활히 할 수 있도록 밝은 빛을 내는 작업',
      equipment: '조명설비',
      materials: '-',
    },
    {
      title: '환기',
      description: '오염된 실내 공기를 옥외의 깨끗한 공기와 교환하거나 오염을 희석시키는 작업',
      equipment: '환기시설',
      materials: '분진, 유해가스',
    },
    {
      title: '분진',
      description: '물체의 파쇄, 선별, 그 밖의 기계적 처리 또는 퇴적에 수반하여 발생하거나 비산하는 물질',
      equipment: '에어건, 환기장치',
      materials: '분진',
    },
    {
      title: '배수',
      description: '건물 내에 공급된 물을 여러 가지 목적에 따라 사용하고 그 결과 생기는 물을 신속히 외부로 배출하는 작업',
      equipment: '양수기, 집수정',
      materials: '-',
    },
  ],
  '안전가시설 작업': [
    {
      title: '개구부',
      description: '건축물 공사시 재해예방을 위하여 설치하는 안전가시설 중 개구부 가설공사',
      equipment: '개구부 덮개, 가설기자재 등',
      materials: '-',
    },
    {
      title: '작업발판',
      description: '건축물 공사시 재해예방을 위하여 설치하는 안전가시설 중 작업발판 가설공사',
      equipment: '작업발판, 가설기자재 등',
      materials: '-',
    },
    {
      title: '비계',
      description: '건축물 공사시 재해예방을 위하여 설치하는 안전가시설 중 비계 가설공사',
      equipment: '비계, 가설기자재 등',
      materials: '-',
    },
    {
      title: '가설통로 또는 가설계단',
      description: '건축물 공사시 재해예방을 위하여 설치하는 안전가시설 중 가설통로 또는 가설계단 가설공사',
      equipment: '가설기자재 등',
      materials: '-',
    },
  ],
  '가설전기 작업': [
    {
      title: '분전반',
      description: '가설전기 작업 시 분전반을 설치하는 작업',
      equipment: '분전함, 누전차단기 등',
      materials: '-',
    },
    {
      title: '이동식전기기계기구',
      description: '가설전기 작업 시 이동식 전기기계기구에 대한 방호조치를 하는 작업',
      equipment: '이동식전기기계기구',
      materials: '-',
    },
  ],
  '양중기 작업': [
    {
      title: '타워크레인',
      description: '화물 등을 수평, 수직으로 인양하는 타워크레인을 이용한 작업',
      equipment: '타워크레인',
      materials: '-',
    },
    {
      title: '리프트',
      description: '화물 등을 운반하는 리프트를 이용한 작업',
      equipment: '리프트',
      materials: '-',
    },
    {
      title: '곤돌라',
      description: '화물 등을 운반 및 고소작업을 하는 곤돌라를 이용한 작업',
      equipment: '곤돌라',
      materials: '-',
    },
    {
      title: '윈치',
      description: '도르래를 이용하여 중량물을 인양하는 윈치를 이용한 작업',
      equipment: '윈치',
      materials: '-',
    },
  ],
  '위험기계기구 작업': [
    {
      title: '목재 가공용 둥근톱',
      description: '건축물 공사 시 자재가공을 위한 목재가 공용 둥근톱을 이용한 작업',
      equipment: '목재가공용둥근톱',
      materials: '-',
    },
    {
      title: '연삭기',
      description: '건축물 공사 시 자재가공을 위한 연삭기를 이용한 작업',
      equipment: '연삭기',
      materials: '-',
    },
    {
      title: '공기압축기',
      description: '건축물 공사 시 자재가공을 위한 공기압축기를 이용한 작업',
      equipment: '공기압축기',
      materials: '-',
    },
    {
      title: '철근절단기 및 절곡기',
      description: '건축물 공사 시 자재가공을 위한 철근절단기 및 절곡기를 이용한 작업',
      equipment: '철근절단기 및 절곡기',
      materials: '-',
    },
    {
      title: '이동식 발전기',
      description: '건축물 공사 시 자재가공을 위한 이동식 발전기를 이용한 작업',
      equipment: '이동식 발전기',
      materials: '-',
    },
    {
      title: '그라우팅장비',
      description: '건축물 등 공사 시 그라우팅장비를 이용한 작업',
      equipment: '그라우팅장비',
      materials: '-',
    },
    {
      title: '몰탈 믹서기',
      description: '건축물 등 공사 시 몰탈 믹서기 장비를 이용한 작업',
      equipment: '몰탈 믹서기',
      materials: '-',
    },
    {
      title: '열풍기',
      description: '건축물 등 공사 시 열풍기를 이용한 작업',
      equipment: '열풍기',
      materials: '-',
    },
  ],
};
