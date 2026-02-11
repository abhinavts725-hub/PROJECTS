"use client";

import api from "@/hooks/use-axios";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Link } from "react-router";

interface TrendItem {
  title: string;
  link: string;
  thumbnail: string;
  date: string;
  source: {
    name: string;
    icon: string;
  };
}

const LabNews = ({ topics }: { topics: string[] }) => {
  const [news, setNews] = useState<TrendItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        console.log(topics, "recived");
        const { data } = await api.post("/news/labs", { topics });
        setNews(data.allNews);
      } catch (err) {
        console.error("Error fetching trends", err);
      }
      setLoading(false);
    };

    load();
  }, [topics]);

  if (loading)
    return (
      <div className="space-y-5 mt-10">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-4 flex gap-4">
            <Skeleton className="w-32 h-24 rounded-md" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-4 w-[70%]" />
              <Skeleton className="h-4 w-[40%]" />
              <Skeleton className="h-4 w-[50%]" />
            </div>
          </Card>
        ))}
      </div>
    );

  if (!news.length)
    return (
      <div className="text-center text-gray-500 mt-20">
        No trending news found.
      </div>
    );

  return (
    <div className="pt-27 space-y-6">
      {news.map((i, idx) => (
        <Link
          to={i.link}
          target="_blank"
          className="w-[70%] mx-auto flex items-center justify-between bg-card rounded-xl shadow p-4 gap-4 hover:bg-accent transition cursor-pointer"
          key={idx}
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <img
                src={i.source.icon}
                className="w-5 h-5 rounded-full object-cover"
              />
              <p className="text-xs text-muted-foreground">{i.source.name}</p>
            </div>

            <p className="font-semibold text-base leading-snug line-clamp-2">
              {i.title}
            </p>

            <p className="text-xs text-muted-foreground mt-1">
              {formatNewsDate(i.date)}
            </p>
          </div>

          {/* IMAGE RIGHT SIDE */}
          <div className="w-32 h-20 rounded-md overflow-hidden bg-muted shrink-0">
            <img
              src={i.thumbnail}
              className="w-full h-full object-cover min-w-full min-h-full"
              loading="lazy"
            />
          </div>
        </Link>
      ))}
    </div>
  );
};

export default LabNews;

function formatNewsDate(raw: string) {
  const dt = new Date(raw);

  if (isNaN(dt.getTime())) return raw; // fallback if wrong format

  const day = String(dt.getDate()).padStart(2, "0");
  const month = String(dt.getMonth() + 1).padStart(2, "0");
  const year = dt.getFullYear();

  let hours = dt.getHours();
  const minutes = String(dt.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  return `${day}-${month}-${year} • ${hours}:${minutes} ${ampm}`;
}
