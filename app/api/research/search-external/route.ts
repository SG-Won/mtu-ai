import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import * as cheerio from "cheerio";

interface ExternalSearchResult {
  title: string;
  author?: string;
  year?: string;
  source: string;
  description?: string;
  url: string;
  site: "riss" | "dcollection" | "library";
}

interface SearchResponse {
  results: ExternalSearchResult[];
}

// RISS 검색 (학술논문)
async function searchRISS(query: string): Promise<ExternalSearchResult[]> {
  try {
    const url = `https://www.riss.kr/search?q=${encodeURIComponent(query)}`;
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      timeout: 5000,
    });

    const $ = cheerio.load(data);
    const results: ExternalSearchResult[] = [];

    $("div.db_lsitems").each((_, element) => {
      const $elem = $(element);
      const title = $elem.find("p.title a").text().trim();
      const author = $elem.find("p.writer").text().trim();
      const year = $elem.find("p.writer span").text().trim();
      const description = $elem.find("p.descText").text().trim();
      const link = $elem.find("p.title a").attr("href") || "";

      if (title) {
        results.push({
          title,
          author: author.split("·")[0]?.trim() || author,
          year,
          source: "RISS 학술논문",
          description: description.substring(0, 100),
          url: `https://www.riss.kr${link}`,
          site: "riss",
        });
      }
    });

    return results.slice(0, 5);
  } catch (error) {
    console.error("RISS search error:", error);
    return [];
  }
}

// dCollection 검색 (감신 학위논문)
async function searchDCollection(query: string): Promise<ExternalSearchResult[]> {
  try {
    const url = `https://mtu.dcollection.net/srch/srchSearch?keyword=${encodeURIComponent(query)}`;
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      timeout: 5000,
    });

    const $ = cheerio.load(data);
    const results: ExternalSearchResult[] = [];

    $("div.search-result-item, article.item").each((_, element) => {
      const $elem = $(element);
      const title =
        $elem.find("h3 a, .title a, a.result_title").text().trim() ||
        $elem.find("h4 a").text().trim();
      const author =
        $elem.find(".author, .writer, .creator").text().trim() ||
        $elem.find("p:contains('저자')").text().trim();
      const link =
        $elem.find("h3 a, .title a, a.result_title").attr("href") ||
        $elem.find("h4 a").attr("href") ||
        "";
      const year = $elem.find(".year, span:contains('년')").text().trim();

      if (title && link) {
        const fullUrl = link.startsWith("http")
          ? link
          : `https://mtu.dcollection.net${link}`;
        results.push({
          title,
          author: author.split("·")[0]?.trim() || author,
          year,
          source: "감신 학위논문 (dCollection)",
          url: fullUrl,
          site: "dcollection",
        });
      }
    });

    return results.slice(0, 5);
  } catch (error) {
    console.error("dCollection search error:", error);
    return [];
  }
}

// 감신 도서관 검색
async function searchLibrary(query: string): Promise<ExternalSearchResult[]> {
  try {
    const url = `https://lib.mtu.ac.kr/search/Search.Result?q=${encodeURIComponent(query)}`;
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      timeout: 5000,
    });

    const $ = cheerio.load(data);
    const results: ExternalSearchResult[] = [];

    $("div.resultItem, tr.result, li.search-item").each((_, element) => {
      const $elem = $(element);
      const title =
        $elem.find("a.title, .title a, h3 a").text().trim() ||
        $elem.find("td:first a").text().trim();
      const author =
        $elem.find(".author, .writer, td:nth-child(2)").text().trim();
      const link = $elem.find("a.title, .title a, h3 a, td:first a").attr("href") || "";
      const year = $elem.find(".year, .published").text().trim();

      if (title && link) {
        const fullUrl = link.startsWith("http")
          ? link
          : `https://lib.mtu.ac.kr${link}`;
        results.push({
          title,
          author: author.split("·")[0]?.trim() || author,
          year,
          source: "감신 도서관",
          url: fullUrl,
          site: "library",
        });
      }
    });

    return results.slice(0, 5);
  } catch (error) {
    console.error("Library search error:", error);
    return [];
  }
}

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    if (!query || query.trim().length === 0) {
      return NextResponse.json(
        { error: "검색어가 필요합니다" },
        { status: 400 }
      );
    }

    // 병렬로 모든 검색 실행
    const [rissResults, dcollectionResults, libraryResults] = await Promise.all([
      searchRISS(query),
      searchDCollection(query),
      searchLibrary(query),
    ]);

    const allResults = [
      ...rissResults,
      ...dcollectionResults,
      ...libraryResults,
    ];

    return NextResponse.json({
      results: allResults,
    } as SearchResponse);
  } catch (error: any) {
    console.error("External search error:", error);
    return NextResponse.json(
      { error: error.message || "검색 중 오류가 발생했습니다" },
      { status: 500 }
    );
  }
}
