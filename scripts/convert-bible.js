const fs = require("fs");
const path = require("path");

const BIBLE_DATA_DIR = path.join(process.cwd(), "data", "bible");

const BOOK_MAPPING = {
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
};

function convertBibleFormat(rawData) {
  const result = {};

  if (Array.isArray(rawData)) {
    rawData.forEach((book, bookIndex) => {
      const bookCode = BOOK_MAPPING[book.name];
      if (!bookCode) {
        console.warn(`Unknown book: ${book.name}`);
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

      if ((bookIndex + 1) % 10 === 0 || bookIndex === rawData.length - 1) {
        console.log(`  Processed ${bookIndex + 1}/${rawData.length} books...`);
      }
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

    console.log("\nConverting KJV data...");
    const kjvRaw = JSON.parse(fs.readFileSync(path.join(BIBLE_DATA_DIR, "en_kjv_raw.json"), "utf8"));
    const kjvConverted = convertBibleFormat(kjvRaw);

    const kjvPath = path.join(BIBLE_DATA_DIR, "kjv.json");
    fs.writeFileSync(kjvPath, JSON.stringify(kjvConverted, null, 2));

    const kjvVerseCount = Object.values(kjvConverted).reduce((sum, book) =>
      sum + Object.values(book).reduce((s, chapter) => s + Object.keys(chapter).length, 0), 0
    );
    console.log(`✓ KJV: ${Object.keys(kjvConverted).length} books, ${kjvVerseCount.toLocaleString()} verses`);

    console.log("\n✓ Conversion complete!");
    console.log(`File sizes:`);
    console.log(`  KRV: ${(fs.statSync(krvPath).size / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  KJV: ${(fs.statSync(kjvPath).size / 1024 / 1024).toFixed(2)} MB`);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

main();
