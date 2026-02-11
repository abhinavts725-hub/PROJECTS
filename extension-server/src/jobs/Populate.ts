// jobs/newsPopulate.ts
import { getJson } from "serpapi";
import newsArchive from "../model/news.ts";

const topics = [
  "Tech",
  "Politics",
  "Sports",
  "Finance",
  "Entertainment",
  "Science",
  "karnataka",
  "tamilnadu",
  "kerala",
  "india",
  "us",
  "live",
];

const fetchTopic = (topic: string): Promise<any[]> =>
  new Promise((resolve) => {
    getJson(
      {
        engine: "google_news",
        q: topic,
        gl: "in",
        hl: "en",
        api_key: process.env.SERP_API_KEY,
      },
      (json: any) => resolve(json.news_results || [])
    );
  });

export async function populateArchive(): Promise<{
  inserted: number;
  totalFetched: number;
}> {
  const topicResults = await Promise.all(topics.map(fetchTopic));
  let allNews = topicResults
    .flat()
    .map((item) => ({ ...item, link: item.link?.split("?")[0] }));

  allNews = allNews.filter((i) => i.title && i.link && i.source?.name);

  try {
    const res = await newsArchive.insertMany(allNews, { ordered: false });
    return { inserted: res.length, totalFetched: allNews.length };
  } catch (err: any) {
    // duplicate key errors will be ignored because ordered:false, other errors bubble
    if (err && err.insertedDocs) {
      return {
        inserted: err.insertedDocs.length,
        totalFetched: allNews.length,
      };
    }
    throw err;
  }
}
