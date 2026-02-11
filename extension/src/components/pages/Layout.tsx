// todo search function
// todo region based
// todo
// todo history
// todo bookmark
import { useEffect, useState } from "react";
import api from "@/hooks/use-axios";
import { AppSidebar } from "@/components/app-sidebar";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

import { Minus, Plus, Radar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { Outlet } from "react-router";

import {
  DialogClose,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ModeToggle } from "../mode-toggle";
import { DialogTitle } from "@radix-ui/react-dialog";

export default function Layout() {
  const [live, setLive] = useState(false);

  type UrlMap = {
    url1?: string;
    url2?: string;
    url3?: string;
    url4?: string;
    url5?: string;
  };

  const saved: UrlMap = JSON.parse(localStorage.getItem("news-urls") || "{}");

  const [urls, setUrls] = useState<string[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("news-urls") || "{}");
    const list = Object.values(saved).filter(
      (u): u is string => typeof u === "string" && u.length > 0
    );

    queueMicrotask(() => {
      setUrls(list);
    });
  }, []);

  const getIcon = (url: string): string =>
    `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=64`;
  useEffect(() => {
    console.log("turned on ", live);
    if (!live) return;

    const interval = setInterval(() => {
      api("/news/populate");
    }, 100 * 100);

    return () => clearInterval(interval);
  }, [live]);
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* HEADER */}
        <header className="flex h-16 items-center gap-2 fixed w-full bg-accent py-10 pr-40 z-100">
          <div className="w-[80vw]  flex justify-between">
            <div className="flex items-center gap-2 px-4">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="h-4" />
            </div>

            <div className="flex gap-3">
              {urls.map((url: string) => (
                <Button
                  key={url}
                  variant={"outline"}
                  onClick={() => window.open(url, "_blank")}
                  className="p-2 rounded-full "
                >
                  <img
                    src={getIcon(url)}
                    alt="icon"
                    className="w-full h-full rounded-full"
                  />
                </Button>
              ))}
              <Dialog>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <DialogTrigger asChild>
                      <Button
                        onClick={() => {
                          console.log(urls.length);
                        }}
                      >
                        {urls.length === 5 ? <Minus /> : <Plus />}
                      </Button>
                    </DialogTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{urls.length === 5 ? "Remove Url" : "Add urls"}</p>
                  </TooltipContent>
                </Tooltip>

                <DialogContent className="sm:max-w-[425px]">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();

                      const formData = new FormData(e.currentTarget);

                      const values = {
                        url1: formData.get("url1"),
                        url2: formData.get("url2"),
                        url3: formData.get("url3"),
                        url4: formData.get("url4"),
                        url5: formData.get("url5"),
                      };

                      localStorage.setItem("news-urls", JSON.stringify(values));
                    }}
                  >
                    <DialogHeader>
                      <DialogTitle>Add shortcuts</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-4">
                        <div className="grid gap-4">
                          <div className="grid gap-3">
                            <Label htmlFor="url1">URL 1</Label>
                            <Input
                              id="url1"
                              name="url1"
                              type="url"
                              defaultValue={saved.url1 || ""}
                            />
                          </div>
                        </div>

                        <div className="grid gap-4">
                          <div className="grid gap-3">
                            <Label htmlFor="url2">URL 2</Label>
                            <Input
                              id="url2"
                              name="url2"
                              type="url"
                              defaultValue={saved.url2 || ""}
                            />
                          </div>
                        </div>

                        <div className="grid gap-4">
                          <div className="grid gap-3">
                            <Label htmlFor="url3">URL 3</Label>
                            <Input
                              id="url3"
                              name="url3"
                              type="url"
                              defaultValue={saved.url3 || ""}
                            />
                          </div>
                        </div>

                        <div className="grid gap-4">
                          <div className="grid gap-3">
                            <Label htmlFor="url4">URL 4</Label>
                            <Input
                              id="url4"
                              name="url4"
                              type="url"
                              defaultValue={saved.url4 || ""}
                            />
                          </div>
                        </div>

                        <div className="grid gap-4">
                          <div className="grid gap-3">
                            <Label htmlFor="url5">URL 5</Label>
                            <Input
                              id="url5"
                              name="url5"
                              type="url"
                              defaultValue={saved.url5 || ""}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button type="button" variant="outline">
                          Cancel
                        </Button>
                      </DialogClose>
                      <Button type="submit">Save changes</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
            <div className="flex justify-center items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={() => {
                      setLive((prev) => !prev);
                    }}
                    variant={live ? "destructive" : "outline"}
                  >
                    <Radar className={live ? "animate-ping" : ""} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{!live ? "Fetch Live Feed" : "Fetching live Feed"}</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button className="rounded-full size-10 ">
                    <p>1</p>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Streak</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <ModeToggle />
          </div>
        </header>

        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}
