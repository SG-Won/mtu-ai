// Bible book name mappings (한국어 약칭 → 전체 이름, 영문 약칭)
const KOR_NAMES = {
  창: { full: "창세기", eng: "Gen" },
  출: { full: "출애굽기", eng: "Exo" },
  레: { full: "레위기", eng: "Lev" },
  민: { full: "민수기", eng: "Num" },
  신: { full: "신명기", eng: "Deu" },
  수: { full: "여호수아", eng: "Jos" },
  삿: { full: "사사기", eng: "Jdg" },
  룻: { full: "룻기", eng: "Rut" },
  삼상: { full: "사무엘상", eng: "1Sa" },
  삼하: { full: "사무엘하", eng: "2Sa" },
  왕상: { full: "열왕기상", eng: "1Ki" },
  왕하: { full: "열왕기하", eng: "2Ki" },
  대상: { full: "역대상", eng: "1Ch" },
  대하: { full: "역대하", eng: "2Ch" },
  스: { full: "에스라", eng: "Ezr" },
  느: { full: "느헤미야", eng: "Neh" },
  에: { full: "에스더", eng: "Est" },
  욥: { full: "욥기", eng: "Job" },
  시: { full: "시편", eng: "Psa" },
  잠: { full: "잠언", eng: "Pro" },
  전: { full: "전도서", eng: "Ecc" },
  아: { full: "아가", eng: "Sol" },
  사: { full: "이사야", eng: "Isa" },
  렘: { full: "예레미야", eng: "Jer" },
  애: { full: "예레미야애가", eng: "Lam" },
  겔: { full: "에스겔", eng: "Ezk" },
  단: { full: "다니엘", eng: "Dan" },
  호: { full: "호세아", eng: "Hos" },
  욜: { full: "요엘", eng: "Joe" },
  암: { full: "아모스", eng: "Amo" },
  옵: { full: "오바댜", eng: "Oba" },
  욘: { full: "요나", eng: "Jon" },
  미: { full: "미가", eng: "Mic" },
  나: { full: "나훔", eng: "Nah" },
  합: { full: "하박국", eng: "Hab" },
  습: { full: "스바냐", eng: "Zep" },
  학: { full: "학개", eng: "Hag" },
  슥: { full: "스가랴", eng: "Zec" },
  말: { full: "말라기", eng: "Mal" },
  마: { full: "마태복음", eng: "Mat" },
  막: { full: "마가복음", eng: "Mar" },
  눅: { full: "누가복음", eng: "Luk" },
  요: { full: "요한복음", eng: "Joh" },
  행: { full: "사도행전", eng: "Act" },
  롬: { full: "로마서", eng: "Rom" },
  고전: { full: "고린도전서", eng: "1Co" },
  고후: { full: "고린도후서", eng: "2Co" },
  갈: { full: "갈라디아서", eng: "Gal" },
  엡: { full: "에베소서", eng: "Eph" },
  빌: { full: "빌립보서", eng: "Php" },
  골: { full: "골로새서", eng: "Col" },
  살전: { full: "데살로니가전서", eng: "1Th" },
  살후: { full: "데살로니가후서", eng: "2Th" },
  딤전: { full: "디모데전서", eng: "1Ti" },
  딤후: { full: "디모데후서", eng: "2Ti" },
  딛: { full: "디도서", eng: "Tit" },
  몬: { full: "빌레몬서", eng: "Phm" },
  히: { full: "히브리서", eng: "Heb" },
  약: { full: "야고보서", eng: "Jas" },
  벧전: { full: "베드로전서", eng: "1Pe" },
  벧후: { full: "베드로후서", eng: "2Pe" },
  요일: { full: "요한일서", eng: "1Jo" },
  요이: { full: "요한이서", eng: "2Jo" },
  요삼: { full: "요한삼서", eng: "3Jo" },
  유: { full: "유다서", eng: "Jud" },
  계: { full: "요한계시록", eng: "Rev" },
} as const;

// English name mappings
const ENG_NAMES: Record<string, string> = {
  Gen: "Genesis",
  Exo: "Exodus",
  Lev: "Leviticus",
  Num: "Numbers",
  Deu: "Deuteronomy",
  Jos: "Joshua",
  Jdg: "Judges",
  Rut: "Ruth",
  "1Sa": "1 Samuel",
  "2Sa": "2 Samuel",
  "1Ki": "1 Kings",
  "2Ki": "2 Kings",
  "1Ch": "1 Chronicles",
  "2Ch": "2 Chronicles",
  Ezr: "Ezra",
  Neh: "Nehemiah",
  Est: "Esther",
  Job: "Job",
  Psa: "Psalms",
  Pro: "Proverbs",
  Ecc: "Ecclesiastes",
  Sol: "Song of Solomon",
  Isa: "Isaiah",
  Jer: "Jeremiah",
  Lam: "Lamentations",
  Ezk: "Ezekiel",
  Dan: "Daniel",
  Hos: "Hosea",
  Joe: "Joel",
  Amo: "Amos",
  Oba: "Obadiah",
  Jon: "Jonah",
  Mic: "Micah",
  Nah: "Nahum",
  Hab: "Habakkuk",
  Zep: "Zephaniah",
  Hag: "Haggai",
  Zec: "Zechariah",
  Mal: "Malachi",
  Mat: "Matthew",
  Mar: "Mark",
  Luk: "Luke",
  Joh: "John",
  Act: "Acts",
  Rom: "Romans",
  "1Co": "1 Corinthians",
  "2Co": "2 Corinthians",
  Gal: "Galatians",
  Eph: "Ephesians",
  Php: "Philippians",
  Col: "Colossians",
  "1Th": "1 Thessalonians",
  "2Th": "2 Thessalonians",
  "1Ti": "1 Timothy",
  "2Ti": "2 Timothy",
  Tit: "Titus",
  Phm: "Philemon",
  Heb: "Hebrews",
  Jas: "James",
  "1Pe": "1 Peter",
  "2Pe": "2 Peter",
  "1Jo": "1 John",
  "2Jo": "2 John",
  "3Jo": "3 John",
  Jud: "Jude",
  Rev: "Revelation",
};

export interface BibleVerse {
  reference: string;
  text: string;
  version: string;
}

export interface ParsedReference {
  book: string;
  bookKor: string;
  chapter: number;
  verses: number[];
  endChapter?: number;
  endVerse?: number;
}

export interface BibleData {
  [book: string]: {
    [chapter: string]: {
      [verse: string]: string;
    };
  };
}

// Parse Bible reference strings like "요 3:16", "John 3:16-18", "시 23"
export function parseReference(reference: string): ParsedReference | null {
  const ref = reference.trim();

  // Try Korean format: "요 3:16", "시 23:1-4"
  const korMatch = ref.match(
    /^([가-힣]+)\s+(\d+)(?::(\d+))?(?:-(\d+))?$/
  );
  if (korMatch) {
    const [, korName, chapter, startVerse, endVerse] = korMatch;
    const mapping = (KOR_NAMES as Record<string, any>)[korName];
    if (!mapping) return null;

    let verses: number[];
    if (startVerse && endVerse) {
      // Range: "요 3:16-18"
      const start = parseInt(startVerse);
      const end = parseInt(endVerse);
      verses = Array.from({ length: end - start + 1 }, (_, i) => start + i);
    } else if (startVerse) {
      // Single verse: "요 3:16"
      verses = [parseInt(startVerse)];
    } else {
      // Whole chapter: "요 3"
      verses = Array.from({ length: 100 }, (_, i) => i + 1);
    }

    return {
      book: mapping.eng,
      bookKor: korName,
      chapter: parseInt(chapter),
      verses,
      endVerse: endVerse ? parseInt(endVerse) : undefined,
    };
  }

  // Try English format: "John 3:16", "John 3:16-18"
  const engMatch = ref.match(
    /^([A-Za-z\s]+?)\s+(\d+):(\d+)(?:-(\d+))?$/
  );
  if (engMatch) {
    const [, bookName, chapter, startVerse, endVerse] = engMatch;
    // Find matching book
    const engAbbr = Object.entries(ENG_NAMES).find(
      ([_, full]) => full.toLowerCase() === bookName.toLowerCase()
    );
    if (!engAbbr) return null;

    const verses = [parseInt(startVerse)];
    if (endVerse) {
      for (let i = parseInt(startVerse) + 1; i <= parseInt(endVerse); i++) {
        verses.push(i);
      }
    }

    return {
      book: engAbbr[0],
      bookKor: Object.entries(KOR_NAMES).find(([_, v]) => v.eng === engAbbr[0])?.[0] || "",
      chapter: parseInt(chapter),
      verses,
      endVerse: endVerse ? parseInt(endVerse) : undefined,
    };
  }

  // Try simple format: "요 3" (whole chapter)
  const simpleMatch = ref.match(/^([가-힣]+)\s+(\d+)$/);
  if (simpleMatch) {
    const [, korName, chapter] = simpleMatch;
    const mapping = (KOR_NAMES as Record<string, any>)[korName];
    if (!mapping) return null;

    return {
      book: mapping.eng,
      bookKor: korName,
      chapter: parseInt(chapter),
      verses: Array.from({ length: 100 }, (_, i) => i + 1),
    };
  }

  return null;
}

// Get verses from Bible data
export function getVerses(
  reference: string,
  bibleData: BibleData,
  version: "krv" | "kjv" | "sample" = "krv"
): { verses: BibleVerse[]; errors?: string[] } {
  const parsed = parseReference(reference);
  if (!parsed) {
    return {
      verses: [],
      errors: ["Invalid reference format"],
    };
  }

  const bookData = bibleData[parsed.book];
  if (!bookData) {
    return {
      verses: [],
      errors: [`Book not found: ${parsed.book}`],
    };
  }

  const chapterData = bookData[parsed.chapter.toString()];
  if (!chapterData) {
    return {
      verses: [],
      errors: [`Chapter not found: ${parsed.book} ${parsed.chapter}`],
    };
  }

  const verses: BibleVerse[] = [];
  const errors: string[] = [];

  for (const verseNum of parsed.verses) {
    const verseText = chapterData[verseNum.toString()];
    if (verseText) {
      verses.push({
        reference: `${parsed.bookKor} ${parsed.chapter}:${verseNum}`,
        text: verseText,
        version,
      });
    } else {
      errors.push(
        `Verse not found: ${parsed.bookKor} ${parsed.chapter}:${verseNum}`
      );
    }
  }

  return { verses, errors: errors.length > 0 ? errors : undefined };
}

// Search Bible by keyword
export function searchKeyword(
  query: string,
  bibleData: BibleData,
  limit: number = 10,
  version: "krv" | "kjv" | "sample" = "krv"
): BibleVerse[] {
  const results: BibleVerse[] = [];
  const lowerQuery = query.toLowerCase();

  for (const [book, chapters] of Object.entries(bibleData)) {
    for (const [chapter, verses] of Object.entries(chapters)) {
      for (const [verse, text] of Object.entries(verses)) {
        if (text.toLowerCase().includes(lowerQuery)) {
          const korBook = Object.entries(KOR_NAMES).find(
            ([_, v]) => v.eng === book
          )?.[0] || book;

          results.push({
            reference: `${korBook} ${chapter}:${verse}`,
            text,
            version,
          });

          if (results.length >= limit) {
            return results;
          }
        }
      }
    }
  }

  return results;
}
