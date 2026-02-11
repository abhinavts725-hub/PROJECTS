import cron from "node-cron";
import { populateArchive } from "../jobs/Populate.ts";

cron.schedule(
  "0 2 * * *", // At 02:00 AM every day
  async () => {
    try {
      console.log(
        "[cron] running populateArchive at",
        new Date().toISOString()
      );
      const res = await populateArchive();
      console.log("[cron] populate finished:", res);
    } catch (err) {
      console.error("[cron] populate failed:", err);
    }
  },
  { timezone: "Asia/Kolkata" }
);
