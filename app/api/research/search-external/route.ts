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

const axiosInstance = axios.create({
  timeout: 8000,
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  },
});

// RISS 검색 (학술논문)
async function searchRISS(query: string): Promise<ExternalSearchResult[]> {
  try {
    const url = `https://www.riss.kr/search?q=${encodeURIComponent(query)}`;
    const { data } = await axiosInstance.get(url);

    const $ = cheerio.load(data);
    const results: ExternalSearchResult[] = [];

    // 여러 가능한 셀렉터 시도
    $("div.db_lsitems, div.search-result-item, li.result-item").each((_, element) => {
      const $elem = $(element);

      // 제목 추출 (여러 방식 시도)
      let title = $elem.find("p.title a, h3 a, .title a, a[title]").first().text().trim();

      // 더 넓은 범위로 검색
      if (!title) {
        title = $elem.find("a").first().text().trim();
      }

      let author = $elem.find("p.writer, .author, .writer, span.writer").text().trim();
      let year = $elem.find("span.year, .published").text().trim() || "정보 없음";
      let description = $elem.find("p.descText, .description, .summary").text().trim();
      let link = $elem.find("p.title a, h3 a, .title a").first().attr("href") || "";

      if (!link) {
        link = $elem.find("a[href*='detail']").first().attr("href") || "";
      }

      if (title && link) {
        const fullUrl = link.startsWith("http")
          ? link
          : `https://www.riss.kr${link}`;

        results.push({
          title: title.substring(0, 100),
          author: author.split("·")[0]?.trim() || "저자 정보 없음",
          year,
          source: "RISS 학술논문",
          description: description.substring(0, 80),
          url: fullUrl,
          site: "riss",
        });
      }
    });

    return results.slice(0, 5);
  } catch (error: any) {
    console.error("RISS search error:", error.message);
    return [];
  }
}

// dCollection 검색 (감신 학위논문)
async function searchDCollection(query: string): Promise<ExternalSearchResult[]> {
  try {
    const url = `https://mtu.dcollection.net/srch/srchSearch?keyword=${encodeURIComponent(query)}`;
    const { data } = await axiosInstance.get(url);

    const $ = cheerio.load(data);
    const results: ExternalSearchResult[] = [];

    // 가능한 모든 결과 아이템 셀렉터
    $("div.search-result, div.result-item, li.item, tr").each((_, element) => {
      const $elem = $(element);

      let title = $elem.find("h3 a, .title a, a.result_title, h4 a").text().trim();
      if (!title) {
        title = $elem.find("a").first().text().trim();
      }

      let author = $elem.find(".author, .writer, .creator, td:nth-child(2)").text().trim();
      let link = $elem.find("h3 a, .title a, a.result_title").first().attr("href") || $elem.find("a").first().attr("href") || "";
      let year = $elem.find(".year, .published").text().trim() || "정보 없음";

      if (title && link) {
        const fullUrl = link.startsWith("http")
          ? link
          : `https://mtu.dcollection.net${link}`;

        results.push({
          title: title.substring(0, 100),
          author: author.split("·")[0]?.trim() || "저자 정보 없음",
          year,
          source: "감신 학위논문",
          url: fullUrl,
          site: "dcollection",
        });
      }
    });

    return results.slice(0, 5);
  } catch (error: any) {
    console.error("dCollection search error:", error.message);
    return [];
  }
}

// 감신 도서관 검색
async function searchLibrary(query: string): Promise<ExternalSearchResult[]> {
  try {
    const url = `https://lib.mtu.ac.kr/search?q=${encodeURIComponent(query)}`;
    const { data } = await axiosInstance.get(url);

    const $ = cheerio.load(data);
    const results: ExternalSearchResult[] = [];

    // 가능한 모든 결과 아이템 셀렉터
    $("div.result-item, div.search-item, li.item, tr.result").each((_, element) => {
      const $elem = $(element);

      let title = $elem.find("a.title, .title a, h3 a").text().trim() || $elem.find("td a").first().text().trim();
      let author = $elem.find(".author, .writer, td:nth-child(2)").text().trim();
      let link = $elem.find("a.title, .title a, h3 a, td a").first().attr("href") || "";
      let year = $elem.find(".year, .published").text().trim() || "정보 없음";

      if (title && link) {
        const fullUrl = link.startsWith("http")
          ? link
          : `https://lib.mtu.ac.kr${link}`;

        results.push({
          title: title.substring(0, 100),
          author: author.split("·")[0]?.trim() || "저자 정보 없음",
          year,
          source: "감신 도서관",
          url: fullUrl,
          site: "library",
        });
      }
    });

    return results.slice(0, 5);
  } catch (error: any) {
    console.error("Library search error:", error.message);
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

    // 병렬로 모든 검색 실행 (각각 에러 처리)
    const results = await Promise.allSettled([
      searchRISS(query),
      searchDCollection(query),
      searchLibrary(query),
    ]);

    const allResults = results
      .filter((r) => r.status === "fulfilled")
      .flatMap((r) => (r as PromiseFulfilledResult<ExternalSearchResult[]>).value);

    // 결과가 없어도 성공 응답 (실패하지 않음)
    return NextResponse.json({
      results: allResults,
    } as SearchResponse);
  } catch (error: any) {
    console.error("External search error:", error);
    // 에러가 발생해도 빈 결과 반환 (페이지 崩壊 방지)
    return NextResponse.json({
      results: [],
    } as SearchResponse);
  }
}
