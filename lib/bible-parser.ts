// 성경 책명 매핑 (풀네임 → 약어)
export const bibleBookMapping: { [key: string]: string } = {
  // 구약 (OT)
  창세기: "창",
  출애굽기: "출",
  레위기: "레",
  민수기: "민",
  신명기: "신",
  여호수아: "수",
  사사기: "삿",
  룻기: "룻",
  사무엘상: "삼상",
  사무엘하: "삼하",
  열왕기상: "왕상",
  열왕기하: "왕하",
  역대상: "대상",
  역대하: "대하",
  에스라: "스",
  느헤미야: "느",
  에스더: "에",
  욥기: "욥",
  시편: "시",
  잠언: "잠",
  전도서: "전",
  아가: "아",
  이사야: "사",
  예레미야: "렘",
  예레미야애가: "애",
  에스겔: "겔",
  다니엘: "단",
  호세아: "호",
  요엘: "욜",
  아모스: "암",
  오바디야: "옵",
  요나: "욘",
  미가: "미",
  나훔: "나",
  하박국: "합",
  스바냐: "습",
  학개: "학",
  스가랴: "슥",
  말라기: "말",

  // 신약 (NT)
  마태복음: "마",
  마가복음: "막",
  누가복음: "눅",
  요한복음: "요",
  사도행전: "행",
  로마서: "롬",
  고린도전서: "고전",
  고린도후서: "고후",
  갈라디아서: "갈",
  에베소서: "엡",
  빌립보서: "빌",
  골로새서: "골",
  데살로니가전서: "살전",
  데살로니가후서: "살후",
  디모데전서: "딤전",
  디모데후서: "딤후",
  디도서: "딛",
  빌레몬서: "몬",
  히브리서: "히",
  야고보서: "약",
  베드로전서: "벧전",
  베드로후서: "벧후",
  요한1서: "요일",
  요한2서: "요이",
  요한3서: "요삼",
  유다서: "유",
  요한계시록: "계",
};

// 약어 → 풀네임 (역매핑)
export const bibleAbbrToFullName: { [key: string]: string } = Object.fromEntries(
  Object.entries(bibleBookMapping).map(([full, abbr]) => [abbr, full])
);

/**
 * 성경 참조를 정규화합니다.
 * 예시:
 * - "요 3:16" → "요 3:16"
 * - "요한복음 3:16" → "요 3:16"
 * - "요한복음3:16" → "요 3:16"
 * - "요한복음 3장 16절" → "요 3:16"
 * - "요한복음 3-16" → "요 3:16"
 * - "요3:16" → "요 3:16"
 * - "요 3-16" → "요 3:16"
 */
export function normalizeBibleReference(input: string): string {
  if (!input) return "";

  // 1. 앞뒤 공백 제거
  let normalized = input.trim();

  // 2. 여러 공백을 하나로 정규화
  normalized = normalized.replace(/\s+/g, " ");

  // 3. 풀네임을 약어로 변환
  for (const [fullName, abbr] of Object.entries(bibleBookMapping)) {
    // "요한복음 3:16" 형태
    normalized = normalized.replace(new RegExp(`${fullName}\\s*`, "g"), `${abbr} `);
  }

  // 4. 띄어쓰기 정규화: "요 3:16", "요 3 : 16" → "요 3:16"
  // 패턴: 약어 + 공백(들) + 숫자 + 공백(들) + 콜론 또는 대시 + 공백(들) + 숫자
  normalized = normalized.replace(/(\w+)\s+(\d+)\s*[:|-]\s*(\d+)/g, "$1 $2:$3");

  // 5. 약어 뒤의 공백 정규화: "요  3:16" → "요 3:16"
  normalized = normalized.replace(/(\w+)\s+(\d+:)/g, "$1 $2");

  // 6. 범위 형태 처리: "요 3:16-18" (유지)
  // 이미 위에서 처리됨

  // 7. "장/절" 한글 텍스트 제거하고 숫자만 추출
  // "요한복음 3장 16절" → "요 3:16"
  normalized = normalized.replace(/(\w+)\s+(\d+)장\s+(\d+)절/g, "$1 $2:$3");

  // 8. 마지막 공백 정리
  normalized = normalized.trim();

  return normalized;
}

/**
 * 입력이 유효한 성경 참조인지 확인합니다.
 */
export function isValidBibleReference(input: string): boolean {
  const normalized = normalizeBibleReference(input);
  // 약어 1-2글자 + 공백 + 숫자 + 콜론 + 숫자 형태
  return /^[가-힣a-zA-Z]{1,3}\s+\d+:\d+/.test(normalized);
}

/**
 * 여러 형식의 성경 참조를 테스트합니다.
 */
export function testBibleReferences(): void {
  const testCases = [
    "요 3:16",
    "요한복음 3:16",
    "요한복음3:16",
    "요한복음 3장 16절",
    "요한복음 3-16",
    "요3:16",
    "요 3-16",
    "마 5:1-12",
    "마태복음 5:1-12",
    "시 23:1-4",
    "시편 23:1-4",
  ];

  console.log("성경 참조 정규화 테스트:");
  testCases.forEach((test) => {
    const normalized = normalizeBibleReference(test);
    const isValid = isValidBibleReference(test);
    console.log(`"${test}" → "${normalized}" ${isValid ? "✓" : "✗"}`);
  });
}
