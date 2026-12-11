const fs = require("fs");
const path = require("path");
const https = require("https");

const BIBLE_DATA_DIR = path.join(process.cwd(), "data", "bible");

// Book name to code mapping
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

function downloadFile(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      let data = "";
      response.on("data", (chunk) => {
        data += chunk;
      });
      response.on("end", () => {
        resolve(data);
      });
    }).on("error", reject);
  });
}

function convertBibleFormat(rawData) {
  const result = {};

  if (Array.isArray(rawData)) {
    rawData.forEach((book) => {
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
    });
  }

  return result;
}

async function main() {
  if (!fs.existsSync(BIBLE_DATA_DIR)) {
    fs.mkdirSync(BIBLE_DATA_DIR, { recursive: true });
  }

  try {
    console.log("Downloading Korean Revised Version (KRV)...");
    const krvData = await downloadFile(
      "https://raw.githubusercontent.com/thiagobodruk/bible/master/json/ko_krv.json"
    );
    const krvJson = JSON.parse(krvData);
    const krvConverted = convertBibleFormat(krvJson);

    const krvPath = path.join(BIBLE_DATA_DIR, "krv.json");
    fs.writeFileSync(krvPath, JSON.stringify(krvConverted, null, 2));

    const krvVerseCount = Object.values(krvConverted).reduce((sum, book) =>
      sum + Object.values(book).reduce((s, chapter) => s + Object.keys(chapter).length, 0), 0
    );
    console.log(`✓ KRV saved (${Object.keys(krvConverted).length} books, ${krvVerseCount} verses)`);

    console.log("Downloading King James Version (KJV)...");
    const kjvData = await downloadFile(
      "https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjv.json"
    );
    const kjvJson = JSON.parse(kjvData);
    const kjvConverted = convertBibleFormat(kjvJson);

    const kjvPath = path.join(BIBLE_DATA_DIR, "kjv.json");
    fs.writeFileSync(kjvPath, JSON.stringify(kjvConverted, null, 2));

    const kjvVerseCount = Object.values(kjvConverted).reduce((sum, book) =>
      sum + Object.values(book).reduce((s, chapter) => s + Object.keys(chapter).length, 0), 0
    );
    console.log(`✓ KJV saved (${Object.keys(kjvConverted).length} books, ${kjvVerseCount} verses)`);

    console.log("\n✓ All Bible data downloaded successfully!");
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

main();
