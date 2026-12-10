const fs = require("fs");
const path = require("path");

const BIBLE_DATA_DIR = path.join(process.cwd(), "data", "bible");

// Map both English and Korean book names to book codes
const BOOK_CODE_MAP = {
  // English names (for KJV)
  Genesis: "Gen",
  Exodus: "Exo",
  Leviticus: "Lev",
  Numbers: "Num",
  Deuteronomy: "Deu",
  Joshua: "Jos",
  Judges: "Jdg",
  Ruth: "Rut",
  "1 Samuel": "1Sa",
  "2 Samuel": "2Sa",
  "1 Kings": "1Ki",
  "2 Kings": "2Ki",
  "1 Chronicles": "1Ch",
  "2 Chronicles": "2Ch",
  Ezra: "Ezr",
  Nehemiah: "Neh",
  Esther: "Est",
  Job: "Job",
  Psalms: "Psa",
  Proverbs: "Pro",
  Ecclesiastes: "Ecc",
  "Song of Songs": "Sol",
  "Song of Solomon": "Sol",
  Isaiah: "Isa",
  Jeremiah: "Jer",
  Lamentations: "Lam",
  Ezekiel: "Eze",
  Daniel: "Dan",
  Hosea: "Hos",
  Joel: "Joe",
  Amos: "Amo",
  Obadiah: "Oba",
  Jonah: "Jon",
  Micah: "Mic",
  Nahum: "Nah",
  Habakkuk: "Hab",
  Zephaniah: "Zep",
  Haggai: "Hag",
  Zechariah: "Zec",
  Malachi: "Mal",
  Matthew: "Mat",
  Mark: "Mar",
  Luke: "Luk",
  John: "Joh",
  Acts: "Act",
  Romans: "Rom",
  "1 Corinthians": "1Co",
  "2 Corinthians": "2Co",
  Galatians: "Gal",
  Ephesians: "Eph",
  Philippians: "Php",
  Colossians: "Col",
  "1 Thessalonians": "1Th",
  "2 Thessalonians": "2Th",
  "1 Timothy": "1Ti",
  "2 Timothy": "2Ti",
  Titus: "Tit",
  Philemon: "Phm",
  Hebrews: "Heb",
  James: "Jas",
  "1 Peter": "1Pe",
  "2 Peter": "2Pe",
  "1 John": "1Jo",
  "2 John": "2Jo",
  "3 John": "3Jo",
  Jude: "Jud",
  Revelation: "Rev",

  // Korean names (for KRV)
  창세기: "Gen",
  출애굽기: "Exo",
  레위기: "Lev",
  민수기: "Num",
  신명기: "Deu",
  여호수아: "Jos",
  사사기: "Jdg",
  룻기: "Rut",
  사무엘상: "1Sa",
  사무엘하: "2Sa",
  열왕기상: "1Ki",
  열왕기하: "2Ki",
  역대상: "1Ch",
  역대하: "2Ch",
  에스라: "Ezr",
  느헤미야: "Neh",
  에스더: "Est",
  욥기: "Job",
  시편: "Psa",
  잠언: "Pro",
  전도서: "Ecc",
  아가: "Sol",
  이사야: "Isa",
  예레미야: "Jer",
  예레미야애가: "Lam",
  에스겔: "Eze",
  다니엘: "Dan",
  호세아: "Hos",
  요엘: "Joe",
  아모스: "Amo",
  오바댜: "Oba",
  요나: "Jon",
  미가: "Mic",
  나훔: "Nah",
  하박국: "Hab",
  스바냐: "Zep",
  학개: "Hag",
  스가랴: "Zec",
  말라기: "Mal",
  마태복음: "Mat",
  마가복음: "Mar",
  누가복음: "Luk",
  요한복음: "Joh",
  사도행전: "Act",
  로마서: "Rom",
  고린도전서: "1Co",
  고린도후서: "2Co",
  갈라디아서: "Gal",
  에베소서: "Eph",
  빌립보서: "Php",
  골로새서: "Col",
  데살로니가전서: "1Th",
  데살로니가후서: "2Th",
  디모데전서: "1Ti",
  디모데후서: "2Ti",
  디도서: "Tit",
  빌레몬서: "Phm",
  히브리서: "Heb",
  야고보서: "Jas",
  베드로전서: "1Pe",
  베드로후서: "2Pe",
  요한일서: "1Jo",
  요한2서: "2Jo",
  요한3서: "3Jo",
  유다서: "Jud",
  요한계시록: "Rev",
};

function convertBibleFormat(rawData) {
  const result = {};

  if (Array.isArray(rawData)) {
    rawData.forEach((book) => {
      const bookCode = BOOK_CODE_MAP[book.name];
      if (!bookCode) {
        console.warn(`⚠ Unknown book: ${book.name}`);
        return;
      }

      result[bookCode] = {};

      book.chapters.forEach((chapter, chapterIndex) => {
        const chapterNum = (chapterIndex + 1).toString();
        result[bookCode][chapterNum] = {};

        chapter.forEach((verse, verseIndex) => {
          const verseNum = (verseIndex + 1).toString();
          result[bookCode][chapterNum][verseNum] = verse;
        });
      });
    });
  }

  return result;
}

async function main() {
  try {
    console.log("Converting KRV data...");
    const krvRaw = JSON.parse(fs.readFileSync(path.join(BIBLE_DATA_DIR, "ko_krv_raw.json"), "utf8"));
    const krvConverted = convertBibleFormat(krvRaw);

    const krvPath = path.join(BIBLE_DATA_DIR, "krv.json");
    fs.writeFileSync(krvPath, JSON.stringify(krvConverted, null, 2));

    const krvVerseCount = Object.values(krvConverted).reduce((sum, book) =>
      sum + Object.values(book).reduce((s, chapter) => s + Object.keys(chapter).length, 0), 0
    );
    console.log(`✓ KRV: ${Object.keys(krvConverted).length} books, ${krvVerseCount.toLocaleString()} verses`);

    console.log("Converting KJV data...");
    const kjvRaw = JSON.parse(fs.readFileSync(path.join(BIBLE_DATA_DIR, "en_kjv_raw.json"), "utf8"));
    const kjvConverted = convertBibleFormat(kjvRaw);

    const kjvPath = path.join(BIBLE_DATA_DIR, "kjv.json");
    fs.writeFileSync(kjvPath, JSON.stringify(kjvConverted, null, 2));

    const kjvVerseCount = Object.values(kjvConverted).reduce((sum, book) =>
      sum + Object.values(book).reduce((s, chapter) => s + Object.keys(chapter).length, 0), 0
    );
    console.log(`✓ KJV: ${Object.keys(kjvConverted).length} books, ${kjvVerseCount.toLocaleString()} verses`);

    console.log("\n✓ Conversion complete!");
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

main();
