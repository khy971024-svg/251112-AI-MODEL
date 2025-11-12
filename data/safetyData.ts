import type { ProcessAnalysisData } from '../types';

export const safetyData: ProcessAnalysisData = {
  '기초파일 작업': {
    processAnalysis: [
      {
        stepTitle: '기초파일 자재, 장비반입, 운반, 보관',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '지게차의 기계장치 연결부 파단에 의한 인양 중 파일 낙하', improvement: '볼트․너트 조임 여부 확인', regulation: '산업안전보건기준에 관한 규칙 제97조(볼트·너트의 풀림 방지)', regulationKey: 'SR_97' },
              { hazard: '지게차 운전원 파일 하역 중 파일이 흔들려 낙하', improvement: '적합한 헤드가드 설치', regulation: '산업안전보건기준에 관한 규칙 제180조(헤드가드)', regulationKey: 'SR_180' },
            ],
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '작업 중 안전모, 안전화 등 개인보호구 미착용 및 작업 중 파일 등에 신체 부위 접촉', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
              { hazard: '연약지반 등 지반이 불량하여 파일이 굴러 넘어짐', improvement: '1. 지반 상태 사전 확인 및 적합한 지반 기반 위에 적재\n2. 불안정한 높이로 적재 금지\n3. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393'},
              { hazard: '지게차 운전원의 조작 미숙으로 충돌, 협착 (무자격운전 위험)', improvement: '1. 운전원 자격 유무 확인\n2. 작업 전 특별교육 실시', regulation: '-', regulationKey: undefined },
              { hazard: '지게차 사용 시 유도자 미배치로 주변 근로자 충돌, 협착', improvement: '1. 작업구역 출입금지\n2. 작업지휘자 또는 유도자의 유도에 따라 작업', regulation: '산업안전보건기준에 관한 규칙 제172조(접촉의 방지)', regulationKey: 'SR_172' },
            ],
          },
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
             safetyItems: [
              { hazard: '지게차 후면에 접근금지 시설이 미설치되어 후진 중 협착, 충돌', improvement: '1. 작업구역 출입금지\n2. 작업지휘자 또는 유도자의 유도에 따라 작업\n3. 경보음, 경광등, 후사경 등 안전장치 부착 및 작동', regulation: '산업안전보건기준에 관한 규칙 제179조(전조등 등의 설치)', regulationKey: 'SR_179' },
              { hazard: '파일 적재용 받침목이 부러지면서 파일이 굴러 협착', improvement: '관리감독자 점검 및 이상 조치', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해위험 방지 업무 등)', regulationKey: 'SR_35' },
              { hazard: '파일 과적재로 인한 붕괴 및 파일이 굴러 넘어져 협착', improvement: '1. 지반 상태 사전 확인 및 적합한 지반 기반 위에 적재\n2. 불안정한 높이로 적재 금지\n3. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '적재된 파일의 구름방지용 쐐기 미설치로 파일이 굴러 넘어져 협착', improvement: '구름멈춤대, 쐐기 등을 이용하여 중량물의 동요나 이동 조절', regulation: '산업안전보건기준에 관한 규칙 제386조(중량물의 구름 위험방지)', regulationKey: 'SR_386' },
            ],
          },
          {
            categoryTitle: '공간 및 이동통로',
            safetyItems: [
              { hazard: '작업 중 주변에 출입금지 미조치로 지게차 및 파일에 협착, 충돌', improvement: '1. 출입금지 구역 관리\n2. 안전지주 또는 안전블록 사용', regulation: '산업안전보건기준에 관한 규칙 제20조(출입의 금지 등)', regulationKey: 'SR_20' },
            ]
          }
        ],
      },
      {
        stepTitle: '기초파일 천공',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '천공기 운전원 조작 미숙으로 전도, 협착', improvement: '1. 운전원 자격 유무 확인\n2. 작업 전 특별교육 실시', regulation: '-', regulationKey: undefined },
              { hazard: '천공기 스크류 부위 위험지역 미설정으로 협착, 충돌', improvement: '근로자 출입제한', regulation: '산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_200' },
              { hazard: '항타기, 천공기, 굴착기 운행 중 작업자 충돌, 협착', improvement: '1. 근로자 출입제한\n2. 유도자 배치', regulation: '산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_200' },
              { hazard: '천공기 리더에 연결된 와이어 파단으로 리더부 전도로 협착', improvement: '1. 본체 연결부의 풀림 또는 손상의 유무\n2. 권상용 와이어로프·드럼 및 도르래의 부착상태의 이상 유무\n3. 권상장치의 브레이크 및 쐐기장치 기능의 이상 유무\n4. 권상기의 설치상태의 이상 유무\n5. 리더(leader)의 버팀의 방법 및 고정 상태의 이상 유무\n6. 본체 ‧ 부속장치 및 부속품의 강도가 적합한지 여부\n7. 본체 ‧ 부속장치 및 부속품에 심한 손상 ‧ 마모 ‧ 변형 또는 부식이 있는지 여부', regulation: '산업안전보건기준에 관한 규칙 제207조(조립 ‧ 해체 시 점검사항)', regulationKey: 'SR_207'},
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
                { hazard: '천공기 붐대와 리더의 연결부의 용접부위 탈락으로 리더 낙하', improvement: '1. 본체 연결부의 풀림 또는 손상의 유무\n2. 권상용 와이어로프·드럼 및 도르래의 부착상태의 이상 유무\n3. 권상장치의 브레이크 및 쐐기장치 기능의 이상 유무\n4. 권상기의 설치상태의 이상 유무\n5. 리더(leader)의 버팀의 방법 및 고정 상태의 이상 유무\n6. 본체 ‧ 부속장치 및 부속품의 강도가 적합한지 여부\n7. 본체 ‧ 부속장치 및 부속품에 심한 손상 ‧ 마모 ‧ 변형 또는 부식이 있는지 여부', regulation: '산업안전보건기준에 관한 규칙 제207조(조립 ‧ 해체 시 점검사항)', regulationKey: 'SR_207' },
                { hazard: '천공기 하부 지반 침하로 천공 장비 전도', improvement: '1. 유도자 배치\n2. 지반의 부동침하 방지\n3. 갓길의 붕괴 방지\n4. 천공기 이동 시 철판 사용', regulation: '산업안전보건기준에 관한 규칙 제199조(전도 등의 방지)', regulationKey: 'SR_199' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
                { hazard: '천공기 후면 또는 본체 회전 중 후면부 충돌, 협착', improvement: '1. 근로자 출입제한\n2. 유도자 배치', regulation: '산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_200'},
                { hazard: '천공기 스크류 잔토에 하부 작업자 충돌 (스크류의 잔토 낙하로 작업자 충격)', improvement: '1. 천공기 스크류의 잔토 제거 (장비 자체 진동으로 제거)\n2. 잔토 제거 시 하부 근로자 출입통제', regulation: '-', regulationKey: undefined}
            ]
          },
          {
            categoryTitle: '주변 근로자',
            safetyItems: [
                { hazard: '신호수, 작업자 장비 작업 중 충돌로 머리, 발 등 신체 접촉', improvement: '1. 보호구(안전모, 안전화 등) 지급 착용 및 신호용 호각, 신호봉 지급\n2. 신호수 특별교육 시행', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32'},
            ]
          }
        ]
      },
       {
        stepTitle: '기초파일 항타',
        categories: [
           {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
                { hazard: '항타 작업 중 아웃트리거 미설치에 의한 전도 및 협착', improvement: '1. 연약지반 설치 시 깔판·깔목 등을 사용\n2. 지내력 확인 후 부족 시 치환 및 보강\n3. 말뚝 또는 쐐기 등을 사용하여 아웃 트리거 ‧ 받침 등 지지구조물 고정\n4. 레일 클램프(rail clamp) 및 쐐기 등으로 고정\n5. 상단 부분은 버팀대 ‧ 버팀줄로 고정, 하단 부분은 견고한 버팀 ‧ 말뚝 또는 철골 등으로 고정', regulation: '산업안전보건기준에 관한 규칙 제209조(무너짐의 방지)', regulationKey: 'SR_209' },
                { hazard: '항타기 붐대와 리더의 연결부 탈락에 의한 붐대 및 리더 전도', improvement: '1. 본체 연결부의 풀림 또는 손상의 유무\n2. 권상용 와이어로프·드럼 및 도르래의 부착상태의 이상 유무\n3. 권상장치의 브레이크 및 쐐기장치 기능의 이상 유무\n4. 권상기의 설치상태의 이상 유무\n5. 리더(leader)의 버팀의 방법 및 고정 상태의 이상 유무\n6. 본체 ‧ 부속장치 및 부속품의 강도가 적합한지 여부\n7. 본체 ‧ 부속장치 및 부속품에 심한 손상 ‧ 마모 ‧ 변형 또는 부식이 있는지 여부', regulation: '산업안전보건기준에 관한 규칙 제207조(조립 ‧ 해체 시 점검사항)', regulationKey: 'SR_207' },
                { hazard: '항타 작업 중 항타기 붐대가 부러지면서 항타기 리더 전도', improvement: '1. 본체 연결부의 풀림 또는 손상의 유무\n2. 권상용 와이어로프·드럼 및 도르래의 부착상태의 이상 유무\n3. 권상장치의 브레이크 및 쐐기장치 기능의 이상 유무\n4. 권상기의 설치상태의 이상 유무\n5. 리더(leader)의 버팀의 방법 및 고정 상태의 이상 유무\n6. 본체 ‧ 부속장치 및 부속품의 강도가 적합한지 여부\n7. 본체 ‧ 부속장치 및 부속품에 심한 손상 ‧ 마모 ‧ 변형 또는 부식이 있는지 여부', regulation: '산업안전보건기준에 관한 규칙 제207조(조립 ‧ 해체 시 점검사항)', regulationKey: 'SR_207'},
                { hazard: '해머를 인상시켜 놓고 하부에서 점검 중 해머 낙하', improvement: '1. 해머를 인상시켜 놓고 해머 하부에서 작업금지\n2. 해머를 이동시키고 파일 상태 점검실시', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '항타기 운행 또는 파일 항타 중 지반 침하에 의한 장비 전도', improvement: '1. 유도자 배치\n2. 지반의 부동침하 방지\n3. 갓길의 붕괴 방지\n4. 도로 폭의 유지', regulation: '산업안전보건기준에 관한 규칙 제199조(전도 등의 방지)', regulationKey: 'SR_199'},
              { hazard: '항타기 작업 유도자 미배치로 주변 작업자 파일 및 항타 장비에 충돌, 협착', improvement: '1. 근로자 출입제한\n2. 신호수 및 유도자 배치', regulation: '산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_200'},
              { hazard: '항타기 회전 중 후면부에 작업자 충돌, 협착', improvement: '1. 근로자 출입제한\n2. 유도자 배치', regulation: '산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_200'},
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '근로자가 안전모 등 개인보호구 미착용에 의한 충돌, 추락', improvement: '1. 보호구(안전모, 안전화 등) 지급 \n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32'},
              { hazard: '항타기 해머 수리 작업 시 추락', improvement: '1. 높이 2m 이상 안전대 부착설비 설치\n2. 안전대 및 부속설비 이상 유무 작업 전 점검\n3. 리더 상부 이동 시 추락방지 조치', regulation: '산업안전보건기준에 관한 규칙 제44조(안전대의 부착설비 등)', regulationKey: 'SR_44' },
            ]
          },
          {
            categoryTitle: '고체(분진)',
            safetyItems: [
                { hazard: '파일 항타 중 파일 파괴에 의한 파일 파편 비산', improvement: '1. 근로자 출입제한\n2. 유도자 배치\n3. 보호구(안전모, 보안경 등) 지급\n4. 보호구(안전모, 보안경 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제200조(접촉 방지)\n산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_200\nSR_32'},
            ]
          }
        ]
      },
      {
        stepTitle: '기초파일 두부정리',
        categories: [
           {
            categoryTitle: '위험한 표면(절단, 베임, 긁힘)',
            safetyItems: [
                { hazard: '작업자 이동 중 파일커터부 상부에 넘어져 철근에 찔림', improvement: '돌출된 철근에 찔림 방지 시설 설치 (캡 설치)', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
                { hazard: '파일 커터장비 붐대 연결부 파손에 의한 붐대의 낙하', improvement: '1. 본체 연결부의 풀림 또는 손상의 유무\n2. 붐 연결 부위 누유 여부 사전 점검 및 유압 장치 정상작동 여부 점검, 조치', regulation: '산업안전보건기준에 관한 규칙 제207조(조립 ‧ 해체 시 점검사항)', regulationKey: 'SR_207' },
                { hazard: '장비 이동 및 작업 중 지반 침하로 장비 전도', improvement: '1. 유도자 배치\n2. 지반의 부동침하 방지\n3. 갓길의 붕괴 방지\n4. 도로 폭의 유지', regulation: '산업안전보건기준에 관한 규칙 제199조(전도 등의 방지)', regulationKey: 'SR_199' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
                { hazard: '파일 커팅 작업 중 운전미숙에 의해 주변 근로자 충돌', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)', regulationKey: 'SR_89'},
                { hazard: '작업 중 근로자의 머리 등 신체부위가 파일, 장비 등에 부딪힘', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32'},
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
                { hazard: '작업장소 주변 웅덩이 또는 굴착 단부로 추락', improvement: '1. 출입금지 구역 관리\n2. 안전지주 또는 안전블록 사용\n3. 보호구(안전모, 보안경 등) 지급\n4. 보호구(안전모, 보안경 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제20조(출입의 금지 등)\n산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_20\nSR_32'},
            ]
          },
          {
            categoryTitle: '고체(분진)',
            safetyItems: [
                { hazard: '파일 커터장비로 콘크리트 파일커팅 작업 중 파일 파편 비산', improvement: '1. 파일 커터 장비 헤드커버 설치(철망 등 비래물에 의한 방호조치)\n2. 보호구(안전모, 안전화, 보안경, 마스크) 지급 \n3. 보호구(안전모, 안전화, 보안경, 마스크) 착용 ', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32'},
            ]
          },
          {
            categoryTitle: '주변 근로자',
            safetyItems: [
                { hazard: '파일 커터장비 운행, 회전 중 인근 근로자와 충돌, 협착', improvement: '1. 근로자 출입제한\n2. 유도자 배치', regulation: '산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_200'},
            ]
          }
        ]
      },
    ]
  },
  '굴착작업': {
    processAnalysis: [
      {
        stepTitle: '굴착 장비반입',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '굴착기 운전원의 운전미숙으로 전도, 충돌', improvement: '1. 운전원 자격 유무 확인\n2. 작업 전 특별교육 실시', regulation: '-', regulationKey: undefined },
              { hazard: '굴착기 등 장비를 장비반입 트럭에서 하역 시 장비 전도', improvement: '1. 평탄하고 견고한 장소에서 작업\n2. 경사로에서 하역 발판 사용 시 견고하게 설치', regulation: '산업안전보건기준에 관한 규칙 제201조(차량계 건설기계의 이송)', regulationKey: 'SR_201' },
              { hazard: '바퀴 하부 구름방지용 쐐기 미설치로 전도', improvement: '구름멈춤대, 쐐기 등을 이용하여 중량물의 동요나 이동 조절', regulation: '산업안전보건기준에 관한 규칙 제386조(중량물의 구름 위험방지)', regulationKey: 'SR_386' },
              { hazard: '장비반입 시 부속품 낙하, 전도, 연결부 탈락', improvement: '1. 평탄하고 견고한 장소에서 작업\n2. 발판 사용 시 견고하게 설치\n3. 자루·가설대 사용 시 충분한 폭 및 강도와 적당한 경사 확보\n4. 볼트ㆍ너트가 적정하게 조여져 있는지를 수시로 확인', regulation: '산업안전보건기준에 관한 규칙 제201조(차량계 건설기계의 이송)\n산업안전보건기준에 관한 규칙 제97조(볼트·너트의 풀림 방지)', regulationKey: 'SR_201\nSR_97' },
              { hazard: '장비반입 트럭에 설치된 경사로 탈락에 의해 하역 중 장비 넘어짐', improvement: '1. 평탄하고 견고한 장소에서 작업\n2. 경사로에서 하역 발판 사용 시 견고하게 설치', regulation: '산업안전보건기준에 관한 규칙 제201조(차량계 건설기계의 이송)', regulationKey: 'SR_201' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '하역 작업 근로자가 작업 방법을 숙지 못하여 무리한 작업 진행 중 전도', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)', regulationKey: 'SR_89' },
            ]
          }
        ]
      },
      {
        stepTitle: '굴착',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '근로자가 안전모 등 개인보호구 미착용에 의한 충돌, 추락', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
              { hazard: '굴착기 버킷이 연결부에서 탈락되면서 낙하', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정\n4. 버킷 연결핀 장착', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)\n산업안전보건기준에 관한 규칙 제97조(볼트·너트의 풀림 방지)', regulationKey: 'SR_89\nSR_97' },
              { hazard: '굴착기 회전 중 후면부에 충돌', improvement: '1. 근로자 출입제한\n2. 유도자 배치', regulation: '산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_200' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '법면, 토질이나 지층 상태 점검 소홀에 따른 붕괴', improvement: '관리감독자 작업 시작 전 작업장소 및 주변의 부석·균열의 유무, 함수·용수 및 동결상태 변화 점검', regulation: '산업안전보건기준에 관한 규칙 제339조(굴착면의 붕괴 등에 의한 위험방지)', regulationKey: 'SR_339' },
              { hazard: '굴착법면의 굴착구배 미준수에 의해 법면 붕괴', improvement: '굴착면의 기울기 준수', regulation: '산업안전보건기준에 관한 규칙 제338조(굴착작업 사전조사 등)', regulationKey: 'SR_338' },
              { hazard: '과굴착에 의한 법면 붕괴', improvement: '굴착면의 기울기 준수', regulation: '산업안전보건기준에 관한 규칙 제338조(굴착작업 사전조사 등)', regulationKey: 'SR_338' },
              { hazard: '굴착기 운전원의 조작미숙으로 작업 중 근로자와 충돌', improvement: '운전원 자격 유무 확인', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '흙막이 상부 지상에서 작업 시 굴착면 단부로 추락', improvement: '1. 작업발판 설치\n2. 안전난간대 설치 등 추락방지 조치 (근로자 안전대 착용)\n3. 높이 2m 이상 안전대 부착설비 설치\n4. 안전대 및 부속설비 이상 유무 작업 전 점검', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)\n산업안전보건기준에 관한 규칙 제44조(안전대의 부착설비 등)', regulationKey: 'SR_42\nSR_44' },
            ]
          }
        ]
      },
      {
        stepTitle: '굴착 토사반출',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '근로자가 안전모, 안전화 등 개인보호구 미착용하여 충돌, 낙하', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
              { hazard: '버킷과 운반 트럭에 토사 과적재에 의한 부석 등 낙하', improvement: '1. 편하중 적재 금지\n2. 운전자 시야 확보\n3. 최대적재량 초과 금지\n4. 근로자 출입제한\n5. 유도자 배치\n6. 굴착기 후진 운행 금지', regulation: '산업안전보건기준에 관한 규칙 제173조(화물적재 시의 조치)\n산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_173\nSR_200' },
              { hazard: '굴착기 버킷 연결부 탈락에 의한 버킷 낙하', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정\n4. 버킷수리 시 안전블럭 등 사용\n5. 버킷 연결핀 장착', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)\n산업안전보건기준에 관한 규칙 제97조(볼트·너트의 풀림 방지)', regulationKey: 'SR_89\nSR_97' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '토사 반출시 주변 법면 붕괴', improvement: '굴착면의 기울기 준수', regulation: '산업안전보건기준에 관한 규칙 제338조(굴착작업 사전조사 등)', regulationKey: 'SR_338' },
              { hazard: '굴착기 운전원, 운전미숙에 의한 작업 중 근로자와 충돌', improvement: '1. 운전원 자격 유무 확인\n2. 작업 전 특별교육 실시', regulation: '-', regulationKey: undefined },
              { hazard: '굴착기 회전, 운행 중 후면부에 근로자 충돌, 협착', improvement: '1. 근로자 출입제한\n2. 유도자 배치\n3. 굴착기 후진 운행 금지', regulation: '산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_200' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '근로자가 무리하게 운반트럭 상부에 올라가다 추락', improvement: '관리감독자 작업 지시', regulation: '산업안전보건기준에 관한 규칙 제172조(접촉의 방지)', regulationKey: 'SR_172' },
              { hazard: '굴착단부 주변에서 작업 중 단부로 추락', improvement: '1. 작업발판 설치\n2. 단부 안전난간대 등 추락 방지 (근로자 안전대 착용)\n3. 높이 2m 이상 안전대 부착설비 설치\n4. 안전대 및 부속설비 이상 유무 작업 전 점검', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)\n산업안전보건기준에 관한 규칙 제44조(안전대의 부착설비 등)', regulationKey: 'SR_42\nSR_44' },
            ]
          },
          {
            categoryTitle: '감전 (안전전압초과)',
            safetyItems: [
              { hazard: '세륜시설 조작 중 감전', improvement: '1. 감전방지용 누전차단기 설치\n2. 이중절연구조 및 접지\n3. 전담 관리자 지정 및 배치', regulation: '산업안전보건기준에 관한 규칙 제304조(누전차단기에 의한 감전방지)', regulationKey: 'SR_304' },
            ]
          }
        ]
      }
    ]
  },
  '발파작업': {
    processAnalysis: [
      {
        stepTitle: '발파 천공',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '천공 작업 중 천공 장비에 근로자 협착', improvement: '작업지휘자 지정, 작업지휘', regulation: '산업안전보건기준에 관한 규칙 제39조(작업지휘자의 지정)', regulationKey: 'SR_39' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '천공기 기계장치 연결부 탈락에 의한 기계장치 낙하', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정\n4. 볼트ㆍ너트가 적정하게 조여져 있는지를 수시로 확인', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)\n산업안전보건기준에 관한 규칙 제97조(볼트·너트의 풀림 방지)', regulationKey: 'SR_89\nSR_97' },
              { hazard: '천공기 리더의 유압장치 고장에 의한 리더의 낙하', improvement: '안전지주 또는 안전블록 사용', regulation: '산업안전보건기준에 관한 규칙 제205조(붐 등의 강하에 의한 위험방지)', regulationKey: 'SR_205' },
              { hazard: '천공 작업장소에 지반 붕괴, 토석 낙하', improvement: '1. 낙하물 방지망\n2. 출입금지 구역 설정\n3. 보호구 착용\n4. 방호선반 설치', regulation: '산업안전보건기준에 관한 규칙 제14조(낙하물에 의한 위험의 방지)', regulationKey: 'SR_14' },
              { hazard: '암사면 굴착구배 미준수에 의한 붕괴', improvement: '굴착면의 기울기 준수', regulation: '산업안전보건기준에 관한 규칙 제338조(굴착작업 사전조사 등)', regulationKey: 'SR_338' },
              { hazard: '작업 시작 전 작업장소 및 그 주변의 부석 균열의 유무, 하수·용수 및 동결상태의 변화 등에 대한 위험', improvement: '관리감독자 작업 시작 전 작업장소 및 주변의 부석·균열의 유무, 함수·용수 및 동결상태 변화 점검', regulation: '산업안전보건기준에 관한 규칙 제339조(굴착면의 붕괴 등에 의한 위험방지)', regulationKey: 'SR_339' },
              { hazard: '작업 전 부석, 동결 유무 미파악에 의한 낙석, 붕괴', improvement: '관리감독자 작업 시작 전 작업장소 및 주변의 부석·균열의 유무, 함수·용수 및 동결상태 변화 점검', regulation: '산업안전보건기준에 관한 규칙 제339조(굴착면의 붕괴 등에 의한 위험방지)', regulationKey: 'SR_339' },
              { hazard: '노면 불규칙에 의한 천공기 전도', improvement: '1. 유도자 배치\n2. 지반의 부동침하 방지\n3. 갓길의 붕괴 방지\n4. 도로 폭의 유지\n5. 아웃트리거 설치', regulation: '산업안전보건기준에 관한 규칙 제199조(전도 등의 방지)', regulationKey: 'SR_199' },
              { hazard: '암석 낙하 시 안전모 미착용으로 인해 재해 발생', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '천공 작업 중 암사면 단부로 추락', improvement: '1. 작업 발판 설치\n2. 안전방망 설치(근로자 안전대 착용)\n3. 단부 안전 난간대 설치', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          }
        ]
      },
      {
        stepTitle: '발파 장약',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '발파된 비산석에 의한 낙하, 비래', improvement: '부석의 제거', regulation: '산업안전보건기준에 관한 규칙 제351조(낙반 등에 의한 위험의 방지)', regulationKey: 'SR_351' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '개인보호구 미착용에 의해 발파지반 단부로 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
              { hazard: '주변 암사면 또는 암 발파 단부에 낙반, 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          },
          {
            categoryTitle: '감전(안전전압 초과)',
            safetyItems: [
              { hazard: '장약 작업 중 전기기계 ‧ 기구 등에 의한 누설 전류 발생', improvement: '작업 전 전기기계 ‧ 기구 등에 의한 누설여부를 측정하고 사용', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '화재 / 폭발위험',
            safetyItems: [
              { hazard: '화약, 폭약 주위에서 흡연 중 폭발', improvement: '1. 화약, 폭약 주위에서 흡연 금지\n2. 화기류 별도 보관', regulation: '산업안전보건기준에 관한 규칙 제348조(발파의 작업기준)', regulationKey: 'SR_348' },
              { hazard: '부적합한 장전구의 사용으로 장약 작업 시 폭발', improvement: '장전구는 마찰ㆍ충격ㆍ정전기 등에 의한 폭발의 위험이 없는 안전한 것을 사용', regulation: '산업안전보건기준에 관한 규칙 제348조(발파의 작업기준)', regulationKey: 'SR_348' },
              { hazard: '발파기 사용 시 정전기 발생으로 인한 폭발', improvement: '1. 발파기 접지\n2. 도전성 재료 사용\n3. 가습 및 점화원이 될 우려가 없는 제전 장치 사용\n※ 물로 발파공을 막거나 갱도발파의 경우는 제외', regulation: '산업안전보건기준에 관한 규칙 제325조(정전기로 인한 화재 폭발 등 방지)', regulationKey: 'SR_325' },
              { hazard: '당일 사용하고 남은 잔류 화약관리 소홀에 의한 폭발', improvement: '화약고 보관', regulation: '-', regulationKey: undefined },
              { hazard: '장약 현장에서 뇌관류의 보관, 취급 소홀에 의한 폭발', improvement: '1. 발파작업 금지사항 준수\n2. 제작장에 소화기 등 비치\n3. 소화설비 설치', regulation: '산업안전보건기준에 관한 규칙 제348조(발파의 작업기준)', regulationKey: 'SR_348' },
              { hazard: '폭약과 뇌관을 동시에 두고 작업 중 폭발', improvement: '폭약과 뇌관 동시 취급 시 주의', regulation: '산업안전보건기준에 관한 규칙 제348조(발파의 작업기준)', regulationKey: 'SR_348' },
              { hazard: '발파공의 충진재료 발화성, 인화성 재료 사용 중 폭발', improvement: '발파작업 금지사항 준수', regulation: '산업안전보건기준에 관한 규칙 제348조(발파의 작업기준)', regulationKey: 'SR_348' },
            ]
          },
          {
            categoryTitle: '기후 / 고온 / 한랭',
            safetyItems: [
              { hazard: '작업 중 벼락 발생', improvement: '1. 안전한 장소로 대피\n2. 방호한 피난장소 설치', regulation: '산업안전보건기준에 관한 규칙 제349조(작업 중지 및 피난)', regulationKey: 'SR_349' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '화약류 관리 보안책임자 업무 소홀로 화약류 도난', improvement: '화약류 관리 보안책임자는 화약류 현장 도착 부터 발파 완료 시까지 현장에서 지휘, 감독', regulation: '-', regulationKey: undefined },
            ]
          }
        ]
      },
      {
        stepTitle: '발파',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '주변 경사면의 낙석에 의한 낙반', improvement: '흙막이 지보공 및 록볼트의 설치', regulation: '산업안전보건기준에 관한 규칙 제351조(낙반 등에 의한 위험의 방지)', regulationKey: 'SR_351' },
              { hazard: '발파암 비산 방호 매트 미설치 또는 불량 설치로 인한 발파석 비산', improvement: '비산 방호 매트 견고히 설치', regulation: '-', regulationKey: undefined },
              { hazard: '발파 주변 도로·인도에 발파암 낙석 우려', improvement: '1. 낙하물 방지망 설치\n2. 출입 통제', regulation: '산업안전보건기준에 관한 규칙 제14조(낙하물에 의한 위험의 방지)', regulationKey: 'SR_14' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '작업장소 주변 암사면 단부로 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)\n3. 안전대 부착설비 설치', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          },
          {
            categoryTitle: '화재 / 폭발 위험',
            safetyItems: [
              { hazard: '점화 후 화약류가 폭발하지 않은 경우, 발파 모선을 점화기에서 분리하지 않고 접근 중 폭발', improvement: '발파작업 금지사항 준수', regulation: '산업안전보건기준에 관한 규칙 제348조(발파의 작업기준)', regulationKey: 'SR_348' },
              { hazard: '전기뇌관 발파 시 저항, 도통 시험 시 폭발', improvement: '1. 발파작업 금지사항 준수\n2. 발파 관련 작업자 특별 교육 실시\n3. 담당자 지정 및 배치', regulation: '산업안전보건기준에 관한 규칙 제348조(발파의 작업기준)', regulationKey: 'SR_348' },
              { hazard: '발파 후 잔류화약 미확인에 의해 작업 중 폭발', improvement: '1. 발파작업 금지사항 준수\n2. 발파 관련 작업자 특별 교육 실시\n3. 담당자 지정 및 배치', regulation: '산업안전보건기준에 관한 규칙 제348조(발파의 작업기준)', regulationKey: 'SR_348' },
              { hazard: '작업자 임의로 발파작업 시 폭발', improvement: '화약류 관리 보안책임자는 화약류 현장 도착 부터 발파 완료 시까지 현장에서 지휘, 감독', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '공간 및 이동 통로',
            safetyItems: [
              { hazard: '발파 시 충분한 안전거리 미확보로 발파암 비산 충돌', improvement: '1. 안전한 장소로 대피\n2. 방호한 피난장소 설치\n3. 안전거리 확보 및 작업자 동선 통제', regulation: '산업안전보건기준에 관한 규칙 제349조(작업 중지 및 피난)', regulationKey: 'SR_349' },
            ]
          },
          {
            categoryTitle: '주변근로자',
            safetyItems: [
              { hazard: '발파 시 연락체계 미비에 의해 발파장소에 근로자 접근', improvement: '발파 시 연락 체계 근로자 숙지', regulation: '-', regulationKey: undefined },
              { hazard: '발파 시 근로자 대피 미실시 후 발파', improvement: '발파 시 근로자 대피 후 발파', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '안전모 미착용에 의하여 암석 낙하에 의한 재해', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '발파 암처리',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '덤프트럭에 암석을 과적하여 낙하', improvement: '1. 편하중 적재 금지\n2. 운전자 시야확보\n3. 최대적재량 초과 금지', regulation: '산업안전보건기준에 관한 규칙 제173조(화물적재 시의 조치)', regulationKey: 'SR_173' },
              { hazard: '굴착기 기계장치 연결부 탈락', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정\n4. 볼트ㆍ너트가 적정하게 조여져 있는지를 수시로 확인', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)\n산업안전보건기준에 관한 규칙 제97조(볼트·너트의 풀림 방지)', regulationKey: 'SR_89\nSR_97' },
              { hazard: '작업장소 주변에 낙반 등 위험', improvement: '1. 낙하물 방지망 설치\n2. 출입 통제\n3. 부석의 제거', regulation: '산업안전보건기준에 관한 규칙 제351조(낙반 등에 의한 위험의 방지)', regulationKey: 'SR_351' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '덤프트럭 운전자의 운전미숙에 의한 주변 근로자와 충돌', improvement: '1. 운전자 자격유무 확인\n2. 차량·근로자 동선 분리', regulation: '-', regulationKey: undefined },
              { hazard: '굴착기 후진 시 유도자 미배치로 인한 충돌', improvement: '1. 작업구역 출입금지\n2. 작업지휘자 또는 유도자 유도에 따라 작업\n3. 굴착기 후진 운행 금지 조치\n4. 신호수 배치', regulation: '산업안전보건기준에 관한 규칙 제172조(접촉의 방지)', regulationKey: 'SR_172' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '주변 경사면 단부 등으로 추락', improvement: '1. 작업 발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '굴착기 작업 중 주변 고압선 등에 의해 감전', improvement: '1. 직·간접 접촉 금지\n2. 적합한 절연용 보호구 착용\n3. 절연용 방호구 설치\n4. 활선 작업용 기구 및 장치 사용\n5. 접근 한계 거리 이내로 접근 금지', regulation: '산업안전보건기준에 관한 규칙 제321조(충전전로에서의 전기작업)', regulationKey: 'SR_321' },
            ]
          },
          {
            categoryTitle: '조명',
            safetyItems: [
              { hazard: '야간작업 시 조명 미확보로 인한 충돌', improvement: '야간작업 시 충분한 조명확보', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '공간 및 이동통로',
            safetyItems: [
              { hazard: '덤프트럭 등 운행 경로, 출입 방법 미숙지에 의한 교통재해', improvement: '1. 작업구역 출입금지\n2. 작업지휘자 또는 유도자 유도에 따라 작업', regulation: '산업안전보건기준에 관한 규칙 제172조(접촉의 방지)', regulationKey: 'SR_172' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '개인보호구 미착용에 의한 추락, 낙하', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '발파 화약고 관리',
        categories: [
          {
            categoryTitle: '기후 / 고온 / 한랭',
            safetyItems: [
              { hazard: '화약고에 우수 및 지표수의 침투로 인해 폭약류 습기 노출', improvement: '작업장 외 별도 보관', regulation: '산업안전보건기준에 관한 규칙 제16조(위험물 등의 보관)', regulationKey: 'SR_16' },
            ]
          },
          {
            categoryTitle: '화재 / 폭발 위험',
            safetyItems: [
              { hazard: '자격이 없는 관리책임자 선임에 의한 취급 부주의로 폭발', improvement: '화약류 관리 보안책임자는 화약류 현장 도착 부터 발파 완료 시까지 현장에서 지휘, 감독', regulation: '-', regulationKey: undefined },
              { hazard: '폭약, 뇌관 등 별도 분리 보관 조치 미실시에 의한 폭발', improvement: '작업장 외 별도 보관', regulation: '산업안전보건기준에 관한 규칙 제16조(위험물 등의 보관)', regulationKey: 'SR_16' },
              { hazard: '화약고 내 화재에 의한 폭발', improvement: '화기취급 금지', regulation: '산업안전보건기준에 관한 규칙 제242조(화기사용금지)', regulationKey: 'SR_242' },
              { hazard: '울타리 출입문 미설치에 의한 폭약류 취급 부주의로 폭발', improvement: '울타리 출입문 설치', regulation: '-', regulationKey: undefined },
              { hazard: '관계근로자 외의 출입 및 취급 부주의에 의한 폭발', improvement: '1. 출입금지 구역 관리\n2. 안전지주 또는 안전블록 사용', regulation: '산업안전보건기준에 관한 규칙 제20조(출입의 금지 등)', regulationKey: 'SR_20' },
              { hazard: '화약고 주변에서 화기 사용 중 폭발', improvement: '화기취급 금지', regulation: '산업안전보건기준에 관한 규칙 제242조(화기사용금지)', regulationKey: 'SR_242' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '화약고 관리책임자 미지정으로 관리 부실', improvement: '화약고 관리책임자 지정·후부터 발파 완료시까지 현장에서 지휘, 감독', regulation: '-', regulationKey: undefined },
              { hazard: '화약고 주변 울타리 미설치에 의한 관계근로자 외의 출입에 의한 폭약류 도난', improvement: '울타리 출입문 설치', regulation: '-', regulationKey: undefined },
            ]
          }
        ]
      }
    ]
  },
  '흙막이 지보공 작업': {
    processAnalysis: [
      {
        stepTitle: '자재반입',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '이동식 크레인 운전원의 조작미숙에 의한 자재의 불시 낙하', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)', regulationKey: 'SR_89' },
              { hazard: 'H-pile 등 자재 인양 시 이동식 크레인 붐이 꺾이면서 자재 낙하', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)', regulationKey: 'SR_89' },
              { hazard: '이동식 크레인 인양 작업 중 지반부 등 침하에 의한 크레인 전도', improvement: '1. 견고한 재료의 아웃트리거 하부 받침대 사용\n2. 이동식 크레인 사용 전 지반침하 여부 육안 확인', regulation: '-', regulationKey: undefined },
              { hazard: '이동식 크레인 후크에서 와이어로프 탈락, 자재 낙하', improvement: '1. 이동식 크레인 해지장치 사용\n2. 장비 사용 전 점검 철저', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
              { hazard: '크레인에 과부하, 권과방지장치 미설치 및 고장으로 장비 전도', improvement: '1. 양중기 과부하장치 조정\n2. 양중기 권과방지장치 조정\n3. 양중기 비상정지장치(제동장치) 조정\n4. 양중기 기타방호장치 조정\n5. 장비 사용 전 점검 철저', regulation: '산업안전보건기준에 관한 규칙 제134조(방호장치의 조정)', regulationKey: 'SR_134' },
              { hazard: '자재인양, 하역 작업 시 아웃트리거 미사용으로 장비 전도', improvement: '1. 하중에 견딜 수 있는 아웃트리거 사용\n2. 장비 사용 시 안전담당자 지정 및 배치', regulation: '-', regulationKey: undefined },
              { hazard: '자재 받침대 파손에 의해 적재된 자재 붕괴', improvement: '하중에 견딜 수 있는 받침대 사용', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '아웃트리거 하부 받침대 탈락 또는 부러지면서 충격으로 자재 요동에 의한 근로자 충돌', improvement: '하중에 견딜 수 있는 받침대 사용', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '이동식 크레인 회전 중 크레인 후면부에 근로자 충돌', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정\n4. 회전 반경 내 근로자 출입 통제', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)', regulationKey: 'SR_89' },
              { hazard: '작업 시 신호수 미배치로 자재인양, 크레인 회전 중 근로자 충돌', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)', regulationKey: 'SR_89' },
              { hazard: 'H-beam을 1줄로 결속하여 인양 중 흔들리는 자재와 근로자 충돌', improvement: '인양 시 2줄 걸이로 견고하게 결속, 수평으로 인양', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '근로자의 개인보호구 미착용에 의해 부딪히거나 추락', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '흙막이 지보공 설치',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '흙막이 시공 시 설계도서와 상이하게 시공하여 내력 강도에 의한 붕괴', improvement: '흙막이 버팀대, H-pile 기둥 등은 설계 도서 및 시방에 따라 설치', regulation: '산업안전보건기준에 관한 규칙 제346조(조립도)', regulationKey: 'SR_346' },
              { hazard: '이동식 크레인을 흙막이 상부에 근접 거치하여 흙막이 파손', improvement: '이동식 크레인, 자재 등 중량물은 흙막이에 인접하여 적재 금지', regulation: '-', regulationKey: undefined },
              { hazard: 'H-BEAM 교차부에 볼트가 누락 시공되어 구조적 취약', improvement: '1. H-BEAM 교차부에 볼트 등을 누락 없이 견고하게 체결\n2. 흙막이 버팀대, H-pile 기둥 등은 설계 도서 및 시방에 따라 설치', regulation: '산업안전보건기준에 관한 규칙 제346조(조립도)', regulationKey: 'SR_346' },
              { hazard: '이동식 크레인 후크 해지장치 미설치에 따라 자재 인양 중 와이어로프 탈락', improvement: '이동식 크레인 후크에 해지장치 설치', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: 'H-BEAM을 1줄 걸이로 인양하다가 갑작스러운 흔들림에 근로자 충돌', improvement: '1. H-BEAM 인양 시 2줄 걸이로 견고하게 결속, 수평으로 인양\n2. 인양 작업 반경 내 근로자 출입 통제', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)\n산업안전보건기준에 관한 규칙 제20조(출입의 금지)', regulationKey: 'SR_333\nSR_20' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '관리감독자 없이 근로자 단독으로 무리하게 작업 중 추락', improvement: '1. 관리감독자 점검\n2. 관리감독자의 점검 및 이상 조치', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해ㆍ위험방지 업무 등)', regulationKey: 'SR_35' },
              { hazard: '흙막이 버팀대상에 안전대 걸이용 로프 미설치로 안전대 미체결하고 작업 중 추락', improvement: '흙막이 버팀보 상에 안전대 걸이용 로프 설치', regulation: '-', regulationKey: undefined },
              { hazard: 'H-BEAM 상에서 안전대를 로프에 체결하지 않고 용접, 볼트, 작업 중 추락', improvement: 'H-BEAM 상에서 용접, 볼트, 작업 중 안전대 걸이용 로프에 안전대 체결하고 작업', regulation: '산업안전보건기준에 관한 규칙 제44조(안전대의 부착설비 등)', regulationKey: 'SR_44' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '용접봉 홀더에 절연체 파손으로 용접작업자 감전', improvement: '한국산업표준에 적합 또는 이상의 절연내력 및 내열성을 갖춘 홀더 사용', regulation: '산업안전보건기준에 관한 규칙 제306조(교류아크용접기 등)', regulationKey: 'SR_306' },
            ]
          },
          {
            categoryTitle: '작업(조작)도구',
            safetyItems: [
              { hazard: '흙막이 버팀보 상에 적재된 자재 공구 등 낙하', improvement: '흙막이 버팀보 상에 낙하 위험성이 있는 자재, 공구 등 적재 금지', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '개인보호구 미착용 상태에서 작업 중 H-BEAM 등에 근로자 충돌', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '흙막이 지보공 해체',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '와이어로프 절단에 의한 H-BEAM 인양 중 낙하', improvement: '1. 인양 시 2줄 걸이 시행\n2. 작업자 출입 통제', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)\n산업안전보건기준에 관한 규칙 제20조(출입의 금지)', regulationKey: 'SR_333\nSR_20' },
              { hazard: '인양 중 이동식 크레인 붐이 부러지면서 자재 낙하', improvement: '1. 관리감독자 작업 시작 전 작업장소 및 주변의 부석·균열유무, 함수·용수 및 동결상태 변화 점검\n2. 크레인 사용 전 점검 철저\n3. 크레인 제원 초과 사용금지', regulation: '산업안전보건기준에 관한 규칙 제339조(굴착면의 붕괴 등에 의한 위험방지)', regulationKey: 'SR_339' },
              { hazard: '와이어로프 후크에 해지장치 미설치로 자재 인양 중 와이어로프 탈락', improvement: '1. 와이어로프를 후크에 체결 시 후크해지장치 설치하여 와이어로프 탈락방지\n2. 이동식 크레인 해지장치 사용', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
              { hazard: '해체된 자재를 불안전하게 적재하여 붕괴', improvement: '해체된 자재 적치 시 받침목은 충분한 강도를 가질 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '해체된 파일 하부의 받침대가 부러지면서 적재 파일 붕괴', improvement: '해체된 자재 적치 시 받침목은 충분한 강도를 가질 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '이동식 크레인, 자재 등을 복공판 상부에 과적재하여 흙막이 붕괴', improvement: '견고한 곳에 자재 적재', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: 'H-PIPE 적재 시 하부 받침대 불량으로 부재 전도', improvement: 'H-pile 적재 시 하부 받침대는 견고한 것으로 사용', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '이동식 크레인 운전미숙으로 자재 불시 낙하, 근로자와 충돌', improvement: '꼬임이 끊어진 섬유로프 등의 사용금지', regulation: '산업안전보건기준에 관한 규칙 제169조(꼬임이 끊어진 섬유로프 등의 사용금지)', regulationKey: 'SR_169' },
              { hazard: 'H-BEAM을 1줄 걸이로 결속하여 인양 중 갑작스러운 흔들림으로 충돌', improvement: '1. 튼튼한 기반 위에 적재\n2. 불안정한 높이로 적재 금지\n3. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '이동식 크레인 회전 중 후면부에 근로자 충돌', improvement: 'H-pile 적재 시 하부 받침대는 견고한 것으로 사용', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '폭풍이 불어 인양 중이던 자재가 근로자 충돌', improvement: '1. 폭풍이 예상되는 경우 특별히 장치 점검\n2. 인양 작업 주변 근로자 통제', regulation: '산업안전보건기준에 관한 규칙 제20조(출입의 금지)', regulationKey: 'SR_20' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: 'H-BEAM 상에서 작업 시 실족하여 추락', improvement: '1. 절토 단부에 안전난간대 설치\n2. 안전난간 설치 등 추락 방호조치\n3. 발끝막이판 설치', regulation: '산업안전보건기준에 관한 규칙 제13조(안전난간의 구조 및 설치요건)', regulationKey: 'SR_13' },
              { hazard: 'H-BEAM 상에서 작업 시 안전대를 안전대 걸이용 로프에 미체결 추락', improvement: '1. 높이 2m 이상 안전대 부착설비 설치\n2. 안전대 및 부속설비 이상 유무 작업 전 점검', regulation: '산업안전보건기준에 관한 규칙 제44조(안전대의 부착설비 등)', regulationKey: 'SR_44' },
            ]
          },
          {
            categoryTitle: '주변 근로자',
            safetyItems: [
              { hazard: '작업지휘자가 불안전한 위치에서 작업지휘 중 충돌', improvement: '지반이 안정되고 건설장비가 잘 보이는 곳에서 작업 지휘', regulation: '-', regulationKey: undefined },
            ]
          }
        ]
      },
      {
        stepTitle: '자재반출',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '와이어로프 파단에 의해 자재 인양 중 낙하', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정\n4. 인양 시 2줄 걸이 시행\n5. 작업자 출입 통제', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)\n산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)\n산업안전보건기준에 관한 규칙 제20조(출입의 금지)', regulationKey: 'SR_89\nSR_333\nSR_20' },
              { hazard: '자재 인양 중 이동식 크레인 붐대가 꺾이면서 자재와 함께 낙하', improvement: '1. 길이가 긴 자재는 인양 시 탈락되지 않도록 견고하게 결속\n2. 크레인 사용 전 점검 철저\n3. 크레인 제원 초과 사용금지', regulation: '-', regulationKey: undefined },
              { hazard: '자재인양 중 와이어 로프가 후크에서 빠지면서 자재 낙하', improvement: '후크 해지장치 사용', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
              { hazard: '길이가 긴 자재를 인양 중 자재 일부가 탈락하면서 낙하', improvement: '길이가 긴 자재는 인양 시 탈락되지 않도록 견고하게 결속', regulation: '-', regulationKey: undefined },
              { hazard: '소형 부속자재를 로프로 묶어 인양 중 소형자재가 로프에서 빠지면서 낙하', improvement: '소형 부속자재 인양 시에는 인양박스, 달포대 등을 사용하여 인양 중 자재가 낙하하지 않도록 조치', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '자재를 1줄 걸이로 결속하여 인양 중 갑작스러운 흔들림에 근로자 충돌', improvement: '1. 인양 시 2줄 걸이 시행\n2. 작업자 출입 통제', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)\n산업안전보건기준에 관한 규칙 제20조(출입의 금지)', regulationKey: 'SR_333\nSR_20' },
              { hazard: '이동식 크레인 운전원의 운전미숙으로 주변 근로자와 인양 자재 충돌', improvement: '이동식 크레인 운전원의 자격증 보유 여부, 운전 경력 확인', regulation: '-', regulationKey: undefined },
              { hazard: '이동식 크레인 회전 중 후면부에 근로자 충돌', improvement: '이동식 크레인 후면부에 접근금지 표지 설치, 유도자 배치하여 안전한 작업 유도', regulation: '산업안전보건기준에 관한 규칙 제20조(출입의 금지 등)', regulationKey: 'SR_20' },
            ]
          },
          {
            categoryTitle: '공간 및 이동통로',
            safetyItems: [
              { hazard: '작업반경 내 근로자 출입금지 조치 미흡으로 장비와 충돌, 협착', improvement: '1. 안전지주 또는 안전블록 사용\n2. 출입금지 구역 관리', regulation: '산업안전보건기준에 관한 규칙 제20조(출입의 금지 등)', regulationKey: 'SR_20' },
            ]
          }
        ]
      }
    ]
  },
  '되메움 작업': {
    processAnalysis: [
      {
        stepTitle: '토사 반입 및 되메움 실시',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '굴착기로 토사 운반 중 버킷이 연결부에서 탈락', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정\n4. 버킷 연결 핀 체결상태 확인', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)', regulationKey: 'SR_89' },
              { hazard: '굴착면 되메움 토사 등이 작업 중 붕괴', improvement: '1. 견고한 지반 위에 적재\n2. 방호망의 설치\n3. 근로자 출입 금지\n4. 측구 설치\n5. 굴착사면에 천막 등으로 덮음', regulation: '산업안전보건기준에 관한 규칙 제340조(굴착작업 시 위험방지)', regulationKey: 'SR_340' },
              { hazard: '토사 반입용 버킷에 토사 과적으로 토사 낙하', improvement: '1. 버킷 용량만큼만 적재토록 지도 감독 철저\n2. 작업 반경 내 출입 통제', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '사면 선단부 또는 붕괴 위험이 있는 지반에 덤프트럭 접근', improvement: '1. 지반의 부동침하 방지\n2. 갓길 붕괴 방지\n3. 유도자배치\n4. 관리감독자가 작업 시작 전 작업장소 및 주변의 부석상태 점검', regulation: '산업안전보건기준에 관한 규칙 제171조(전도 등의 방지)\n산업안전보건기준에 관한 규칙 제339조(굴착면의 붕괴 등에 의한 위험방지)', regulationKey: 'SR_171\nSR_339' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '토사 반입용 버킷 하강 시 하부 근로자 충돌', improvement: '1. 작업구역 출입금지\n2. 작업지휘자 또는 유도자 유도에 따라 작업', regulation: '산업안전보건기준에 관한 규칙 제172조(접촉의 방지)', regulationKey: 'SR_172' },
              { hazard: '야간에 반사조끼 신호봉 없이 신호 중 유도자가 굴착기에 충돌', improvement: '1. 신호봉, 반사조끼 착용 후 신호 실시\n2. 신호수/유도자 특별교육 시행', regulation: '-', regulationKey: undefined },
              { hazard: '토사 운반 트럭 후진 중 충돌, 협착', improvement: '1. 작업구역 출입금지\n2. 작업지휘자 또는 유도자 유도에 따라 작업', regulation: '산업안전보건기준에 관한 규칙 제172조(접촉의 방지)', regulationKey: 'SR_172' },
              { hazard: '되메움 토사 운반용 굴착기 사용 시 운전미숙으로 인하여 회전 또는 후진 중 근로자와 충돌', improvement: '1. 운전원의 자격유무, 경력 등을 확인\n2. 작업반경 내 출입 제한 조치', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '유도자 지시없이 운반트럭 후진 중 법면으로 추락', improvement: '운전자 유도자의 유도에 따라 운전', regulation: '산업안전보건기준에 관한 규칙 제344조(굴착기계등의 유도)', regulationKey: 'SR_344' },
              { hazard: '굴착 되메움 토사 법면 단부로 추락', improvement: '1. 굴착법면, 복공판 단부 등에는 추락 방지 울타리 설치\n2. 굴착, 되메움 토사 단부에 추락방지용 안전난간 설치', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '개인보호구 미착용하고 작업 중 장비 등에 접촉', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '토사다짐',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '롤러 운전원의 갑작스러운 롤러 운행으로 협착', improvement: '1. 운전원의 자격유무, 운행 경험 확인, 운전원의 적합성 사전 점검\n2. 작업 반경 내 출입제한 조치', regulation: '-', regulationKey: undefined },
              { hazard: '건설기계의 수리 또는 부품 교체 시 협착', improvement: '1. 작업지휘자 지정\n2. 작업순서 결정 및 지휘\n3. 안전지주 또는 안전블록 사용상황 점검', regulation: '산업안전보건기준에 관한 규칙 제206조(수리 등의 작업 시 조치)', regulationKey: 'SR_206' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '휴식 등 운전위치 이탈 시 안전조치 소홀로 장비 전도', improvement: '1. 작업장 정리정돈\n2. 전도예방조치\n3. 시동 키 방치 금지\n4. 평지에 정차', regulation: '산업안전보건기준에 관한 규칙 제3조(전도의 방지)', regulationKey: 'SR_3' },
              { hazard: '굴착 법면, 되메움 토사 법면 하부에서 작업 중 토사 붕괴', improvement: '굴착면의 기울기 준수', regulation: '산업안전보건기준에 관한 규칙 제338조(굴착작업 사전조사 등)', regulationKey: 'SR_338' },
              { hazard: '다짐 작업 시 지반 침하에 의한 장비 전도', improvement: '1. 작업지휘자 지정 및 배치\n2. 지반 확인 후 작업 시행', regulation: '산업안전보건기준에 관한 규칙 제339조(굴착면의 붕괴 등에 의한 위험방지)', regulationKey: 'SR_339' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '유도자 없이 다짐 작업 중 주변 차량계 건설기계에 충돌', improvement: '운전자 유도자의 유도에 따라 운전', regulation: '산업안전보건기준에 관한 규칙 제344조(굴착기계등의 유도)', regulationKey: 'SR_344' },
              { hazard: '도로 주변에서 다짐 작업 중 다가오는 차량을 피하지 못하고 충돌', improvement: '1. 작업지휘자 지정, 작업 지휘\n2. 안전지주 또는 안전블록 사용상황 점검\n3. 일정한 신호방법 규정', regulation: '산업안전보건기준에 관한 규칙 제39조(작업지휘자의 지정)\n산업안전보건기준에 관한 규칙 제40조(신호)', regulationKey: 'SR_39\nSR_40' },
              { hazard: '다짐장비 후진 시 경고음 미사용으로 후면부 근로자와 충돌', improvement: '1. 후진 시 경고음, 경광등 설치\n2. 후방 카메라 설치\n3. 신호수 배치', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '굴착, 되메움 토사 법면 단부로 추락', improvement: '굴착법면, 복공판 단부 등에는 추락 방지 울타리 설치', regulation: '-', regulationKey: undefined },
              { hazard: '굴착 법면 또는 되메움 토사 법면 단부 방호조치 미흡으로 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          },
          {
            categoryTitle: '공간 및 이동통로',
            safetyItems: [
              { hazard: '통로 미설치 상태에서 무리하게 작업장소로 이동 중 실족', improvement: '1. 안전 통로 설치\n2. 장애물 제거\n3. 통로구획', regulation: '산업안전보건기준에 관한 규칙 제22조(통로의 설치)', regulationKey: 'SR_22' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '개인보호구 착용 미흡으로 충돌, 협착', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      }
    ]
  },
  '거푸집 작업': {
    processAnalysis: [
      {
        stepTitle: '자재반입, 가공·운반',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '목재가공용 둥근톱 사용 중 톱날에 접촉', improvement: '톱날접촉예방장치 설치', regulation: '산업안전보건기준에 관한 규칙 제106조(둥근톱기계의 톱날접촉예방장치)', regulationKey: 'SR_106' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '인양 중 양중기 와이어로프 파단에 의한 낙하', improvement: '1. 양중기 와이어로프 작업 전 손상, 마모, 변형 등이 없는지 견고성 확인\n2. 꼬임이나 손상된 섬유로프 등의 사용금지', regulation: '산업안전보건기준에 관한 규칙 제169조(꼬임이 끊어진 섬유 로프 등의 사용금지)', regulationKey: 'SR_169' },
              { hazard: '인양 중 인양용 보조로프 절단에 의해 인양 물체 낙하', improvement: '1. 관리감독자 점검\n2. 관리감독자의 점검 및 이상 조치', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해ㆍ위험방지 업무 등)', regulationKey: 'SR_35' },
              { hazard: '거푸집 자재를 불안전하게 적재하여 외부 충격 또는 편심하중에 의한 붕괴', improvement: '1. 거푸집 자재 적재 시 붕괴되지 않도록 안전하게 적재\n2. 관리감독자 작업 시작 전 작업장소 및 주변 점검', regulation: '산업안전보건기준에 관한 규칙 제339조(굴착면의 붕괴 등에 의한 위험방지)', regulationKey: 'SR_339' },
              { hazard: '자재 인양 시 1줄 걸이로 결속하여 인양 중 자재 낙하', improvement: '2줄 걸이 결속 및 수평으로 인양', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
              { hazard: '양중기 기계장치 이상으로 조작 중 갑작스러운 회전 또는 자재 낙하', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)', regulationKey: 'SR_89' },
              { hazard: '후크 해지장치 미설치로 자재 인양 중 후크에서 로프 탈락, 자재 낙하', improvement: '이동식 크레인 해지장치 사용', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
              { hazard: '자재 인양 중 카고크레인 등 양중기 붐대가 꺾이면서 자재와 함께 낙하', improvement: '1. 근로자 배치, 작업방법, 방호장치 등 미리 확인 후 위험방지 조치\n2. 작업 전 특별교육 실시\n3. 일정한 신호방법 및 신호수 지정', regulation: '산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)', regulationKey: 'SR_89' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '관리감독자 미배치 상태에서 근로자가 무리하게 차량에 올라가다가 추락', improvement: '1. 관리감독자 점검\n2. 관리감독자의 점검 및 이상 조치', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해ㆍ위험방지 업무 등)', regulationKey: 'SR_35' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '목재 가공용 둥근톱 사용 중 감전', improvement: '1. 목재가공용 둥근톱에는 접지, 누전차단기 설치\n2. 전기 기계·기구의 금속제 외함, 금속제 외피 및 접지\n3. 이중 절연구조', regulation: '산업안전보건기준에 관한 규칙 제302조(전기 기계·기구의 접지)', regulationKey: 'SR_302' },
            ]
          },
          {
            categoryTitle: '근로자 실수(휴먼에러)',
            safetyItems: [
              { hazard: '카고크레인 등 양중기 조작 중 조작미숙에 의한 오작동으로 자재 낙하', improvement: '1. 카고크레인 등 양중기 운전원의 자격 유무, 경력 확인\n2. 작업 반경 내 출입제한 조치', regulation: '산업안전보건기준에 관한 규칙 제146조(크레인 작업 시의 조치)', regulationKey: 'SR_146' },
            ]
          }
        ]
      },
      {
        stepTitle: '거푸집 동바리 조립',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '해제 중인 거푸집이 갑자기 근로자에게 낙하', improvement: '1. 관계근로자 외 출입금지\n2. 재료, 기구 또는 공구 등을 올리거나 내리는 경우 달줄·달포대 등을 사용\n3. 버팀목 설치 및 거푸집동바리 등을 인양장비에 매단 후 작업\n4. 양중기로 철근 운반 시 두 군데 이상 묶어서 수평으로 운반', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
              { hazard: '작업 중 또는 이동 중 불안전하게 적재된 자재가 근로자에게 무너짐', improvement: '1. 하중이 한쪽으로 치우치지 않도록 적재\n2. 화물에 로프를 거는 등 필요한 조치', regulation: '산업안전보건기준에 관한 규칙 제173조(화물적재 시의 조치)', regulationKey: 'SR_173' },
              { hazard: '거푸집 동바리 해체 절차를 무시한 무리한 작업 실시 중 해체 거푸집 및 동바리 낙하', improvement: '1. 거푸집 동바리 해체 시에는 사전에 작업 절차를 수립하고 순서 및 절차에 따라 해체 실시\n2. 해체 순서 준수 및 특별교육 시행\n3. 해체구간 내 작업자 출입 통제', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
            ]
          },
          {
            categoryTitle: '넘어짐(미끄러짐, 걸림, 헛다리)',
            safetyItems: [
              { hazard: '해체된 자재 위를 지나던 중 걸려 넘어짐', improvement: '1. 해체된 자재는 자재 위를 지나거나 이동 중 걸려 넘어지지 않도록 즉시 정리 정돈 실시\n2. 작업장 정리정돈 철저', regulation: '산업안전보건기준에 관한 규칙 제3조(전도의 방지)', regulationKey: 'SR_3' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '거푸집 떼어내기 위해 무리한 힘을 가하다 추락', improvement: '1. 관계근로자 외 출입금지\n2. 작업위치가 높이 2m 이상일 경우 작업발판 설치 또는 안전대 착용', regulation: '산업안전보건기준에 관한 규칙 제44조(안전대의 부착설비 등)', regulationKey: 'SR_44' },
              { hazard: '개구부 또는 슬라브 단부로 이동 중 추락', improvement: '1. 개구부 난간 등 설치\n2. 개구부 표시\n3. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제43조(개구부 등의 방호 조치)', regulationKey: 'SR_43' },
              { hazard: '높은 장소 거푸집 해체 시 작업발판 미설치하고 작업 중 추락', improvement: '작업위치가 높이 2m 이상일 경우 작업발판 설치 또는 안전대 착용', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '안전모, 안전화 등 미착용하고 작업 중 부딪히거나 찔림', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '거푸집 동바리 해체',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '이동식 크레인 운전미숙으로 자재불시 낙하, 근로자와 충돌', improvement: '1. 작업 반경 내 출입제한 조치\n2. 근로자 배치 및 교육, 작업방법, 방호장치 등 위험 방지 조치', regulation: '산업안전보건기준에 관한 규칙 제146조(크레인 작업 시의 조치)\n산업안전보건기준에 관한 규칙 제89조(운전 시작 전 조치)', regulationKey: 'SR_146\nSR_89' },
              { hazard: '와이어로프 절단에 의한 거푸집 인양 중 낙하', improvement: '와이어로프는 작업 전 손상, 변형 등이 없는지 점검 후 사용', regulation: '산업안전보건기준에 관한 규칙 제169조(꼬임이 끊어진 섬유로프 등의 사용금지)', regulationKey: 'SR_169' },
              { hazard: '인양 중 이동식 크레인 붐이 부러지면서 자재 낙하', improvement: '이동식 크레인은 반입 후 본체, 붐대, 기계 장치 등의 안전성을 점검 후 사용', regulation: '산업안전보건기준에 관한 규칙 제147조(설계기준 준수)', regulationKey: 'SR_147' },
              { hazard: '거푸집을 1줄 걸이로 결속하여 인양 중 갑작스러운 흔들림으로 낙하', improvement: '거푸집 인양 시 2줄 걸이로 체결하여 수직으로 인양', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
              { hazard: '와이어로프 후크에 해지장치 미설치로 자재 인양 중 와이어로프 탈락', improvement: '1. 와이어로프를 후크에 체결 시 후크 해지장치 설치하여 와이어로프 탈락방지\n2. 이동식 크레인 해지장치 사용', regulation: '산업안전보건기준에 관한 규칙 제137조(해지장치의 사용)', regulationKey: 'SR_137' },
              { hazard: '해체된 자재를 불안전하게 적재하여 붕괴', improvement: '1. 적재 시 적정 높이 이내로 적재\n2. 적재장소 하부 근로자 출입통제\n3. 튼튼한 기반 위에 적재\n4. 불안정한 높이로 적재 금지\n5. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '이동식 크레인, 자재 등을 작업 발판 상부에 과적재하여 흙막이 붕괴', improvement: '1. 작업 발판 허용하중 준수\n2. 분산 적재\n3. 구조 보강', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '이동식 크레인 회전 중 후면부에 근로자 충돌', improvement: '이동식 크레인 후면부 등 충돌위험 부위에 접근금지 표지 설치', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '거푸집 작업 시 실족하여 추락', improvement: '안전난간 설치', regulation: '산업안전보건기준에 관한 규칙 제13조(안전난간의 구조 및 설치요건)', regulationKey: 'SR_13' },
              { hazard: '작업 발판 단부에서 작업 중 추락', improvement: '1. 높이 2m 이상 안전대 부착설비 설치\n2. 안전대 및 부속설비 이상 유무 작업 전 점검', regulation: '산업안전보건기준에 관한 규칙 제44조(안전대의 부착설비 등)', regulationKey: 'SR_44' },
              { hazard: '작업 발판 위에서 작업 시 안전대를 안전대 걸이용 로프에 미체결 추락', improvement: '1. 높이 2m 이상 안전대 부착설비 설치\n2. 안전대 및 부속설비 이상 유무 작업 전 점검', regulation: '산업안전보건기준에 관한 규칙 제44조(안전대의 부착설비 등)', regulationKey: 'SR_44' },
            ]
          },
          {
            categoryTitle: '주변 근로자',
            safetyItems: [
              { hazard: '작업지휘자는 불안전한 위치에서 작업 지휘 중 충돌', improvement: '작업지휘자는 안전한 위치에서 작업지휘', regulation: '-', regulationKey: undefined },
            ]
          }
        ]
      },
      {
        stepTitle: '거푸집 동바리 인양',
        categories: [
          {
            categoryTitle: '위험한 표면(절단, 베임, 긁힘)',
            safetyItems: [
              { hazard: '개인보호구 미착용하고 작업 중 부딪히거나 찔림', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '손상된 로프를 사용하여 자재 인양 중 로프가 끊어지면서 자재 낙하', improvement: '1. 인양용 로프는 손상되거나 부식되지 않는 견고한 로프 사용\n2. 변형된 후크·샤클 등 사용금지', regulation: '산업안전보건기준에 관한 규칙 제168조(변형되어 있는 훅·샤클 등의 사용금지 등)', regulationKey: 'SR_168' },
              { hazard: '자재가 불안전하게 적재되어 근로자에게 무너짐', improvement: '자재 적재 시에는 무너지지 않도록 안정되게 적재', regulation: '-', regulationKey: undefined },
              { hazard: '길이가 긴 자재를 1줄 걸이로 결속하여 인양 중 갑작스러운 흔들림으로 낙하', improvement: '2줄 걸이 견고하게 결속', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
              { hazard: '크램프 등 소형 부속자재를 로프로 묶은 긴 자재 위에 얹어서 인양 중 낙하', improvement: '1. 크램프 등 소형자재는 인양박스, 달포대 등에 담아서 인양 실시\n2. 재료, 기구 또는 공구 등을 올리거나 내리는 경우 달줄·달포대 등을 사용\n3. 인양 작업 반경 내 근로자 출입 통제', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
              { hazard: '양중기 후크에 해지장치가 없어 자재 인양 중 로프 탈락', improvement: '이동식 크레인 해지장치 사용', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
            ]
          },
          {
            categoryTitle: '넘어짐 (미끄러짐, 걸림, 헛디딤)',
            safetyItems: [
              { hazard: '인양된 자재를 정리하지 않아서 이동 중 걸려 넘어짐', improvement: '1. 인양된 자재는 정리정돈하여 근로자 통행로 확보\n2. 작업장 정리정돈\n3. 전도예방조치', regulation: '산업안전보건기준에 관한 규칙 제3조(전도의 방지)', regulationKey: 'SR_3' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '자재를 상부층으로 인력으로 인양 시 작업발판이 부러지면서 근로자 추락', improvement: '1. 자재 인양용 작업발판은 견고하게 설치하고 안전난간대 설치\n2. 비계 높이가 2m 이상인 작업장소 작업발판 설치\n3. 작업발판의 허용하중 이상 과적 금지', regulation: '산업안전보건기준에 관한 규칙 제56조(작업발판의 구조)', regulationKey: 'SR_56' },
              { hazard: '엘리베이터 피트 등 자재를 상부층으로 인력 인양 시 작업발판 설치상태 불량으로 추락', improvement: '1. 엘리베이터 피트 내 적합 작업발판 설치 및 인양 작업 시 안전벨트 착용\n2. 작업발판 설치계획 수립 및 반영\n3. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
              { hazard: '자재 인양 후 개구부를 덮지 않아 이동할 때 근로자가 개구부로 추락', improvement: '1. 개구부 난간 등 설치\n2. 개구부 표시\n3. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제43조(개구부 등의 방호 조치)', regulationKey: 'SR_43' },
            ]
          }
        ]
      }
    ]
  },
  '갱폼 작업': {
    processAnalysis: [
      {
        stepTitle: '자재반입',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '반입된 자재가 불완전하게 적재되어 외부 충격 또는 편심에 의해 무너지면서 근로자 협착', improvement: '1. 튼튼한 기반 위에 적재\n2. 불안정한 높이로 적재 금지\n3. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '유도자 없이 운반 차량을 후진 중 차량에 충돌', improvement: '유도자 배치', regulation: '산업안전보건기준에 관한 규칙 제40조(신호)', regulationKey: 'SR_40' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '차량에 올라가 작업 중 추락', improvement: '작업지휘자를 선임 후 배치', regulation: '산업안전보건기준에 관한 규칙 제39조(작업지휘자의 지정)', regulationKey: 'SR_39' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '운반차량으로부터 자재인양, 하역 중 인양 로프 파단에 의한 낙하', improvement: '꼬임이 끊어진 섬유로프 등의 사용금지', regulation: '산업안전보건기준에 관한 규칙 제169조(꼬임이 끊어진 섬유로프 등의 사용금지)', regulationKey: 'SR_169' },
              { hazard: '반입된 자재가 평탄하지 않은 장소 또는 경사 지반에 적재되어 전도', improvement: '1. 튼튼한 기반 위에 적재\n2. 불안정한 높이로 적재 금지\n3. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '인양 중인 자재가 결속된 로프에서 탈락하여 낙하', improvement: '1. 자재 인양 시 자재가 탈락되지 않도록 견고하게 결속\n2. 관계 근로자 외 출입금지\n3. 재료, 기구 또는 공구 등을 올리거나 내리는 경우 달줄·달포대 등을 사용\n4. 양중기로 철근 운반 시 두 군데 이상 묶어서 수평으로 운반', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
              { hazard: '해지장치가 없는 후크에 로프를 걸어 자재 인양 중 로프가 탈락하면서 자재 낙하', improvement: '이동식 크레인 해지장치 사용', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '안전모 등 개인보호구 미착용', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '조립',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '조립된 갱폼을 불안전하게 적재하여 전도', improvement: '조립된 갱폼을 적재 시에는 전도되지 않도록 눕혀서 적재하거나 전도방지조치 실시', regulation: '-', regulationKey: undefined },
              { hazard: '사다리를 설치하고 올라서서 작업 중 사다리 전도', improvement: '높은 장소의 조립 작업 시에는 사다리 사용금지, 이동식비계 조립하여 사용', regulation: '-', regulationKey: undefined },
              { hazard: '관리감독자 없이 근로자 단독으로 작업 중 전도되는 갱폼에 깔림', improvement: '1. 관리감독자 점검\n2. 관리감독자의 점검 및 이상 조치', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해‧위험방지 업무 등)', regulationKey: 'SR_35' },
              { hazard: '조립된 갱폼을 타워크레인으로 인양하여 정리하던 중 고리 용접부가 탈락하면서 갱폼 낙하', improvement: '갱폼 인양용 고리가 인양 중 탈락되지 않도록 볼트 체결 또는 용접 철저', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '조립된 갱폼을 타워크레인으로 인양 정리 중 근로자가 갱폼에 충돌', improvement: '1. 조립된 갱폼을 인양하여 정리 시에는 갱폼의 갑작스런 요동을 방지하기 위해 유도 로프 사용\n2. 작업반경 내 근로자 출입통제', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '넘어짐 (미끌짐, 걸림, 헛디딤)',
            safetyItems: [
              { hazard: '갱폼 작업 시 도포된 박리제를 밟아 미끄러져 넘어짐', improvement: '1. 갱폼에 박리제 도포 후 박리제를 밟아 미끄러지지 않도록 통제 조치\n2. 박리제 작업자 미끄럼방지용 안전화 착용', regulation: '산업안전보건기준에 관한 규칙 제3조(전도의 방지)', regulationKey: 'SR_3' },
              { hazard: '갱폼 조립 중 거푸집 프레임에 발이 걸려 전도', improvement: '갱폼 프레임에 걸려 넘어지지 않도록 작업발판을 갱폼 프레임 위에 깔고 작업 실시', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '갱폼 프레임에 무리하게 올라서서 조립 작업 중 미끄러져 추락', improvement: '갱폼 프레임에 올라서서 조립작업을 하지 않도록 관리 감독 철저', regulation: '-', regulationKey: undefined },
              { hazard: '고소 작업 시 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '안전모 등 개인보호구 미착용', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '인양, 설치',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '갱폼 인양 시 인양용 로프가 끊어지면서 갱폼 낙하', improvement: '꼬임이 끊어진 경우, 심하게 손상되거나 부식된 경우 로프 사용금지', regulation: '산업안전보건기준에 관한 규칙 제169조(꼬임이 끊어진 섬유로프 등의 사용금지)', regulationKey: 'SR_169' },
              { hazard: '갱폼 인양 시 인양고리의 용접부가 탈락되면서 갱폼 낙하', improvement: '갱폼 인양고리는 인양 중 탈락되지 않도록 용접 철저, 볼트 체결 철저', regulation: '-', regulationKey: undefined },
              { hazard: '갱폼 발판에 놓아둔 공구, 철근 등이 낙하', improvement: '1. 갱폼 발판 상에는 공구, 폼타이 등 낙하 위험물 제거\n2. 보호구 착용\n3. 발끝막이판 설치', regulation: '산업안전보건기준에 관한 규칙 제14조(낙하물에 의한 위험의 방지)', regulationKey: 'SR_14' },
              { hazard: '갱폼 볼트를 체결 전에 타워크레인 로프를 해체하여 갱폼과 함께 낙하', improvement: '1. 조립·이동·양중 해체 범위 및 작업절차를 미리 근로자에게 통지\n2. 조립·해체 시 갱폼을 인양장비에 매단 후 작업 실시 및 인양장비에 매달기 전 지지 또는 고정철물 해체 금지', regulation: '산업안전보건기준에 관한 규칙 제331조의3(작업발판 일체형 거푸집의 안전조치)', regulationKey: 'SR_331_3' },
              { hazard: '양중기에 후크 해지장치 없이 갱폼 인양 중 후크로부터 로프가 탈락하여 갱폼 낙하', improvement: '이동식 크레인 해지장치 사용', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '갱폼을 1줄 걸이로 체결하고 인양 중 갱폼의 요동에 의해 근로자 충돌', improvement: '1. 갱폼 인양 시 2줄 걸이로 체결하여 수직으로 인양\n2. 근로자 출입제한\n3. 유도자 배치', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)\n산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_333\nSR_200' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '안전모 등 개인보호구 미착용하고 작업 중 부딪히거나 추락', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
              { hazard: '작업자가 무리하게 갱폼 밖으로 나가 프레임을 밟고 승강 중 추락', improvement: '1. 관리감독자 점검\n2. 관리감독자의 점검 및 이상 조치\n3. 근로자 안전대 착용', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해‧위험방지 업무 등)', regulationKey: 'SR_35' },
              { hazard: '갱폼 조립 작업 중 외부난간을 밟고 내려오던 중 실족 추락', improvement: '1. 갱폼 통로 이용조치\n2. 근로자 안전대 착용', regulation: '-', regulationKey: undefined },
              { hazard: '갱폼 볼트 체결중 갱폼이 흔들리면서 갱폼과 건물 벽체 사이로 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          }
        ]
      },
      {
        stepTitle: '해체, 반출',
        categories: [
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '안전모 등 개인보호구 미착용하고 작업 중 부딪히거나 추락', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
              { hazard: '안전대 미착용하고 갱폼 해체 작업 중 갱폼과 벽체 사이로 추락', improvement: '안전밸트를 갱폼에 체결', regulation: '-', regulationKey: undefined },
              { hazard: '갱폼 해체 중 근로자가 안전대 미착용하고 갱폼 외부로 나와 작업하는 등 무리하게 작업 중 추락', improvement: '1. 관리감독자 점검\n2. 관리감독자의 점검 및 이상 조치', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해‧위험방지 업무 등)', regulationKey: 'SR_35' },
              { hazard: '갱폼을 1줄 걸이로 체결하고 인양 중 갱폼이 요동치면서 근로자 추락', improvement: '2줄 걸이로 견고하게 체결하고 갱폼 인양 실시', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '인양용 보조로프가 파단되면서 갱폼 낙하', improvement: '1. 변형된 훅·샤클 등 사용금지\n2. 꼬임이 끊어진 경우, 심하게 손상되거나 부식된 경우 로프 사용금지', regulation: '산업안전보건기준에 관한 규칙 제168조(변형되어 있는 훅, 샤클 등의 사용금지 등)\n산업안전보건기준에 관한 규칙 제169조(꼬임이 끊어진 섬유로프 등의 사용금지)', regulationKey: 'SR_168\nSR_169' },
              { hazard: '갱폼 해제 중 갱폼 상의 볼트 등이 낙하', improvement: '1. 낙하물방지망\n2. 보호구 착용\n3. 출입금지 구역 설정\n4. 방호선반 설치\n5. 볼트를 완전히 분리하고 볼트는 별도로 운반', regulation: '산업안전보건기준에 관한 규칙 제14조(낙하물에 의한 위험의 방지)', regulationKey: 'SR_14' },
              { hazard: '관리감독자 미배치 상태에서 작업 중 갱폼 또는 자재 낙하', improvement: '1. 관리감독자 점검\n2. 관리감독자의 점검 및 이상 조치', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해‧위험방지 업무 등)', regulationKey: 'SR_35' },
              { hazard: '타워크레인으로 갱폼 체결하지 않고 볼트를 해체하던 중 갱폼과 함께 낙하', improvement: '1. 조립·이동·양중·해체 범위 및 작업절차를 미리 근로자에게 통지\n2. 조립·해체 시 갱폼을 인양장비에 매단 후 작업 실시 및 인양장비에 매달기 전 지지 또는 고정철물 해체 금지\n3. 해체 작업 시 하부에 근로자 출입통제', regulation: '산업안전보건기준에 관한 규칙 제331조의3(작업발판 일체형 거푸집의 안전조치)', regulationKey: 'SR_331_3' },
              { hazard: '해체 작업 하부에 통제 조치하지 않고 갱폼 해체 중 자재 낙하', improvement: '1. 조립·이동·양중·해체 범위 및 작업절차를 미리 근로자에게 통지\n2. 구조물 내부에서 갱폼 작업발판 출입 가능한 이동통로 설치\n3. 지지 또는 고정철물의 이상 유무 수시점검 및 이상 발견 시 교체\n4. 조립·해체 시 갱폼을 인양장비에 매단 후 작업 실시 및 인양장비에 매달기 전 지지 또는 고정철물 해체 금지\n5. 거푸집 부재의 변형 여부와 연결 및 지지재의 이상 유무 확인\n6. 해체 작업 시 하부에 근로자 출입통제', regulation: '산업안전보건기준에 관한 규칙 제331조의3(작업발판 일체형 거푸집의 안전조치)', regulationKey: 'SR_331_3' },
              { hazard: '인양용 후크에 해지장치 없이 사용 중 로프가 후크에서 탈락 하면서 갱폼 낙하', improvement: '이동식 크레인 해지장치 사용', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
            ]
          }
        ]
      }
    ]
  },
  '철근 작업': {
    processAnalysis: [
      {
        stepTitle: '철근 반입',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '적재된 철근이 지반 침하로 무너지면서 철근에 협착', improvement: '1. 튼튼한 지반 위에 적재\n2. 불안정한 높이로 적재 금지\n3. 편하중이 생기지 않도록 할 것\n4. 사전 지반/경로 확인', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '지게차 후면에서 경광등 미설치로 후진하는 지게차에 작업자 충돌 및 협착', improvement: '1. 전조등 및 후미등 설치\n2. 신호수/유도자 배치\n3. 감속운행\n4. 작업반경 내 출입통제\n5. 지게차 후면부에는 경광등 설치하여 주변 근로자 경고 조치', regulation: '산업안전보건기준에 관한 규칙 제179조(전조등 등의 설치)', regulationKey: 'SR_179' },
              { hazard: '지게차로 철근 하역 중 철근이 균형을 잃고 떨어지면서 주변 근로자 협착', improvement: '1. 작업순서 및 작업방법 결정, 지휘\n2. 관계 근로자 외 출입 금지\n3. 지게차로 철근 하역 중 철근의 중심 부에서 정확히 인양하고 주변에 근로자 접근 방지', regulation: '산업안전보건기준에 관한 규칙 제177조(싣거나 내리는 작업)', regulationKey: 'SR_177' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '철근 적재용 받침대가 부러지면서 철근 낙하', improvement: '1. 관리감독자 점검\n2. 관리감독자의 점검 및 이상 조치', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해‧위험방지 업무 등)', regulationKey: 'SR_35' },
              { hazard: '철근 하역 중 철근이 주변 구조물에 부딪히면서 낙하', improvement: '1. 적합한 하역 장소 사전 마련\n2. 철근 인양 및 하역 시 주변 구조물과 일정 간격 유지 및 유도자 배치하여 유도', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '지게차 운전원의 운전미숙으로 철근 하역 중 충돌', improvement: '1. 지게차 운전원의 자격여부를 사전에 확인하고 작업 실시\n2. 작업 전 특별교육 실시', regulation: '-', regulationKey: undefined },
              { hazard: '유도자를 미배치하고 작업하여 지게차 회전 중 충돌', improvement: '1. 작업구역 출입금지\n2. 작업지휘자 또는 유도자 유도에 따라 작업', regulation: '산업안전보건기준에 관한 규칙 제172조(접촉의 방지)', regulationKey: 'SR_172' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '안전모, 안전화 등 개인보호구 미착용하고 작업 중 철근에 충돌', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '철근 가공 및 운반',
        categories: [
          {
            categoryTitle: '위험한 표면(절단, 베임, 긁힘)',
            safetyItems: [
              { hazard: '개인보호구 미착용하고 작업 중 철근에 부딪히거나 찔림', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          },
          {
            categoryTitle: '협착위험 부분(끼임)',
            safetyItems: [
              { hazard: '철근 절곡기와 철근 사이에 신체 일부가 끼임', improvement: '1. 철근 절곡기 사용 전 비상정지장치 유무 확인\n2. 2인 1조 작업 실시', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '철근 인양 중 인양로프 파단으로 인양 중인 철근 낙하', improvement: '1. 작업순서 및 작업방법 결정, 지휘\n2. 기구, 공구 점검 및 불량품 제거\n3. 인양 작업 하부 근로자 출입 통제\n4. 철근 인양 시 2줄 걸이로 결속하여 수평으로 인양\n5. 꼬임이 끊어진 경우, 심하게 손상되거나 부식된 경우 로프 사용금지\n6. 인양로프는 철근 중량을 충분히 견딜 만한 견고한 로프 사용', regulation: '산업안전보건기준에 관한 규칙 제177조(싣거나 내리는 작업)\n산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)\n산업안전보건기준에 관한 규칙 제169조(꼬임이 끊어진 섬유로프 등의 사용금지)', regulationKey: 'SR_177\nSR_333\nSR_169' },
              { hazard: '철근 인양용 후크에 해지장치 미설치로 철근 인양 중 로프가 탈락되면서 철근 낙하', improvement: '철근 인양 시 후크에 해지장치 설치하여 사용', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
              { hazard: '적재된 철근이 충격 또는 불균형으로 무너져 내림', improvement: '1. 튼튼한 기반 위에 적재\n2. 불안정한 높이로 적재 금지\n3. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '조립된 철근이 근로자 쪽으로 전도되면서 철근에 깔림', improvement: '철근 조립 중 또는 조립 후 전도되지 않도록 전도 방지 조치실시', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '유도자 미배치 상태에서 철근 인양 중 철근에 주변 근로자 충돌', improvement: '1. 작업구역 출입금지\n2. 작업지휘자 또는 유도자 유도에 따라 작업', regulation: '산업안전보건기준에 관한 규칙 제172조(접촉의 방지)', regulationKey: 'SR_172' },
              { hazard: '철근을 1줄 걸이로 인양 작업 중 철근의 요동에 의해 충돌', improvement: '철근 인양 시 2줄 걸이로 결속하여 수평으로 인양', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '철근 절곡기로 철근 절단, 절곡 작업 중 감전', improvement: '1. 전기 기계·기구의 금속제 외함, 금속제 외피 및 접지\n2. 이중 절연구조', regulation: '산업안전보건기준에 관한 규칙 제302조(전기 기계·기구의 접지)', regulationKey: 'SR_302' },
            ]
          },
          {
            categoryTitle: '공간 및 이동통로',
            safetyItems: [
              { hazard: '철근 가공장 울타리 미설치로 철근 밴딩 작업 중 주변 근로자 충돌', improvement: '1. 출입금지 구역 관리\n2. 작업장 구획 및 식별 조치\n3. 철근 가공장 주변에 울타리를 설치하여 근로자 접근 금지', regulation: '산업안전보건기준에 관한 규칙 제20조(출입의 금지 등)', regulationKey: 'SR_20' },
            ]
          }
        ]
      },
      {
        stepTitle: '철근 조립',
        categories: [
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '근로자가 안전모 등 개인보호구 미착용에 의한 충돌, 추락', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
              { hazard: '이동식 비계에 안전난간 미설치로 작업 중 추락', improvement: '이동식 비계의 작업발판 단부에 안전 난간대 설치하여 사용', regulation: '-', regulationKey: undefined },
              { hazard: '조립된 벽, 기둥 철근에 무리하게 올라서서 작업 중 추락', improvement: '상부 철근 조립 시 이동식 비계 설치 작업 발판을 설치하여 작업실시', regulation: '-', regulationKey: undefined },
              { hazard: '각재 등을 얹고 그 위에 올라서서 작업 중 각재가 부러지면서 추락', improvement: '작업발판 설치 시 이동식 비계에 작업 발판 설치하여 작업실시', regulation: '-', regulationKey: undefined },
              { hazard: '이동식 비계에 승강시설 없이 사용 중 비계에 승강 중 추락', improvement: '이동식 비계를 설치하여 사용 시 사다리 등 승강시설 설치', regulation: '-', regulationKey: undefined },
            ]
          }
        ]
      }
    ]
  },
  '콘크리트 작업': {
    processAnalysis: [
      {
        stepTitle: '콘크리트 반입, 운반',
        categories: [
          {
            categoryTitle: '위험한 표면(절단, 베임, 긁힘)',
            safetyItems: [
              { hazard: '건설현장 차량주변 작업 중 안전모 등 개인보호구 미착용하고 작업 중 부딪히거나 찔림', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용\n3. 콘크리트 반입 운반 시 안전모 등 개인보호구 착용 철저', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '콘크리트 펌프카 유압장치 점검 중 붐이 낙하하여 협착', improvement: '1. 안전지주 또는 안전블록 등 사용\n2. 사전조사 후 결과 기록, 보존\n3. 펌프카 유압장치 수리 중 붐의 낙하 방지를 위한 안전조치 실시', regulation: '산업안전보건기준에 관한 규칙 제205조(붐 등의 강하에 의한 위험 방지)', regulationKey: 'SR_205' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '레미콘 운반트럭 후진 시 근로자 충돌, 협착', improvement: '1. 작업구역 출입금지\n2. 레미콘 운반트럭 후진 시 유도자 배치하여 장비 주변 근로자 통제', regulation: '산업안전보건기준에 관한 규칙 제172조(접촉의 방지)', regulationKey: 'SR_172' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '레미콘 운반트럭 상부에서 안전대 미착용하고 작업 중 추락', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용\n3. 레미콘 트럭 상부에서 작업 시 안전대 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '펌프카 붐 설치 중 주변 고압선에 접촉 감전', improvement: '1. 펌프카 붐 설치 시 주변 고압선에 방호관 설치, 유도자 배치하여 이격거리 유지\n2. 절연용 방호구를 설치하거나 전선 이설', regulation: '산업안전보건기준에 관한 규칙 제335조(콘크리트 타설장비 사용 시의 준수사항)', regulationKey: 'SR_335' },
            ]
          },
          {
            categoryTitle: '공간 및 이동통로',
            safetyItems: [
              { hazard: '작업반경 내 접근에 의한 충돌, 협착 사고', improvement: '1. 출입금지 구역 관리\n2. 안전지주 또는 안전블록 사용\n3. 작업반경 내 접근 방지책 설치', regulation: '산업안전보건기준에 관한 규칙 제20조(출입의 금지 등)', regulationKey: 'SR_20' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '펌프카 장비 사용방법 미숙지에 의한 오작동 사고', improvement: '1. 작업자 안전 운전 절차 교육\n2. 지정된 운전원만 사용토록 관리 감독 철저', regulation: '-', regulationKey: undefined },
            ]
          }
        ]
      },
      {
        stepTitle: '콘크리트 타설 및 다짐',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '콘크리트 피니셔 회전부에 접촉', improvement: '1. 피니셔 회전부에 안전덮개 설치 철저\n2. 건널 다리 등 설치', regulation: '산업안전보건기준에 관한 규칙 제87조(원동기·회전축 등의 위험방지)', regulationKey: 'SR_87' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '타워크레인을 이용하여 호퍼로 타설 시 호퍼가 인양로프에서 탈락, 낙하', improvement: '1. 크레인 해지장치 사용\n2. 타워크레인으로 콘크리트 호퍼 인양 시 인양로프 체결 철저', regulation: '산업안전보건기준에 관한 규칙 제137조(해지장치의 사용)', regulationKey: 'SR_137' },
              { hazard: '콘크리트 타설 중 펌프카 붐 파단에 의한 낙하', improvement: '1. 작업을 시작하기 전에 콘크리트 펌프용 비계를 점검하고 이상을 발견하였으면 즉시 보수할 것\n2. 펌프카 반입 시 붐의 연결부 등 사전 점검 실시 및 장비 이력 확인', regulation: '산업안전보건기준에 관한 규칙 제335조(콘크리트 타설장비 사용 시의 준수사항)', regulationKey: 'SR_335' },
              { hazard: '콘크리트 호스, 파이프 연결부 결속불량에 의한 파단 사고', improvement: '1. 압송관과 고압호스 연결 시 와이어 로프로 고정\n2. 작업 전 사전 점검', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '레미콘 타설장소 주변 개구부, 슬리브 단부에서 안전조치 미실시에 의한 추락', improvement: '1. 개구부에 덮개 및 슬라브 단부에 안전 난간대 설치\n2. 안전방망 설치(근로자 안전대 착용)\n3. 개구부 표시', regulation: '산업안전보건기준에 관한 규칙 제43조(개구부 등의 방호 조치)', regulationKey: 'SR_43' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '진동기 누전차단기 및 접지 미실시에 의한 감전', improvement: '1. 진동기에 접지, 누전차단기 연결하여 사용\n2. 이중 절연구조', regulation: '산업안전보건기준에 관한 규칙 제304조(누전차단기에 의한 감전방지)', regulationKey: 'SR_304' },
            ]
          },
          {
            categoryTitle: '고체(분진)',
            safetyItems: [
              { hazard: '안전모, 보호장갑, 안전장화 미착용으로 인한 피부질환 발생', improvement: '1. 보호구(장갑, 장화 등) 지급\n2. 보호구(장갑, 장화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          },
          {
            categoryTitle: '공간 및 이동통로',
            safetyItems: [
              { hazard: '철근 배근 상부에 작업발판, 통로 미설치에 의한 전도', improvement: '철근배근 상부에 통로용 작업발판 설치', regulation: '산업안전보건기준에 관한 규칙 제22조(통로의 설치)', regulationKey: 'SR_22' },
            ]
          }
        ]
      },
      {
        stepTitle: '콘크리트 양생',
        categories: [
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '콘크리트 양생장소 주변 개구부, 슬라브 단부에 안전난간대 미설치에 의한 추락', improvement: '1. 개구부 난간 등 설치\n2. 안전방망 설치(근로자 안전대 착용)\n3. 개구부 표시', regulation: '산업안전보건기준에 관한 규칙 제43조(개구부 등의 방호 조치)', regulationKey: 'SR_43' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '열풍기 외함에 접지, 누전차단기 미연결에 의한 감전재해 발생', improvement: '1. 감전방지용 누전차단기 설치\n2. 이중 절연구조', regulation: '산업안전보건기준에 관한 규칙 제304조(누전차단기에 의한 감전방지)', regulationKey: 'SR_304' },
            ]
          },
          {
            categoryTitle: '가스',
            safetyItems: [
              { hazard: '콘크리트 양생작업 중 갈탄 사용 시 유독 가스에 의한 질식', improvement: '송기마스크나 방독마스크 등 호흡용 보호구 지급 착용', regulation: '산업안전보건기준에 관한 규칙 제450조(호흡용 보호구의 지급 등)', regulationKey: 'SR_450' },
              { hazard: '관리감독자 미배치하고 근로자 단독으로 콘크리트 양생장소 출입 중 질식', improvement: '1. 질식위험이 있는 장소에 관리감독자 입회하에 가스 농도 측정 및 사전 안전성 확인 후 출입\n2. 갈탄, 열풍기 등을 사용하는 콘크리트 양생 장소에는 관리감독자의 지휘 감독에 따라 근로자 출입 실시', regulation: '산업안전보건기준에 관한 규칙 제619조의2(산소 및 유해가스 농도의 측정)\n산업안전보건기준에 관한 규칙 제623조(감시인의 배치 등)', regulationKey: 'SR_619_2\nSR_623' },
            ]
          },
          {
            categoryTitle: '화재/폭발위험',
            safetyItems: [
              { hazard: '열풍기 과열에 의한 화재', improvement: '1. 정기적인 화재 예방점검\n2. 소화기 등 간이소화시설 비치 및 화재예방 조치', regulation: '산업안전보건기준에 관한 규칙 제241조(화재위험작업 시의 준수사항)', regulationKey: 'SR_241' },
            ]
          },
          {
            categoryTitle: '질식위험·산소결핍',
            safetyItems: [
              { hazard: '호흡용 보호구 등 개인보호구 미착용하고 양생장소 장시간 체류 중 질식', improvement: '1. 송기마스크나 방독마스크 등 호흡용 보호구 지급 착용\n2. 산소농도 측정\n3. 양생장소에 단시간만 체류\n4. 2인 1조 작업 실시', regulation: '산업안전보건기준에 관한 규칙 제450조(호흡용 보호구의 지급 등)\n산업안전보건기준에 관한 규칙 제619조의2(산소 및 유해가스 농도의 측정)', regulationKey: 'SR_450\nSR_619_2' },
            ]
          }
        ]
      }
    ]
  },
  '철골 작업': {
    processAnalysis: [
      {
        stepTitle: '부재반입 및 운반',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '철골 하차 시 부재 협착', improvement: '1. 유도자 배치\n2. 지반의 부동침하 방지\n3. 갓길 붕괴 방지', regulation: '산업안전보건기준에 관한 규칙 제171조(전도 등의 방지)', regulationKey: 'SR_171' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '철골 부재 받침대를 연약한 지반에 설치하여 침하에 의한 철골 부재의 전도', improvement: '1. 튼튼한 기반 위에 적재\n2. 불안정한 높이로 적재 금지', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '철골 부재 인양 중 파단에 의한 부재 낙하', improvement: '철골 부재의 인양고리 접합부 검사, 안전성 확인', regulation: '-', regulationKey: undefined },
              { hazard: '철골 부재 인양 중 인양용 섬유로프, 와이어로프 파단에 의한 낙하 / 결속부 탈락에 의한 부재 낙하', improvement: '꼬임이 끊어진 섬유로프 등의 사용금지', regulation: '산업안전보건기준에 관한 규칙 제169조(꼬임이 끊어진 섬유로프 등의 사용금지)', regulationKey: 'SR_169' },
              { hazard: '하역된 철골 부재를 불안전하게 적재하여 편심하중에 의한 전도', improvement: '1. 불안정한 높이로 적재 금지\n2. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '철골 부재 인양 시 수평유지 불량에 의해 편심하중에 의한 와이어로프 파단', improvement: '철골 부재 인양 시 수평 유지', regulation: '-', regulationKey: undefined },
              { hazard: '하카 등을 불안전하게 체결하여 인양 잔해 낙하', improvement: '부재 인양 시 2줄 걸이로 결속하고 수평 유지', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
              { hazard: '하역된 철골 부재 전도', improvement: '하역된 철골 부재는 전도 위험이 없도록 깔목 조치', regulation: '-', regulationKey: undefined },
              { hazard: '경사면에 주차한 운반차량의 브레이크 파단으로 경사면을 따라 굴러내림', improvement: '경사 지면에 차량 주차 시 바퀴 부분에 구름방지 장치 설치', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '하역 중 작업장소에 타 근로자가 접근하여 철골 부재에 충돌', improvement: '1. 출입금지 구역 관리\n2. 안전지주 또는 안전블록 사용', regulation: '산업안전보건기준에 관한 규칙 제20조(출입의 금지 등)', regulationKey: 'SR_20' },
              { hazard: '유도자 미배치에 의하여 철골 운반차량에 충돌', improvement: '유도자 배치', regulation: '산업안전보건기준에 관한 규칙 제171조(전도 등의 방지)', regulationKey: 'SR_171' },
              { hazard: '철골 부재 인양 시 부재의 흔들림에 의해 근로자와 충돌', improvement: '1. 부재 인양 시 2줄 걸이로 결속하고 수평유지\n2. 유도로프 사용', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
              { hazard: '야간 작업 시 조명 미설치에 의한 충돌', improvement: '1. 야간 하역 작업 시 충분한 조명 시설설치\n2. 운전자 시야 확보\n3. 최대적재량 초과 금지', regulation: '산업안전보건기준에 관한 규칙 제173조(화물적재 시의 조치)', regulationKey: 'SR_173' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '차량에 근로자가 무리하게 올라가 작업 중 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '안전모, 안전화 미착용', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '인양, 조립',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '철골 인양 중 인양 고리 또는 로프 파단에 의한 철골 부재 낙하', improvement: '1. 철골 인양용 고리는 용접부가 견고한지 사전검사하고 인양용 로프는 꼬이거나 심하게 손상, 변형된 것 사용금지\n2. 꼬임이나 끊어진 섬유로프 등의 사용금지', regulation: '산업안전보건기준에 관한 규칙 제169조(꼬임이 끊어진 섬유로프 등의 사용금지)', regulationKey: 'SR_169' },
              { hazard: '철골 조립 중 안전작업절차 미준수에 의한 무너짐', improvement: '철골 조립도에 따른 안전작업절차를 준수하도록 관리 감독 실시', regulation: '-', regulationKey: undefined },
              { hazard: '철골 부재 조립 시 볼트 체결 부족으로 구조물 무너짐', improvement: '철골 부재의 접합부는 구조내력을 가질 수 있도록 볼트 체결 철저', regulation: '-', regulationKey: undefined },
              { hazard: '접합부 체결 전 걸이용 로프 해체에 따른 부재 낙하', improvement: '접합부를 견고하게 조립하기 전 걸이용 로프 해체 금지', regulation: '-', regulationKey: undefined },
              { hazard: '철골 인양 시 수평불량에 의해 철골 충돌 및 편심하중에 의한 로프 파단', improvement: '철골 부재 인양 시 2줄 걸이 결속에 의한 수평 유지', regulation: '산업안전보건기준에 관한 규칙 제333조(조립·해체 등 작업 시의 준수사항)', regulationKey: 'SR_333' },
              { hazard: '가조립된 철골 부재의 무너짐', improvement: '가조립된 철골 부재의 무너짐 방지 와이어 설치', regulation: '-', regulationKey: undefined },
              { hazard: '후크 해지장치 미설치에 의해 철골 인양 중 인양로프가 후크에서 탈락', improvement: '이동식 크레인 해지장치 사용', regulation: '산업안전보건기준에 관한 규칙 제149조(해지장치의 사용)', regulationKey: 'SR_149' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '안전대 미착용하고 철골빔 상에서 이동 및 작업 중 추락 / 승하강 시 추락', improvement: '1. 철골빔 상에 안전대 부착설비 설치 및 안전대 체결하고 이동 실시 및 철골 구조물에 추락방지망 설치\n2. 승하강용 통로 확보(트랩 설치 등)\n3. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
              { hazard: '안전통로가 미설치된 철골과 철골 사이를 건너서 근로자가 이동 중 추락', improvement: '1. 안전 통로 설치\n2. 장애물 제거\n3. 통로 구획', regulation: '산업안전보건기준에 관한 규칙 제22조(통로의 설치)', regulationKey: 'SR_22' },
              { hazard: '승강 트랩이 미설치된 철골 기둥에 무리하게 승강 중 추락', improvement: '철골 기둥에는 견고한 승강용 트랩설치', regulation: '-', regulationKey: undefined },
              { hazard: '철골빔 상부에 안전대 부착설비 미설치로 추락', improvement: '1. 높이 2m 이상 안전대 부착설비 설치\n2. 안전대 및 부속설비 이상 유무 작업 전 점검', regulation: '산업안전보건기준에 관한 규칙 제44조(안전대의 부착설비 등)', regulationKey: 'SR_44' },
              { hazard: '철골 부재 하부에 추락방지망 미설치로 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
              { hazard: '철골 기둥에 수직 승강용 안전대 걸이용 로프 미설치 추락', improvement: '철골 기둥에는 수직 승강용 안전대 걸이용 로프 설치', regulation: '-', regulationKey: undefined },
              { hazard: '철골 부재 조립 작업 중 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '철골 부재 볼트, 용접 작업 중 감전', improvement: '1. 철골 부재 볼트, 용접 작업 중 절연장갑 및 가설전선 누전, 피복손상 등 확인\n2. 피복 절연조치 실시\n3. 접지 상태 확인', regulation: '산업안전보건기준에 관한 규칙 제313조(배선 등의 절연피복 등)', regulationKey: 'SR_313' },
            ]
          }
        ]
      },
      {
        stepTitle: '데크플레이트 설치',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '데크플레이트 상부에 중량물을 과적재하여 데크플레이트 붕괴', improvement: '중량물 과적재 금지', regulation: '-', regulationKey: undefined },
              { hazard: '데크플레이트 설치하고 단부 가용접 미실시하여 데크플레이트 탈락, 낙하', improvement: '데크플레이트 설치 후 가용접 철저히 실시', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '안전모, 안전대 등 개인보호구 미착용하고 작업 중 부딪히거나 추락', improvement: '1. 보호구(안전모, 안전화) 지급\n2. 보호구(안전모, 안전화) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
              { hazard: '데크플레이트 상에서 이동 또는 작업 중 개구부, 슬래브 단부로 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)\n3. 개구부 주변 추락방지 난간, 덮개 등 설치\n4. 개구부 표시', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)\n산업안전보건기준에 관한 규칙 제43조(개구부 등의 방호 조치)', regulationKey: 'SR_42\nSR_43' },
              { hazard: '가설 통로가 미설치되어 데크플레이트 설치장소로 근로자가 무리하게 이동 중 추락', improvement: '가설통로 설치', regulation: '산업안전보건기준에 관한 규칙 제23조(가설통로의 구조)', regulationKey: 'SR_23' },
              { hazard: '데크플레이트 조립도, 작업순서 미작성에 의한 개구부 다수 발생', improvement: '개구부가 최소화되도록 설치', regulation: '-', regulationKey: undefined },
              { hazard: '데크플레이트 설치 하부에 추락방지망 미설치로 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '데크플레이트 용접 시 용접기 누전에 의한 감전', improvement: '1. 전기 기계·기구의 금속제 외함, 금속제 외피 및 철대 접지\n2. 이중절연구조', regulation: '산업안전보건기준에 관한 규칙 제302조(전기 기계·기구의 접지)', regulationKey: 'SR_302' },
            ]
          },
          {
            categoryTitle: '화재/ 폭발 위험',
            safetyItems: [
              { hazard: '철골, 데크플레이트 용접 작업 중 화재', improvement: '1. 소화설비 설치, 소화기 비치\n2. 화기작업에 따른 인근 가연성물질에 대한 방호조치\n3. 용접 불티 비산방지 덮개 비치\n4. 인화성 액체의 증기 및 인화성 가스가 남아있지 않도록 환기 등의 조치\n5. 작업반경 11m 이내에 가연성 물질이 있는 경우 화재감시자 배치', regulation: '산업안전보건기준에 관한 규칙 제243조(소화설비)\n산업안전보건기준에 관한 규칙 제241조(화재위험작업 시의 준수사항)\n산업안전보건기준에 관한 규칙 제241조의2(화재감시자)', regulationKey: 'SR_243\nSR_241\nSR_241_2' },
            ]
          }
        ]
      }
    ]
  },
  '조적, 미장 및 견출 작업': {
    processAnalysis: [
      {
        stepTitle: '자재반입 및 운반',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '지게차로 자재 인양 시 노면 돌출물 등에 지게차가 흔들리면서 자재 낙하', improvement: '1. 유도자 배치\n2. 지반의 부동침하 방지\n3. 갓길 붕괴 방지', regulation: '산업안전보건기준에 관한 규칙 제171조(전도 등의 방지)', regulationKey: 'SR_171' },
              { hazard: '지게차로 자재 인양 시 자재 낙하', improvement: '1. 백레스트 설치\n2. 지게차 운전원의 시야 확보\n3. 자재 결속 등 고정 조치', regulation: '산업안전보건기준에 관한 규칙 제181조(백레스트)', regulationKey: 'SR_181' },
              { hazard: '운반차량은 바퀴에 구름방지용 쐐기 미설치로 차량 전복', improvement: '1. 작업장 정리정돈\n2. 전도예방조치 (고정)', regulation: '산업안전보건기준에 관한 규칙 제3조(전도의 방지)', regulationKey: 'SR_3' },
              { hazard: '벽돌 등 자재 적재 불량으로 편심하중에 의한 붕괴', improvement: '1. 튼튼한 기반 위에 적재\n2. 불안정한 높이로 적재 금지\n3. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '벽돌 하역 중 벽돌 낙하', improvement: '섬유로프 등 점검 및 교체', regulation: '산업안전보건기준에 관한 규칙 제388조(사용 전 점검 등)', regulationKey: 'SR_388' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '지게차 등으로 인양 운반 시 경고 미실시에 의해 근로자와 충돌', improvement: '1. 후진경보기, 후방감지기 설치', regulation: '산업안전보건기준에 관한 규칙 제179조(전조등 등의 설치)', regulationKey: 'SR_179' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '리프트 탑승구에서 리어카로 벽돌 운반 중 추락', improvement: '1. 리어카로 벽돌 운반 시 낙하 방지조치\n2. 리프트 탑승구 방호조치', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '공간 및 이동통로',
            safetyItems: [
              { hazard: '자재를 통행로에 적재하여 근로자 통행 중 전도', improvement: '1. 안전 통로 확보\n2. 장애물 제거\n3. 통로구획', regulation: '산업안전보건기준에 관한 규칙 제22조(통로의 설치)', regulationKey: 'SR_22' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '개인보호구 미착용', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '조적 시공',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '벽돌 블록 쌓기용 비계를 벽돌 위에 불안전하게 설치하여 작업 중 전도', improvement: '1. 튼튼한 기반 위에 비계 설치\n2. 높이가 적합한 작업발판 설치', regulation: '-', regulationKey: undefined },
              { hazard: '벽돌, 블록을 불안전하게 적재하여 자재 낙하', improvement: '1. 튼튼한 기반 위에 적재\n2. 불안정한 높이로 적재 금지\n3. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
              { hazard: '1일 쌓기 높이 미준수로 벽돌 블럭 쌓기 중 붕괴', improvement: '1. 시방 준수\n2. 1일 쌓기 높이 준수', regulation: '-', regulationKey: undefined },
              { hazard: '블록 적재 시 전도, 낙하', improvement: '1. 튼튼한 기반 위에 적재\n2. 불안정한 높이로 적재 금지\n3. 편하중이 생기지 않도록 할 것', regulation: '산업안전보건기준에 관한 규칙 제393조(화물의 적재)', regulationKey: 'SR_393' },
            ]
          },
          {
            categoryTitle: '넘어짐(미끄러짐, 걸림, 헛디딤)',
            safetyItems: [
              { hazard: '조적 작업장 주변 정리정돈 미실시로 벽돌 등에 걸려 넘어짐', improvement: '작업장 정리정돈 및 청소', regulation: '산업안전보건기준에 관한 규칙 제3조(전도의 방지)', regulationKey: 'SR_3' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '고소 작업 시 작업발판 미설치 추락', improvement: '1. 작업발판 설치\n2. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
              { hazard: '벽돌쌓기 작업 중 개구부로 추락', improvement: '1. 개구부 난간, 덮개 등 설치\n2. 개구부 표시\n3. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제43조(개구부 등의 방호 조치)', regulationKey: 'SR_43' },
              { hazard: '이동식 비계에 안전난간대 및 승강사다리 미설치하여 작업 중 추락', improvement: '1. 바퀴의 고정 (브레이크, 쐐기, 아웃트리거 설치)\n2. 안전난간 설치\n3. 작업발판 최대적재하중 250kg 초과 금지\n4. 승강로 확보(사다리형 문형주 사용 등)', regulation: '산업안전보건기준에 관한 규칙 제68조(이동식비계)', regulationKey: 'SR_68' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '안전모, 안전화 미착용', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '야간 작업 시 투광등 누전에 의한 감전', improvement: '1. 폐쇄형 외함 구조\n2. 방호망이나 절연 덮개 설치\n3. 표지판 부착\n4. 전기 기계·기구의 금속제 외함, 금속제 외피 및 철대 접지\n5. 이중절연구조\n6. 감전방지용 누전차단기 설치', regulation: '산업안전보건기준에 관한 규칙 제301조(전기 기계·기구 등의 충전부 방호)\n산업안전보건기준에 관한 규칙 제302조(전기 기계·기구의 접지)\n산업안전보건기준에 관한 규칙 제304조(누전차단기에 의한 감전방지)', regulationKey: 'SR_301\nSR_302\nSR_304' },
            ]
          }
        ]
      },
      {
        stepTitle: '미장 및 견출시공',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '이동식비계 하부에 각재를 연결하여 사용 중 각재가 부러지면서 이동식비계 전도', improvement: '이동식비계에 각재 등 이질 재료와 연결하여 사용금지', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '고체(분진)',
            safetyItems: [
              { hazard: '그라인딩 작업 시 분진 비산', improvement: '1. 호흡용 보호구 지급 및 착용\n2. 안면 보호구 지급 착용', regulation: '산업안전보건기준에 관한 규칙 제617조(호흡용 보호구의 지급 등)', regulationKey: 'SR_617' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '비계 및 작업발판 설치 불량으로 인한 작업 중 추락', improvement: '1. 비계 높이가 2m 이상인 작업장소 작업발판 설치\n- 발판재료는 견고한 것\n- 작업발판의 폭은 40cm 이상, 발판재료간의 틈 3cm 이하\n- 추락위험장소 안전난간 설치 (다만, 안전난간 설치 곤란 시에 안전방망 설치나 안전대 착용)\n- 작업발판의 지지물은 파괴우려 없는 것 사용\n- 작업발판재료는 둘 이상의 지지물에 연결하거나 고정\n- 작업발판 이동 시 위험 방지 조치', regulation: '산업안전보건기준에 관한 규칙 제56조(작업발판의 구조)', regulationKey: 'SR_56' },
              { hazard: '외벽 견출 작업 중 달비계 로프가 풀리면서 추락', improvement: '1. 보조로프 + 로립(수직 추락방지대 착용)\n2. 안전난간 설치(근로자 안전대 착용)\n3. 외벽 작업용 공도구 사전 점검 철저', regulation: '산업안전보건기준에 관한 규칙 제63조(달비계의 구조)', regulationKey: 'SR_63' },
              { hazard: '말비계를 계단실 등 경사진 곳에 설치하고 사용 중 추락', improvement: '1. 지주부재 하단 미끄럼 방지조치\n2. 계단실 등 경사진 곳에 작업발판은 비계 등으로 설치, 말비계 사용금지', regulation: '산업안전보건기준에 관한 규칙 제67조(말비계)', regulationKey: 'SR_67' },
              { hazard: '주변의 개구부 등은 덮개 미설치로 추락', improvement: '1. 개구부 난간 등 설치\n2. 개구부 표시\n3. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제43조(개구부 등의 방호 조치)', regulationKey: 'SR_43' },
            ]
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '핸드그라인더, 시멘트 몰탈 비빔용 기구 사용 시 감전', improvement: '1. 감전방지용 누전차단기 설치\n2. 이중절연구조 또는 접지', regulation: '산업안전보건기준에 관한 규칙 제304조(누전차단기에 의한 감전방지)', regulationKey: 'SR_304' },
              { hazard: '야간 작업 시 투광등 사용 중 외함에 누전되어 감전', improvement: '1. 폐쇄형 외함 구조\n2. 방호망이나 절연덮개 설치\n3. 표지판 부착\n4. 전기 기계·기구의 금속제 외함, 금속제 외피 및 철대 접지\n5. 이중절연구조\n6. 감전방지용 누전차단기 설치', regulation: '산업안전보건기준에 관한 규칙 제301조(전기 기계·기구 등의 충전부 방호)\n산업안전보건기준에 관한 규칙 제302조(전기 기계·기구의 접지)\n산업안전보건기준에 관한 규칙 제304조(누전차단기에 의한 감전방지)', regulationKey: 'SR_301\nSR_302\nSR_304' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '개인보호구 미착용하고 작업 중 낙하, 추락', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      }
    ]
  },
  '방수 작업': {
    processAnalysis: [
      {
        stepTitle: '방수면처리, 방수 및 보호몰탈 등 시공',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '말비계 위에서 작업 중 전도', improvement: '1. 지주부재 하단 미끄럼 방지조치\n2. 말비계 발판폭 40cm 이상 확보\n3. 지주부재 결함 유무 확인 점검', regulation: '산업안전보건기준에 관한 규칙 제67조(말비계)', regulationKey: 'SR_67' },
            ]
          },
          {
            categoryTitle: '가스',
            safetyItems: [
              { hazard: '토치 등 화기 사용 시 근로자 화상', improvement: '1. 고열에 의한 화상 위험이 큰 경우 방열복 지급\n2. 화상약 등 구급용구 비치\n3. 화기작업에 따른 인근 가연성물질에 대한 방호조치\n4. 용접 불티 비산방지 덮개 비치\n5. 인화성 액체의 증기 및 인화성 가스가 남아있지 않도록 환기 등의 조치\n6. 작업반경 11m이내에 가연성 물질이 있는 경우 화재감시자 배치', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)\n산업안전보건기준에 관한 규칙 제82조(구급용구)\n산업안전보건기준에 관한 규칙 제241조(화재위험작업 시의 준수사항)\n산업안전보건기준에 관한 규칙 제241조의2(화재감시자)', regulationKey: 'SR_32\nSR_82\nSR_241\nSR_241_2' },
            ]
          },
          {
            categoryTitle: '고체(분진)',
            safetyItems: [
              { hazard: '보안경 미착용하고 망치를 사용한 바탕면 처리시 비산물에 의한 안구 손상', improvement: '1. 보호구(보안경 등) 지급\n2. 보호구(보안경 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '안전모, 안전화 등 개인보호구 미착용', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '방수 작업 중 이동식비계에 작업발판 및 난간 설치 불량에 의한 추락', improvement: '1. 바퀴의 고정(브레이크, 쐐기, 아웃트리거 설치)\n2. 안전난간 설치\n3. 작업발판 최대적재하중 250kg 초과 금지', regulation: '산업안전보건기준에 관한 규칙 제68조(이동식비계)', regulationKey: 'SR_68' },
              { hazard: '작업장 주변부에 안전난간대 등 방호 조치 미실시로 작업 중 추락', improvement: '1. 개구부 난간 등 설치\n2. 높이 2m이상 안전대 부착설비 설치\n3. 안전대 및 부속설비 이상 유무 작업 전 점검', regulation: '산업안전보건기준에 관한 규칙 제43조(개구부 등의 방호 조치)\n산업안전보건기준에 관한 규칙 제44조(안전대의 부착설비 등)', regulationKey: 'SR_43\nSR_44' },
              { hazard: '방수 작업 중 개구부로 추락', improvement: '1. 개구부 난간 등 설치\n2. 개구부 표시\n3. 안전방망 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제43조(개구부 등의 방호 조치)', regulationKey: 'SR_43' },
              { hazard: '방수 작업 중 사다리에서 추락', improvement: '1. 사다리 2인 1조 작업\n2. 이동식 틀비계 사용', regulation: '-', regulationKey: undefined },
            ]
          },
          {
            categoryTitle: '화재/폭발 위험',
            safetyItems: [
              { hazard: '인화성, 가연성 자재 주변에서 화기 사용 중 화재', improvement: '1. 환기가 충분하지 않은 상태에서 전기기계·기구를 작동 금지\n2. 화기·기계·기구 및 공구 등 사용금지\n3. 소화기 등 소화설비 설치', regulation: '산업안전보건기준에 관한 규칙 제231조(인화성 액체 등을 수시로 취급하는 장소)\n산업안전보건기준에 관한 규칙 제239조(위험물 등이 있는 장소에서 화기 등의 사용금지)\n산업안전보건기준에 관한 규칙 제243조(소화설비)', regulationKey: 'SR_231\nSR_239\nSR_243' },
            ]
          },
          {
            categoryTitle: '질식위험·산소결핍',
            safetyItems: [
              { hazard: '지하 밀폐공간에서 방수 작업 중 유독가스 또는 산소 부족으로 의한 질식', improvement: '1. 송기마스크나 방독마스크 지급 착용\n2. 환기설비 설치로 환기 조치\n3. 밀폐작업 프로그램 수립\n4. 밀폐공간 작업자 출입관리 철저\n5. 주기적 가스농도 측정', regulation: '산업안전보건기준에 관한 규칙 제450조(호흡용 보호구의 지급 등)', regulationKey: 'SR_450' },
            ]
          }
        ]
      }
    ]
  },
  '석재 및 타일 붙임': {
    processAnalysis: [
      {
        stepTitle: '자재반입, 운반',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '석재 등 중량물 운반 시 협착', improvement: '하역 운반기계·운반 용구 사용', regulation: '산업안전보건기준에 관한 규칙 제385조(중량물 취급)', regulationKey: 'SR_385' },
            ]
          },
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '자재 인양 중 인양로프 파손에 의한 자재 낙하', improvement: '1. 자재 인양로프는 인양물의 중량을 충분히 지지할 수 있는 견고한 것 사용\n2. 안전계수 기준 준수\n3. 최대 허용하중 등의 표시\n4. 인양로프 사용 전 점검', regulation: '산업안전보건기준에 관한 규칙 제163조(와이어로프 등 달기구의 안전계수)', regulationKey: 'SR_163' },
              { hazard: '윈치 이용하여 자재 운반 중 석재가 인양로프에서 탈락', improvement: '1. 석재 등 자재 인양 시 낙하되지 않도록 결속 철저\n2. 운반자재가 작은 경우 박스에 담아 운반', regulation: '-', regulationKey: undefined },
              { hazard: '외부비계 및 발판 상에 석재 등 과적재로 비계 붕괴', improvement: '외부비계 및 발판 상에는 작업에 필요한 양만큼의 자재만 적재', regulation: '산업안전보건기준에 관한 규칙 제55조(작업발판의 최대적재하중)', regulationKey: 'SR_55' },
            ]
          }
        ]
      },
      {
        stepTitle: '석재 및 타일 붙임',
        categories: [
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '이동식비계에서 작업 중 비계의 불시 이동 또는 전도에 의한 추락', improvement: '1. 바퀴의 고정(브레이크, 쐐기, 아웃트리거 설치)\n2. 안전난간 설치\n3. 작업발판 최대적재하중 250kg 초과 금지', regulation: '산업안전보건기준에 관한 규칙 제68조(이동식비계)', regulationKey: 'SR_68' },
              { hazard: '안전대 미착용하고 외부비계 작업발판에서 작업 중 추락', improvement: '외부비계 작업발판 단부에 안전난간대 설치 및 안전대 착용', regulation: '산업안전보건기준에 관한 규칙 제13조(안전난간의 구조 및 설치요건)', regulationKey: 'SR_13' },
              { hazard: '외부 작업 시 달비계 로프 파손에 의한 추락', improvement: '1. 보조로프 + 로립(수직 추락방지대 착용)\n2. 안전난간 설치(근로자 안전대 착용)', regulation: '산업안전보건기준에 관한 규칙 제63조(달비계의 구조)', regulationKey: 'SR_63' },
            ]
          },
          {
            categoryTitle: '조직안전문화',
            safetyItems: [
              { hazard: '안전모 등 개인보호구 미착용하고 작업 중 부딪히거나 추락', improvement: '1. 보호구(안전모, 안전화 등) 지급\n2. 보호구(안전모, 안전화 등) 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          }
        ]
      },
      {
        stepTitle: '타일 줄눈, 코킹시공',
        categories: [
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '사다리를 작업발판으로 사용 중 추락', improvement: '사다리를 작업발판으로 사용금지, 이동식비계 설치하여 작업', regulation: '-', regulationKey: undefined },
              { hazard: '이동식 비계에 안전난간 미설치하여 작업 중 추락', improvement: '이동식비계에 작업발판 단부에 안전난간대 설치', regulation: '산업안전보건기준에 관한 규칙 제13조(안전난간의 구조 및 설치요건)', regulationKey: 'SR_13' },
            ]
          }
        ]
      }
    ]
  },
  '지장물 조사 및 이설 작업': {
    processAnalysis: [
      {
        stepTitle: '지장물 조사 굴착',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '굴착 중 지장물(가스관, 전력선 등) 파손에 의한 폭발, 화재, 감전', improvement: '굴착 전 지장물 관리자와 협의하여 매설위치, 깊이 등 사전조사 철저 및 시험 굴착 실시', regulation: '산업안전보건기준에 관한 규칙 제341조(매설물 등 파손에 의한 위험방지)', regulationKey: 'SR_341' },
              { hazard: '굴착면 붕괴에 의한 매몰', improvement: '지반 종류에 따른 굴착면 기울기 기준 준수, 흙막이 지보공 설치', regulation: '산업안전보건기준에 관한 규칙 제338조(굴착면의 기울기 기준)', regulationKey: 'SR_338' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '굴착기 선회 시 작업자 또는 구조물과 충돌', improvement: '작업반경 내 출입금지 조치, 유도자 배치하여 장비 유도', regulation: '산업안전보건기준에 관한 규칙 제200조(접촉 방지)', regulationKey: 'SR_200' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '굴착면 상부 단부에서 작업 중 추락', improvement: '굴착 깊이 2m 이상 시 안전난간, 덮개 등 추락방지시설 설치', regulation: '산업안전보건기준에 관한 규칙 제42조(추락의 방지)', regulationKey: 'SR_42' },
            ]
          }
        ]
      },
      {
        stepTitle: '지장물 보호, 보강',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '보호, 보강 작업 중 공구, 자재 등 낙하', improvement: '작업발판에 발끝막이판 설치, 작업 하부 출입 통제', regulation: '산업안전보건기준에 관한 규칙 제14조(낙하물에 의한 위험의 방지)', regulationKey: 'SR_14' },
            ]
          },
          {
            categoryTitle: '감전 (안전전압초과)',
            safetyItems: [
              { hazard: '노출된 전력선 근접 작업 중 감전', improvement: '작업 전 전력선 차단 조치, 부득이한 경우 절연용 방호구 설치 및 이격거리 유지', regulation: '산업안전보건기준에 관한 규칙 제321조(충전전로에서의 전기작업)', regulationKey: 'SR_321' },
            ]
          },
          {
            categoryTitle: '추락위험 부분',
            safetyItems: [
              { hazard: '굴착 내부에서 지장물 보강 작업 중 추락 또는 붕괴된 토사에 매몰', improvement: '안전한 작업발판 설치, 흙막이 지보공 안전성 확인 후 작업 실시', regulation: '산업안전보건기준에 관한 규칙 제56조(작업발판의 구조)', regulationKey: 'SR_56' },
            ]
          }
        ]
      },
      {
        stepTitle: '지장물 이설',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '크레인으로 지장물(전주, 관로 등) 인양 중 줄걸이 불량으로 낙하', improvement: '2줄걸이 원칙 준수, 와이어로프 상태 점검 및 인양 작업계획서에 따라 작업', regulation: '산업안전보건기준에 관한 규칙 제38조(사전조사 및 작업계획서의 작성 등)', regulationKey: 'SR_38' },
              { hazard: '인양 장비(크레인 등)의 지반 침하로 인한 전도', improvement: '장비 설치 전 지내력 확인 및 아웃트리거에 견고한 받침목 사용', regulation: '산업안전보건기준에 관한 규칙 제199조(전도 등의 방지)', regulationKey: 'SR_199' },
            ]
          },
          {
            categoryTitle: '감전 (안전전압초과)',
            safetyItems: [
              { hazard: '전력선 이설 작업 중 활선 상태에서 작업하여 감전', improvement: '작업 전 정전 조치 철저히 시행, 유자격자에 의한 작업 수행', regulation: '산업안전보건기준에 관한 규칙 제318조(전기작업자의 제한)', regulationKey: 'SR_318' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '인양물이 흔들리면서 주변 작업자 또는 구조물과 충돌', improvement: '보조로프(tag line)를 사용하여 인양물의 흔들림 제어, 신호수 배치', regulation: '산업안전보건기준에 관한 규칙 제40조(신호)', regulationKey: 'SR_40' },
            ]
          }
        ]
      },
      {
        stepTitle: '지장물 되메움',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '되메움 토사 운반 차량, 굴착기 등 장비의 전도 또는 추락', improvement: '굴착 단부와 안전거리 확보, 유도자 배치하여 장비 유도', regulation: '산업안전보건기준에 관한 규칙 제344조(굴착기계등의 유도)', regulationKey: 'SR_344' },
              { hazard: '되메움 작업 중 이설된 지장물 파손', improvement: '지장물 주변은 인력 또는 소형 장비를 사용하여 단계적으로 다짐 및 되메움 실시', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해ㆍ위험 방지 업무 등)', regulationKey: 'SR_35' },
            ]
          },
          {
            categoryTitle: '충돌위험 부분',
            safetyItems: [
              { hazard: '덤프트럭 후진 또는 굴착기 선회 중 주변 작업자와 충돌', improvement: '후방영상장치, 경보음 작동 확인 및 신호수 배치', regulation: '산업안전보건기준에 관한 규칙 제172조(접촉의 방지)', regulationKey: 'SR_172' },
            ]
          }
        ]
      }
    ]
  },
  '위험기계기구 작업': {
    processAnalysis: [
      {
        stepTitle: '목재 가공용 둥근톱',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '작업 중 톱날에 신체 일부 접촉 또는 말려 들어감', improvement: '톱날 접촉 예방장치(안전덮개) 설치 및 반발 예방장치(분할날) 설치', regulation: '산업안전보건기준에 관한 규칙 제106조(날접촉 예방장치)', regulationKey: 'SR_106' },
              { hazard: '장갑 착용 중 회전하는 톱날에 말려 들어감', improvement: '회전체 작업 시 면장갑 등 말려 들어갈 위험이 있는 장갑 착용 금지', regulation: '산업안전보건기준에 관한 규칙 제95조(장갑의 사용 금지)', regulationKey: 'SR_95' },
            ],
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '전기설비 누전으로 인한 감전', improvement: '접지 실시 및 누전차단기 연결하여 사용', regulation: '산업안전보건기준에 관한 규칙 제302조(전기 기계ㆍ기구의 접지)\n산업안전보건기준에 관한 규칙 제304조(누전차단기에 의한 감전방지)', regulationKey: 'SR_302\nSR_304' },
            ],
          },
        ],
      },
      {
        stepTitle: '연삭기',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '연삭숫돌 파괴로 인한 파편 비산', improvement: '작업 시작 전 1분, 연삭숫돌 교체 후 3분 이상 시운전하여 이상 유무 확인. 연삭숫돌 덮개 설치', regulation: '산업안전보건기준에 관한 규칙 제114조(회전시험 중의 위험 방지)\n산업안전보건기준에 관한 규칙 제122조(연삭숫돌의 덮개 등)', regulationKey: 'SR_114\nSR_122' },
            ],
          },
          {
            categoryTitle: '고체(분진)',
            safetyItems: [
              { hazard: '연삭 작업 중 발생하는 분진 및 파편에 의한 호흡기 질환 및 안구 손상', improvement: '방진마스크, 보안경 등 개인보호구 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ]
          },
        ],
      },
      {
        stepTitle: '공기압축기',
        categories: [
          {
            categoryTitle: '화재/폭발 위험',
            safetyItems: [
              { hazard: '압력방출장치 미설치 또는 기능 불량으로 인한 압력용기 파열', improvement: '압력방출장치 설치 및 주기적 기능 점검', regulation: '-', regulationKey: undefined },
            ],
          },
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '회전하는 벨트, 풀리 등에 신체 일부가 끼임', improvement: '덮개 또는 울 등 방호장치 설치', regulation: '산업안전보건기준에 관한 규칙 제87조(원동기ㆍ회전축 등의 위험 방지)', regulationKey: 'SR_87' },
            ]
          },
        ],
      },
      {
        stepTitle: '철근절단기 및 절곡기',
        categories: [
          {
            categoryTitle: '위험한 표면(절단, 베임, 긁힘)',
            safetyItems: [
              { hazard: '작동 중인 절단날에 신체 일부 접촉', improvement: '날 부분에 덮개 등 방호장치 설치 및 작업 시 안전거리 확보', regulation: '산업안전보건기준에 관한 규칙 제87조(원동기ㆍ회전축 등의 위험 방지)', regulationKey: 'SR_87' },
            ],
          },
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '절곡기 가공점에 손가락 등 신체 일부 끼임', improvement: '작업점 방호장치 설치 및 수공구 사용', regulation: '-', regulationKey: undefined },
            ],
          },
        ],
      },
      {
        stepTitle: '이동식 발전기',
        categories: [
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '누전으로 인한 감전', improvement: '외함 접지 실시 및 누전차단기 설치', regulation: '산업안전보건기준에 관한 규칙 제302조(전기 기계ㆍ기구의 접지)\n산업안전보건기준에 관한 규칙 제304조(누전차단기에 의한 감전방지)', regulationKey: 'SR_302\nSR_304' },
            ],
          },
          {
            categoryTitle: '가스',
            safetyItems: [
              { hazard: '밀폐된 공간에서 사용 시 배기가스 중독', improvement: '환기가 잘되는 옥외에 설치하여 사용', regulation: '산업안전보건기준에 관한 규칙 제619조(밀폐공간 작업 프로그램의 수립ㆍ시행)', regulationKey: 'SR_619' },
            ],
          },
        ],
      },
      {
        stepTitle: '그라우팅장비',
        categories: [
          {
            categoryTitle: '기계(설비)의 낙하, 비래, 전복, 붕괴, 전도위험 부분',
            safetyItems: [
              { hazard: '고압호스 연결부 탈락 또는 호스 파열로 인한 내용물 비산', improvement: '작업 시작 전 호스 및 연결부 상태 점검, 작업 압력 준수', regulation: '산업안전보건기준에 관한 규칙 제35조(관리감독자의 유해ㆍ위험 방지 업무 등)', regulationKey: 'SR_35' },
            ],
          },
          {
            categoryTitle: '고체(분진)',
            safetyItems: [
              { hazard: '그라우팅 재료(시멘트 등) 분진 및 피부 접촉', improvement: '방진마스크, 보안경, 보호장갑 등 개인보호구 착용', regulation: '산업안전보건기준에 관한 규칙 제32조(보호구의 지급 등)', regulationKey: 'SR_32' },
            ],
          },
        ],
      },
      {
        stepTitle: '몰탈 믹서기',
        categories: [
          {
            categoryTitle: '협착위험 부분(감김, 끼임)',
            safetyItems: [
              { hazard: '회전하는 날개에 손, 삽 등 끼임', improvement: '믹서 상부에 격자형 덮개 설치, 운전 중 내부 청소 및 이물질 제거 금지', regulation: '산업안전보건기준에 관한 규칙 제87조(원동기ㆍ회전축 등의 위험 방지)', regulationKey: 'SR_87' },
            ],
          },
          {
            categoryTitle: '감전(안전전압초과)',
            safetyItems: [
              { hazard: '누전으로 인한 감전', improvement: '접지 실시 및 누전차단기 연결', regulation: '산업안전보건기준에 관한 규칙 제304조(누전차단기에 의한 감전방지)', regulationKey: 'SR_304' },
            ],
          },
        ],
      },
      {
        stepTitle: '열풍기',
        categories: [
          {
            categoryTitle: '화재/폭발 위험',
            safetyItems: [
              { hazard: '과열 또는 주변 가연물에 의한 화재', improvement: '주변 가연물 제거 및 소화기 비치, 과열방지장치 설치 및 기능 점검', regulation: '산업안전보건기준에 관한 규칙 제241조(화재위험작업 시의 준수사항)', regulationKey: 'SR_241' },
            ],
          },
          {
            categoryTitle: '가스',
            safetyItems: [
              { hazard: '밀폐된 공간에서 사용 시 배기가스로 인한 질식, 중독', improvement: '환기 철저 또는 옥외 사용, 작업 전 산소 및 유해가스 농도 측정', regulation: '산업안전보건기준에 관한 규칙 제619조의2(산소 및 유해가스 농도의 측정)', regulationKey: 'SR_619_2' },
            ],
          },
        ],
      },
    ]
  }
};