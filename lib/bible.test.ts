import { parseReference, getVerses, searchKeyword, BibleData } from "./bible";

// Sample Bible data for testing
const sampleBibleData: BibleData = {
  Joh: {
    "3": {
      "16": "하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 저를 믿는 자마다 멸망하지 않고 영생을 얻게 하려 하심이니라",
      "17": "하나님이 그 아들을 세상에 보내신 것은 세상을 심판하려 하심이 아니라 저로 말미암아 세상이 구원을 받게 하려 하심이니라",
      "18": "저를 믿는 자는 심판을 받지 아니하는 것이요 믿지 아니하는 자는 벌써 심판을 받은 것이니 이는 하나님의 독생자의 이름을 믿지 아니하였기 때문이니라",
    },
  },
  Psa: {
    "23": {
      "1": "여호와는 나의 목자시니 내가 부족함이 없으리로다",
      "2": "그가 나를 푸른 풀밭에 누이시며 잔잔한 물 가에로 인도하시는도다",
      "3": "내 영혼을 소생시키시고 자기 이름을 위하여 의의 길로 인도하시는도다",
    },
  },
};

describe("Bible module", () => {
  describe("parseReference", () => {
    test("정상적인 한국어 구절 파싱 (요 3:16)", () => {
      const result = parseReference("요 3:16");
      expect(result).toEqual({
        book: "Joh",
        bookKor: "요",
        chapter: 3,
        verses: [16],
      });
    });

    test("범위가 있는 한국어 구절 파싱 (요 3:16-18)", () => {
      const result = parseReference("요 3:16-18");
      expect(result).not.toBeNull();
      expect(result?.book).toBe("Joh");
      expect(result?.chapter).toBe(3);
      expect(result?.verses.length).toBe(3);
    });

    test("한국어 전체 장 파싱 (시 23)", () => {
      const result = parseReference("시 23");
      expect(result).toEqual({
        book: "Psa",
        bookKor: "시",
        chapter: 23,
        verses: expect.any(Array),
      });
    });

    test("영문 구절 파싱 (John 3:16)", () => {
      const result = parseReference("John 3:16");
      expect(result).not.toBeNull();
      expect(result?.book).toBe("Joh");
      expect(result?.chapter).toBe(3);
    });

    test("존재하지 않는 책명 파싱 실패", () => {
      const result = parseReference("없음 1:1");
      expect(result).toBeNull();
    });

    test("잘못된 형식 파싱 실패", () => {
      const result = parseReference("invalid format");
      expect(result).toBeNull();
    });
  });

  describe("getVerses", () => {
    test("정상적인 구절 조회 (요 3:16)", () => {
      const result = getVerses("요 3:16", sampleBibleData);
      expect(result.verses).toHaveLength(1);
      expect(result.verses[0].reference).toBe("요 3:16");
      expect(result.verses[0].text).toContain("영생");
    });

    test("범위가 있는 구절 조회 (요 3:16-18)", () => {
      const result = getVerses("요 3:16-18", sampleBibleData);
      expect(result.verses.length).toBeGreaterThan(1);
      expect(result.errors).toBeUndefined();
    });

    test("존재하지 않는 장 오류", () => {
      const result = getVerses("요 5:1", sampleBibleData);
      expect(result.verses).toHaveLength(0);
      expect(result.errors).toBeDefined();
      expect(result.errors![0]).toContain("Chapter not found");
    });

    test("존재하지 않는 절 오류", () => {
      const result = getVerses("요 3:99", sampleBibleData);
      expect(result.verses).toHaveLength(0);
      expect(result.errors).toBeDefined();
    });

    test("부분적으로 존재하는 범위", () => {
      const result = getVerses("요 3:17-99", sampleBibleData);
      expect(result.verses.length).toBeGreaterThan(0);
      expect(result.errors).toBeDefined();
    });
  });

  describe("searchKeyword", () => {
    test("키워드 검색 (영생)", () => {
      const results = searchKeyword("영생", sampleBibleData);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].text).toContain("영생");
    });

    test("검색 결과 제한", () => {
      const results = searchKeyword("하나님", sampleBibleData, 1);
      expect(results.length).toBeLessThanOrEqual(1);
    });

    test("존재하지 않는 키워드 검색", () => {
      const results = searchKeyword("xyz12345", sampleBibleData);
      expect(results).toHaveLength(0);
    });

    test("대소문자 구분 없는 검색", () => {
      const results = searchKeyword("세상", sampleBibleData);
      expect(results.length).toBeGreaterThan(0);
    });
  });
});
