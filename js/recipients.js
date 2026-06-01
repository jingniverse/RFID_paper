/**
 * 시연용 가상 수급자 & 요양보호사 고정 목록 설정 파일 (recipients_demo.js)
 * 
 * [주의] 본 파일은 임원 발표 및 데모 시연 전용으로 제작된 가짜 데이터셋입니다.
 * 실제 수급자들의 개인정보가 포함되어 있지 않아 발표 및 시연 시 매우 안전합니다.
 */

var INITIAL_RECIPIENTS_TIMESTAMP = Date.now();

var INITIAL_RECIPIENTS = [
  {
    "id": "demo_park_younghee",
    "name": "박영희",
    "birth": "510725",
    "grade": "1",
    "cert": "L9876543210",
    "caregiver": "최요양",
    "isDementia": false,
    "template": {
      "totalTime": "180",
      "startTime": "09:00",
      "endTime": "12:00",
      "serviceMinutes": [
        "80", // [0] 신체활동 지원
        "", // [1] 인지활동 - 인지자극
        "", // [2] 인지활동 - 일상함께
        "", // [3] 인지관리 - 행동변화
        "40", // [4] 정서지원 - 말벗/격려
        "60"  // [5] 가사 및 일상생활
      ],
      "checkboxes": [
        true, // [0] 개인위생 (chk-hygiene)
        false, // [1] 몸 씻기 도움
        true, // [2] 식사도움
        false, // [3] 체위변경
        true, // [4] 이동도움
        true, // [5] 화장실 이용 (chk-toilet)
        true, // [6] 가사 및 일상생활 (chk-housework)
        false  // [7] 개인활동지원
      ],
      "subCheckboxes": [
        true, // [0] [개인위생] 옷 갈아입기
        true, // [1] [개인위생] 세면 도움
        false, // [2] [개인위생] 구강 청결
        false, // [3] [개인위생] 몸단장 도움
        false, // [4] [개인위생] 기타
        true, // [5] [화장실] 화장실
        false, // [6] [화장실] 이동변기
        false, // [7] [화장실] 기저귀 교환
        false, // [8] [화장실] 기타
        true, // [9] [가사] 식사 준비
        true, // [10] [가사] 청소 및 정리정돈
        false, // [11] [가사] 세탁
        false  // [12] [가사] 기타
      ],
      "subOtherTexts": [
        "", // [0] 개인위생 기타내용
        "", // [1] 화장실 기타내용
        ""  // [2] 가사 및 정리 기타내용
      ],
      "numBoxes": [
        "2", // [0] 신체기능 (1:호전, 2:유지, 3:악화)
        "2", // [1] 식사기능 (1:호전, 2:유지, 3:악화)
        "2"  // [2] 인지기능 (1:호전, 2:유지, 3:악화)
      ],
      "feces": "0",
      "urine": "0",
      "note": "표준 요양 서비스 정상 제공 완료"
    }
  },
  {
    "id": "demo_hong_gildong",
    "name": "홍길동",
    "birth": "450515",
    "grade": "3",
    "cert": "L1234567890",
    "caregiver": "김요양",
    "isDementia": false,
    "template": {
      "totalTime": "180",
      "startTime": "09:00",
      "endTime": "12:00",
      "serviceMinutes": [
        "60", // [0] 신체활동 지원
        "", // [1] 인지활동 - 인지자극
        "", // [2] 인지활동 - 일상함께
        "", // [3] 인지관리 - 행동변화
        "40", // [4] 정서지원 - 말벗/격려
        "80"  // [5] 가사 및 일상생활
      ],
      "checkboxes": [
        true, // [0] 개인위생 (chk-hygiene)
        false, // [1] 몸 씻기 도움
        true, // [2] 식사도움
        false, // [3] 체위변경
        true, // [4] 이동도움
        true, // [5] 화장실 이용 (chk-toilet)
        true, // [6] 가사 및 일상생활 (chk-housework)
        false  // [7] 개인활동지원
      ],
      "subCheckboxes": [
        true, // [0] [개인위생] 옷 갈아입기
        true, // [1] [개인위생] 세면 도움
        false, // [2] [개인위생] 구강 청결
        false, // [3] [개인위생] 몸단장 도움
        false, // [4] [개인위생] 기타
        true, // [5] [화장실] 화장실
        false, // [6] [화장실] 이동변기
        false, // [7] [화장실] 기저귀 교환
        false, // [8] [화장실] 기타
        true, // [9] [가사] 식사 준비
        true, // [10] [가사] 청소 및 정리정돈
        false, // [11] [가사] 세탁
        false  // [12] [가사] 기타
      ],
      "subOtherTexts": [
        "", // [0] 개인위생 기타내용
        "", // [1] 화장실 기타내용
        ""  // [2] 가사 및 정리 기타내용
      ],
      "numBoxes": [
        "2", // [0] 신체기능 (1:호전, 2:유지, 3:악화)
        "2", // [1] 식사기능 (1:호전, 2:유지, 3:악화)
        "2"  // [2] 인지기능 (1:호전, 2:유지, 3:악화)
      ],
      "feces": "0",
      "urine": "0",
      "note": "태그 오류로 인한 태그 내역 미 전송"
    }
  },
  {
    "id": "demo_kim_sunja",
    "name": "김순자",
    "birth": "481120",
    "grade": "4",
    "cert": "L2468135790",
    "caregiver": "박요양",
    "isDementia": true,
    "template": {
      "totalTime": "180",
      "startTime": "13:30",
      "endTime": "16:30",
      "serviceMinutes": [
        "40", // [0] 신체활동 지원
        "60", // [1] 인지활동 - 인지자극
        "", // [2] 인지활동 - 일상함께
        "20", // [3] 인지관리 - 행동변화
        "30", // [4] 정서지원 - 말벗/격려
        "30"  // [5] 가사 및 일상생활
      ],
      "checkboxes": [
        true, // [0] 개인위생 (chk-hygiene)
        false, // [1] 몸 씻기 도움
        false, // [2] 식사도움
        false, // [3] 체위변경
        true, // [4] 이동도움
        false, // [5] 화장실 이용 (chk-toilet)
        true, // [6] 가사 및 일상생활 (chk-housework)
        false  // [7] 개인활동지원
      ],
      "subCheckboxes": [
        true, // [0] [개인위생] 옷 갈아입기
        true, // [1] [개인위생] 세면 도움
        true, // [2] [개인위생] 구강 청결
        false, // [3] [개인위생] 몸단장 도움
        false, // [4] [개인위생] 기타
        false, // [5] [화장실] 화장실
        false, // [6] [화장실] 이동변기
        false, // [7] [화장실] 기저귀 교환
        false, // [8] [화장실] 기타
        true, // [9] [가사] 식사 준비
        true, // [10] [가사] 청소 및 정리정돈
        false, // [11] [가사] 세탁
        false  // [12] [가사] 기타
      ],
      "subOtherTexts": [
        "", // [0] 개인위생 기타내용
        "", // [1] 화장실 기타내용
        ""  // [2] 가사 및 정리 기타내용
      ],
      "numBoxes": [
        "2", // [0] 신체기능 (1:호전, 2:유지, 3:악화)
        "2", // [1] 식사기능 (1:호전, 2:유지, 3:악화)
        "2"  // [2] 인지기능 (1:호전, 2:유지, 3:악화)
      ],
      "feces": "0",
      "urine": "0",
      "note": "태그 오류로 인한 태그 내역 미 전송"
    }
  }
];

