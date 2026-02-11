import { Router, type Request, type Response } from "express";
import { chromium, type Browser, type Page } from "playwright";
import * as cheerio from "cheerio";
import NewsArchive, { type INewsArchive } from "../model/news.ts";

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import jwt from "jsonwebtoken";
import { z } from "zod";

import userSchema from "../model/user.ts";
import mongoose from "mongoose";

export const AiRouter = Router();

const MAX_TEXT_LENGTH = 50000;
const REQUEST_TIMEOUT = 30000;

let browserInstance: Browser | null = null;

/* ---------------- BROWSER ---------------- */

async function getBrowser(): Promise<Browser> {
  if (!browserInstance || !browserInstance.isConnected()) {
    console.log("🟦 [BROWSER] Launching Chromium...");
    try {
      browserInstance = await chromium.launch({
        headless: true,
        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--disable-dev-shm-usage",
        ],
      });
      console.log("🟩 [BROWSER] Chromium launched successfully.");
    } catch (err) {
      console.error("🟥 [BROWSER ERROR] Failed to launch browser:", err);
      throw err;
    }
  }
  return browserInstance;
}

process.on("SIGINT", async () => {
  if (browserInstance) await browserInstance.close();
  process.exit(0);
});
process.on("SIGTERM", async () => {
  if (browserInstance) await browserInstance.close();
  process.exit(0);
});

/* ---------------- HELPERS ---------------- */

function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function extractText($: cheerio.CheerioAPI): string {
  $("script,style,nav,header,footer,iframe,noscript").remove();
  const selectors = [
    "article",
    "main",
    '[role="main"]',
    ".content",
    "#content",
    "body",
  ];

  for (const sel of selectors) {
    const txt = $(sel).first().text();
    if (txt && txt.length > 100) return txt.replace(/\s+/g, " ").trim();
  }
  return $("body").text().replace(/\s+/g, " ").trim();
}

function truncateText(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastDot = cut.lastIndexOf(".");
  return lastDot > max * 0.8 ? cut.slice(0, lastDot + 1) : cut + "...";
}

const OutputSchema = z.object({
  summary: z.string(),
  bullets: z.string(),
  concise: z.string(),
});

/* ---------------- ROUTE ---------------- */

AiRouter.get("/url-desc", async (req: Request, res: Response) => {
  console.log("\n\n============================================");
  console.log("🟦 [AI] Incoming Request /url-desc");
  console.log("🟦 Query:", req.query);
  console.log("============================================");

  /* -------- AUTH: TOKEN CHECK -------- */
  let token = undefined;

  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
    console.log("🟦 [AUTH] Token received from header");
    console.log(token);
  } else {
    console.log("🟧 [AUTH] No Bearer token in header");
  }
  let user = null;

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
        id: string;
      };

      console.log("🟩 [AUTH] JWT decoded:", decoded);

      user = await userSchema.findById(decoded.id).select("_id");

      if (!user) {
        console.log("🟥 [AUTH] User not found from token");
      } else {
        console.log("🟩 [AUTH] User authenticated:", user._id);
        /* -------- UPDATE USER HISTORY (NO DUPLICATES) -------- */
        let newsId = req.query.id as string | undefined;
        if (user?._id && newsId) {
          try {
            const newsObjectId = new mongoose.Types.ObjectId(newsId);

            // remove old entry if exists
            await userSchema.findByIdAndUpdate(user._id, {
              $pull: { newsHistory: { news: newsObjectId } },
            });

            // add new one with updated timestamp
            await userSchema.findByIdAndUpdate(user._id, {
              $push: {
                newsHistory: {
                  news: newsObjectId,
                  viewedAt: new Date(),
                },
              },
            });

            console.log("🟩 [HISTORY] News added to user history");
          } catch (err) {
            console.error("🟥 [HISTORY ERROR]", err);
          }
        }
      }
    } catch (err) {
      console.error("🟥 [JWT ERROR] Invalid token", err);
    }
  } else {
    console.log("🟧 [AUTH] No token provided");
  }

  let page: Page | null = null;

  try {
    const pageUrl = req.query.url as string;

    /* -------- ID SANITIZATION -------- */
    let newsId = req.query.id as string | undefined;
    if (!newsId || newsId === "undefined" || newsId === "null") {
      console.log("🟧 [ID] No valid ID provided → skipping DB usage");
      newsId = undefined;
    } else {
      console.log("🟩 [ID] Using provided ID:", newsId);
    }

    /* -------- URL VALIDATION -------- */
    if (!pageUrl) {
      console.error("🟥 [ERROR] Missing required 'url' param");
      return res.status(400).json({ error: "Missing url" });
    }
    if (!isValidUrl(pageUrl)) {
      console.error("🟥 [ERROR] Invalid URL:", pageUrl);
      return res.status(400).json({ error: "Invalid URL" });
    }

    console.log("🟦 [URL] Processing:", pageUrl);

    /* -------- DB CACHE CHECK -------- */

    if (newsId) {
      console.log("🟨 [CACHE] Checking MongoDB cache for:", newsId);
      try {
        if (user) {
          await userSchema.findByIdAndUpdate(
            user._id,
            {
              $push: {
                newsHistory: {
                  news: newsId,
                  viewedAt: new Date(),
                },
              },
            },
            { new: true }
          );

          console.log("🟩 [HISTORY] Added to user history");
        }
        const existing = await NewsArchive.findById(newsId).lean();

        if (existing?.summary && existing?.bullets && existing?.concise) {
          console.log("🟩 [CACHE HIT] Using cached summary");
          return res.json(existing);
        }

        console.log("🟧 [CACHE MISS] No cached summary found.");
      } catch (err) {
        console.error("🟥 [CACHE ERROR] Failed to query DB:", err);
      }
    }

    /* -------- GEMINI KEY CHECK -------- */
    if (!process.env.GEMINI_KEY) {
      console.error("🟥 [ERROR] Missing Gemini API key");
      return res.status(500).json({ error: "Gemini key missing" });
    }

    /* -------- FETCH PAGE (PLAYWRIGHT) -------- */
    console.log("🟦 [FETCH] Launching Playwright...");

    const browser = await getBrowser();
    page = await browser.newPage({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
    });
    page.setDefaultTimeout(REQUEST_TIMEOUT);

    await page.route("**/*", (route) => {
      const block = ["image", "font", "media", "stylesheet"];
      const type = route.request().resourceType();
      if (block.includes(type)) route.abort();
      else route.continue();
    });

    console.log("🟦 [FETCH] Navigating to:", pageUrl);
    const response = await page.goto(pageUrl, {
      waitUntil: "domcontentloaded",
      timeout: REQUEST_TIMEOUT,
    });

    if (!response || response.status() >= 400) {
      console.error("🟥 [FETCH ERROR] Bad status:", response?.status());
      await page.close();
      return res.status(502).json({ error: "Failed to load webpage" });
    }

    console.log("🟩 [FETCH SUCCESS] Page loaded.");
    /* -------- ADD TO USER HISTORY -------- */

    const html = await page.content();
    await page.close();
    page = null;

    /* -------- TEXT EXTRACTION -------- */
    console.log("🟦 [EXTRACT] Extracting article text...");
    const $ = cheerio.load(html);
    let text = extractText($);

    console.log("🟦 [EXTRACT] Text length:", text.length);
    if (text.length < 50) {
      console.error("🟥 [EXTRACT ERROR] Not enough readable content");
      return res.status(422).json({ error: "Not enough content" });
    }

    text = truncateText(text, MAX_TEXT_LENGTH);
    console.log("🟨 [EXTRACT] Truncated text length:", text.length);

    /* -------- GEMINI SUMMARY -------- */
    console.log("🟦 [GEMINI] Sending text to Gemini for summarization...");

    const modelLC = new ChatGoogleGenerativeAI({
      apiKey: process.env.GEMINI_KEY!,
      model: "gemini-2.5-flash",
    }).withStructuredOutput(OutputSchema);

    let parsed;

    try {
      parsed = await modelLC.invoke(`
You are a precise AI news reporter. Summarize exactly in this format:

{
  "summary": "",
  "bullets": "",
  "concise": ""
}

RULES:
- "summary": 1–2 paragraphs
- "bullets": 4–8 bullets, each starting with "- " and each should end with "\n "
- "concise": exactly 5 sentences
- No extra fields

CONTENT:

${text}
`);
      console.log("🟩 [GEMINI SUCCESS] Summary generated.");
    } catch (err) {
      console.error("🟥 [GEMINI ERROR] LLM failed:", err);

   
    }   parsed = {
        summary: "No summary available.",
        bullets: "- No points available.",
        concise: "No concise summary available.",
      };

    /* -------- SAVE TO DB IF ID -------- */
    if (newsId) {
      console.log("🟦 [DB SAVE] Storing summary for ID:", newsId);
      try {
        await NewsArchive.findByIdAndUpdate(newsId, parsed);
        console.log("🟩 [DB SAVE SUCCESS]");
      } catch (err) {
        console.error("🟥 [DB SAVE ERROR]", err);
      }
    }

    /* -------- SUCCESS RESPONSE -------- */
    console.log("🟢 [RESPONSE] Returning parsed summary");
    return res.json(parsed);
  } catch (err) {
    console.error("🟥 [SERVER ERROR]", err);

    if (page) {
      console.warn("⚠️ [CLEANUP] Closing stuck Playwright page...");
      await page.close().catch(() => {});
    }

    return res.status(500).json({ error: "Internal server error" });
  }
});
