function timeAgo(dateString: string) {
  const now = new Date();
  const past = new Date(dateString);
  const diff = (now.getTime() - past.getTime()) / 1000;

  const minutes = Math.floor(diff / 60);
  const hours = Math.floor(diff / 3600);
  const days = Math.floor(diff / 86400);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (diff < 60) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours} hr ago`;
  if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;
  if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;
  return `${years} year${years > 1 ? "s" : ""} ago`;
}
import { useEffect, useState, useRef } from "react";
import api from "@/hooks/use-axios";

import { Streamdown } from "streamdown";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Link2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { Link } from "react-router";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import { toast } from "sonner";
import ScrollTopButton from "../ScrollTopButton";

type NewsItem = {
  _id: string;
  title: string;
  link: string;
  thumbnail: string;
  date: string;
  source: { name: string; icon: string };
  bullets: string;
  concise: string;
  summary: string;
};
type aiNews = {
  bullets: string;
  concise: string;
  summary: string;
};

type NewsgridProps = {
  search?: boolean;
  query?: string;
  history?: boolean;
};
const Newsgrid = ({ search, query, history }: NewsgridProps) => {

  const [news, setNews] = useState<NewsItem[]>([]);
  // const [live] = useState(false);
  const [, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const fetchFeed = async (p: number) => {
    if (history && p > 1) return;
    if (loading || !hasMore) return;

    setLoading(true);
    const url = search
      ? `news/search?topics=${query}&page=${p}&limit=20`
      : history
      ? `news/history`
      : `/news/feed?page=${p}&limit=20`;
    console.log(url);
    const { data } = await api.get(url);
    console.log(data);
    setNews((prev: NewsItem[]) => {
  const merged = [...prev, ...data.news];
  return merged;
});
    setHasMore(data.news.length > 0);
    setLoading(false);
  };

  // intersection observer triggers fetching
  useEffect(() => {
    if (history) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore && !loading) {
        setPage((prev) => {
          const next = prev + 1;
          fetchFeed(next); // fetch here
          return next;
        });
      }
    });

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasMore, loading]);

  useEffect(() => {
    if (!history) return;

    queueMicrotask(() => {
      fetchFeed(1);
      setHasMore(false);
    });
  }, [history]);

  const [aiNews, setAinews] = useState<"loading" | aiNews>("loading");
  // useEffect(() => {
  //   console.log("turned on ", live);
  //   if (!live) return;

  //   const interval = setInterval(() => {
  //     api("/news/populate");
  //   }, 100 * 100);

  //   return () => clearInterval(interval);
  // }, [live]);

  return (
    <div className="grid grid-cols-3 gap-4 p-10 pt-28">
      {news.map((i) => (
        <div key={i._id}>
          <div key={i._id} className="rounded-sm hover:ring group">
            <div className="flex items-center justify-between p-5 z-10">
              <div>
                <img src={i.source.icon} className="size-7 rounded-full" />
                <p className="inline ml-2">{i.source.name}</p>
              </div>
              <Link to={i.link} target="_blank">
                <Button className="hidden group-hover:flex cursor-pointer">
                  Read Source <Link2 />
                </Button>
              </Link>
            </div>

            <Dialog
              onOpenChange={async (open) => {
                setAinews("loading");
                if (open) {
                  try {
                    console.log("fetching data for" + i._id);
                    const res = await api.get(
                      `/ai/url-desc?url=${i.link}&id=${i._id}`
                    );
                    console.log(res.data);
                    setAinews(res.data);
                  } catch {
                    toast.error("Cannot be verified ");
                  }
                }
              }}
            >
              <DialogTrigger className="bg-accent ">
                <div className="h-70 space-y-2 rounded shadow cursor-pointer">
                  <img src={i.thumbnail} className="w-full h-45 object-cover" />
                  <p className="p-2 font-medium text-sm line-clamp-3">
                    {i.title}
                  </p>
                </div>
              </DialogTrigger>

              <DialogContent className="!max-w-none w-[80vw] h-[80vh] ">
                <DialogDescription hidden>{i.title}</DialogDescription>
                <div className="grid grid-cols-[2fr_1.5fr] ">
                  <div className="">
                    <p>{timeAgo(i.date)}</p>
                    <p>{i._id}</p>
                    <DialogTitle className="text-2xl mb-5 line-clamp-2">
                      {i.title}
                    </DialogTitle>
                    <img
                      src={i.thumbnail}
                      className="w-full h-80 object-cover"
                    />
                    <div className="flex justify-between items-center">
                      <div className="my-4">
                        <img
                          src={i.source.icon}
                          className="size-7 rounded-full"
                        />
                        <p className="inline ml-2">{i.source.name}</p>
                      </div>

                      <SourceIcons icons={icons} />

                      <Link to={i.link} target="_blank">
                        <Button>Read from Source</Button>
                      </Link>
                    </div>
                  </div>

                  <div>
                    <Tabs defaultValue="summary">
                      <TabsList>
                        <TabsTrigger value="summary">Summary</TabsTrigger>
                        <TabsTrigger value="bullets">Bullets</TabsTrigger>
                        <TabsTrigger value="concise">No Fluff</TabsTrigger>
                      </TabsList>

                      <TabsContent value="summary">
                        {aiNews === "loading" ? (
                          <Loader2 className="animate-spin mx-auto" />
                        ) : (
                          <ScrollArea className="overflow-y-scroll h-110 p-4 text-justify mt-5 text-md">
                            {aiNews.summary}
                          </ScrollArea>
                        )}
                      </TabsContent>

                      <TabsContent value="bullets">
                        {aiNews === "loading" ? (
                          <Loader2 className="animate-spin mx-auto" />
                        ) : (
                          <ScrollArea className="overflow-y-scroll h-110 p-4 text-justify mt-5 text-md">
                            <Streamdown>{aiNews.bullets}</Streamdown>
                          </ScrollArea>
                        )}
                      </TabsContent>

                      <TabsContent value="concise">
                        {aiNews === "loading" ? (
                          <Loader2 className="animate-spin mx-auto" />
                        ) : (
                          <ScrollArea className="overflow-y-scroll h-110 p-4 text-justify mt-5 text-md">
                            {aiNews.concise}
                          </ScrollArea>
                        )}
                      </TabsContent>
                    </Tabs>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      ))}

      {/* Loader trigger */}
      <div ref={loaderRef} className="h-10 col-span-3 text-center">
        {loading && (
          <div className="w-full ">
            <Loader2 className="animate-spin mx-auto" />
          </div>
        )}
        {!hasMore && <p>No more news</p>}
      </div>
      {search && <ScrollTopButton />}
    </div>
  );
};
export default Newsgrid;

function SourceIcons({ icons }: { icons: string[] }) {
  const [selected] = useState(() => {
    const count = Math.floor(Math.random() * 4) + 3; // 3–6
    const shuffled = [...icons].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  });

  return (
    <div className="flex items-center">
      {selected.map((src, i) => (
        <img
          key={i}
          src={src}
          className="size-7 rounded-full border-2 object-cover -ml-3 first:ml-0 shadow-sm"
        />
      ))}
    </div>
  );
}

const icons = [
  "https://encrypted-tbn2.gstatic.com/faviconV2?url=https://www.forbes.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn1.gstatic.com/faviconV2?url=https://www.newyorker.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn2.gstatic.com/faviconV2?url=https://www.thehindu.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn1.gstatic.com/faviconV2?url=https://finance.yahoo.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn2.gstatic.com/faviconV2?url=https://www.etvbharat.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://auto.economictimes.indiatimes.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn1.gstatic.com/faviconV2?url=https://www.newindianexpress.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://english.mathrubhumi.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn3.gstatic.com/faviconV2?url=https://www.news18.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.marketsmojo.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.moneycontrol.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn3.gstatic.com/faviconV2?url=https://medicalbuyer.co.in&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn2.gstatic.com/faviconV2?url=https://www.deccanchronicle.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.aninews.in&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn3.gstatic.com/faviconV2?url=https://www.indiatvnews.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.financialexpress.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.theguardian.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.livelaw.in&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn3.gstatic.com/faviconV2?url=https://www.marketsmojo.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn3.gstatic.com/faviconV2?url=https://www.deccanherald.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn1.gstatic.com/faviconV2?url=https://www.deccanchronicle.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.aninews.in&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn3.gstatic.com/faviconV2?url=https://www.indiatvnews.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn3.gstatic.com/faviconV2?url=https://www.financialexpress.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.theguardian.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.livelaw.in&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.marketsmojo.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.deccanherald.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.theguardian.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.livelaw.in&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn2.gstatic.com/faviconV2?url=https://www.freepressjournal.in&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn0.gstatic.com/faviconV2?url=https://www.onmanorama.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
  "https://encrypted-tbn3.gstatic.com/faviconV2?url=https://www.freejobalert.com&client=NEWS_360&size=96&type=FAVICON&fallback_opts=TYPE,SIZE,URL",
];
