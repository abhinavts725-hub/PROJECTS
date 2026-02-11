import { Router, type Request, type Response } from "express";
import { getJson } from "serpapi";
import { tokenExtractor } from "../middleware/tokenExtract.ts";
import user from "../model/user.ts";
import news from "../model/news.ts";
import jwt from "jsonwebtoken";

export const newsRouter = Router();

import { populateArchive } from "../jobs/Populate.ts";
import userSchema from "../model/user.ts";

newsRouter.get("/populate", async (req: Request, res: Response) => {
  try {
    const result = await populateArchive();
    return res.json({ success: true, ...result });
  } catch (err) {
    console.error("populate error:", err);
    return res.status(500).json({ error: "Something went wrong" });
  }
});

interface NewsSource {
  name: string;
  icon: string;
  authors: string[];
}

interface NewsItem {
  position: number;
  title: string;
  link: string;
  thumbnail: string;
  date: string;
  iso_date: string;
  source: NewsSource;
}
const fetchTopic = (topic: string): Promise<any[]> =>
  new Promise((resolve, reject) => {
    getJson(
      {
        engine: "google_news",
        q: topic,
        gl: "in",
        hl: "en",
        api_key: process.env.SERP_API_KEY,
      },
      (json: any) => {
        if (json && json.news_results) resolve(json.news_results);
        else resolve([]);
      }
    );
  });
interface SerpNewsItem {
  title: string;
  link: string;
  source: string;
  date: string;
  thumbnail: string;
}

newsRouter.get("/feed", tokenExtractor, async (req: Request, res: Response) => {
  const id = req.userId;

  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 20);
  const start = (page - 1) * limit;
  const end = start + limit;

  const found = await user.findById(id);
  if (!found) return res.json("user not found");

  try {
    // 1. Load all news (same as your logic)
    const archive = await news.find().lean();

    // 2. Filter by topics + regions
    const filtered = archive.filter((item) => {
      const title = item.title?.toLowerCase() || "";

      const matchTopic = found.topics?.some((t) =>
        title.includes(t.toLowerCase())
      );

      const matchRegion = found.regions?.some((r) =>
        title.includes(r.toLowerCase())
      );

      return matchTopic || matchRegion;
    });

    // 3. Sort by newest first
    const sorted = filtered.sort((a, b) => {
      const da = a.iso_date ? new Date(a.iso_date).getTime() : 0;
      const db = b.iso_date ? new Date(b.iso_date).getTime() : 0;
      return db - da;
    });

    // 4. Pagination (slice)
    const paginated = sorted.slice(start, end);

    return res.json({
      total: sorted.length,
      page,
      limit,
      news: paginated,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong" });
  }
});

newsRouter.get("/search", async (req: Request, res: Response) => {
  try {
    const { topics, page = 1, limit = 20 } = req.query;

    if (!topics)
      return res.status(400).json({ error: "topics query required" });

    // topics can be comma-separated
    const tArr = (topics as string).split(",").map((t) => t.trim());

    // fetch results for every topic parallel
    const results = await Promise.all(tArr.map((t) => fetchTopic(t)));

    // flatten merged results
    const merged = results.flat();

    // pagination logic
    const start = (Number(page) - 1) * Number(limit);
    const end = start + Number(limit);
    const paginated = merged.slice(start, end);

    return res.json({
      total: merged.length,
      page: Number(page),
      limit: Number(limit),
      news: paginated,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong" });
  }
});

newsRouter.get("/trends", async (req, res) => {
  try {
    // pipeline:
    // 1) match valid news
    // 2) sort by iso_date DESC (latest)
    // 3) take first 300 (wide range)
    // 4) randomize with sample
    // 5) return 50 items
    const News = await news.aggregate([
      { $match: { title: { $exists: true } } },
      { $sort: { iso_date: -1 } }, // latest first
      { $limit: 300 }, // grab latest 300 to randomize from
      { $sample: { size: 50 } }, // pick 50 random items
    ]);

    return res.json({
      total: News.length,
      news: News,
    });
  } catch (err) {
    console.error("LATEST RANDOM ERROR:", err);
    return res.status(500).json({ error: "Failed to load news" });
  }
});

newsRouter.get("/foryou", (req: Request, res: Response) => {
  res.send("these are for you news");
});

newsRouter.post("/labs", async (req: Request, res: Response) => {
  const { topics } = req.body;

  // validate
  if (!Array.isArray(topics) || topics.some((t) => typeof t !== "string")) {
    return res
      .status(400)
      .json({ error: "topics must be an array of strings" });
  }

  const topicResults = await Promise.all(topics.map(fetchTopic));

  const allNews = topicResults
    .flat()
    .map((item) => ({
      ...item,
      link: item.link?.split("?")[0],
    }))
    .filter((i) => i.title && i.link && i.source?.name);

  for (let i = allNews.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allNews[i], allNews[j]] = [allNews[j], allNews[i]];
  }

  return res.json({ allNews });
});

newsRouter.get("/history", async (req: Request, res: Response) => {
  try {
    /* ---------------- AUTH ---------------- */
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    let decoded: any;
    try {
      decoded = jwt.verify(token!, process.env.JWT_SECRET!);
    } catch (err) {
      return res.status(401).json({ error: "Invalid token" });
    }

    const userId = decoded.id;

    /* ---------------- FETCH USER HISTORY ---------------- */
    const user = await userSchema
      .findById(userId)
      .populate("newsHistory.news")
      .select("newsHistory");

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    /* ---------------- DEDUPE HISTORY ---------------- */
    const uniqueMap = new Map<string, any>();

    for (const item of user.newsHistory) {
      if (item.news && item.news._id) {
        uniqueMap.set(item.news._id.toString(), {
          news: item.news,
          viewedAt: item.viewedAt,
        });
      }
    }

    const uniqueHistory = Array.from(uniqueMap.values());

    // sort by viewedAt DESC
    uniqueHistory.sort((a, b) => +b.viewedAt - +a.viewedAt);

    /* ---------------- FORMAT LIKE ORIGINAL FEED ---------------- */
    const formatted = uniqueHistory.map((item) => {
      const newsObj = item.news.toObject();
      delete newsObj.__v;
      return newsObj;
    });

    /* ---------------- RESPONSE ---------------- */
    return res.json({
      count: formatted.length,
      news: formatted,
    });
  } catch (err) {
    console.error("History error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});
