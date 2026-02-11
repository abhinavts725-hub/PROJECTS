"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Loader2, Newspaper, Zap } from "lucide-react";
import { Separator } from "../ui/separator";
import api from "@/hooks/use-axios";
import { toast } from "sonner";
import { useNavigate } from "react-router";
const TOPICS = [
  "Tech",
  "Politics",
  "Sports",
  "Finance",
  "Entertainment",
  "Science",
];
const REGIONS = [
  "United States",
  "Europe",
  "Asia",
  "Americas",
  "Africa",
  "Middle East",

  "--",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",

  "--",
  "Delhi",
  "Jammu & Kashmir",
  "Ladakh",
  "Puducherry",
  "Chandigarh",
  "Andaman & Nicobar Islands",
  "Lakshadweep",
  "Dadra & Nagar Haveli & Daman & Diu",
];

const EXAMPLE_HEADLINES = {
  default: [
    "Breakthrough in AI technology sparks innovation",
    "Global markets react to latest economic data",
    "Sports: Championship game delivers stunning upset",
  ],
};

export default function OnboardingPage() {
  const redirect = useNavigate();
  const INDIAN_SOURCES =
    "NDTV, India Today, Times Now, CNN-News18, Republic TV, ABP News, Zee News, Aaj Tak, News18 India, TV9 Bharatvarsh, WION, ET Now, CNBC-TV18, DD News, India TV, Asianet News, Puthiya Thalaimurai, Thanthi TV, TV9 Kannada, TV5 News, Sakshi TV, ABP Majha, News18 Lokmat";

  const WORLD_SOURCES =
    "BBC, CNN, Reuters, Associated Press, Al Jazeera, The Guardian, The New York Times, Washington Post, Bloomberg, Financial Times, DW News, Sky News, ABC News, CBS News, NBC News, Euronews, France 24, The Economist, NPR, VOA News";

  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [sources, setSources] = useState("");
  const [notificationFreq, setNotificationFreq] = useState<
    "off" | "daily" | "hourly"
  >("daily");
  const [step, setStep] = useState<
    "topics" | "regions" | "sources" | "notifications" | "preview"
  >("topics");
  const [indianSelected, setIndianSelected] = useState(false);
  const [worldSelected, setWorldSelected] = useState(false);

  const buildSources = (indian: boolean, world: boolean) => {
    const list: string[] = [];

    if (indian) list.push(INDIAN_SOURCES);
    if (world) list.push(WORLD_SOURCES);

    return Array.from(
      new Set(
        list
          .join(", ")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      )
    ).join(", ");
  };

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const toggleRegion = (region: string) => {
    setSelectedRegions((prev) =>
      prev.includes(region)
        ? prev.filter((r) => r !== region)
        : [...prev, region]
    );
  };
  const [savingPref, setSavingPref] = useState(false);

  const handleComplete = async () => {
    setSavingPref(true);
    try {
      await api.post("/update", {
        topics: selectedTopics,
        regions: selectedRegions,
        sources,
        notificationFreq,
      });

      toast.success("Preferences saved successfully!");
      setSavingPref(false);
      redirect("/home");
    } catch {
      setSavingPref(false);
      toast.error("Failed to update preferences.");
    }
  };
  const previewHeadlines = EXAMPLE_HEADLINES.default;

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-6">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Newspaper className="h-6 w-6 text-slate-700" />
            <h1 className="text-2xl font-bold text-slate-900">
              Personalize your news
            </h1>
          </div>
          <p className="text-sm text-slate-600">
            Set your preferences in 30 seconds
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8 flex gap-2">
          {(
            [
              "topics",
              "regions",
              "sources",
              "notifications",
              "preview",
            ] as const
          ).map((s, idx) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                step === s
                  ? "bg-slate-900"
                  : [
                      "topics",
                      "regions",
                      "sources",
                      "notifications",
                      "preview",
                    ].indexOf(step) > idx
                  ? "bg-slate-400"
                  : "bg-slate-200"
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <Card className="border-0 bg-white p-6 shadow-lg">
          {/* Topics Step */}
          {step === "topics" && (
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold text-slate-900">
                  What topics interest you?
                </h2>
                <p className="text-xs text-slate-600">Select at least one</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((topic) => (
                  <Badge
                    key={topic}
                    variant={
                      selectedTopics.includes(topic) ? "default" : "outline"
                    }
                    className={`cursor-pointer transition-all ${
                      selectedTopics.includes(topic)
                        ? "bg-slate-900 text-white"
                        : "border-slate-300 text-slate-700 hover:border-slate-900"
                    }`}
                    onClick={() => toggleTopic(topic)}
                  >
                    {topic}
                  </Badge>
                ))}
              </div>
              <Button
                onClick={() => setStep("regions")}
                disabled={selectedTopics.length === 0}
                className="w-full bg-slate-900 text-white hover:bg-slate-800"
              >
                Next
              </Button>
            </div>
          )}

          {/* Regions Step */}
          {step === "regions" && (
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Which regions do you follow?
                </h2>
                <p className="text-xs text-slate-600">Select at least one</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map((region) =>
                  region === "--" ? (
                    <Separator className="my-2" />
                  ) : (
                    <Badge
                      key={region}
                      variant={
                        selectedRegions.includes(region) ? "default" : "outline"
                      }
                      className={`cursor-pointer transition-all ${
                        selectedRegions.includes(region)
                          ? "bg-slate-900 text-white"
                          : "border-slate-300 text-slate-700 hover:border-slate-900"
                      }`}
                      onClick={() => toggleRegion(region)}
                    >
                      {region}
                    </Badge>
                  )
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => setStep("topics")}
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-100"
                >
                  Back
                </Button>
                <Button
                  onClick={() => setStep("sources")}
                  disabled={selectedRegions.length === 0}
                  className="flex-1 bg-slate-900 text-white hover:bg-slate-800"
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {/* Sources Step */}
          {step === "sources" && (
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Preferred sources (optional)
                </h2>
                <p className="text-xs text-slate-600">
                  Comma-separated list, e.g., Reuters, AP, BBC
                </p>
              </div>
              <Input
                placeholder="E.g., Reuters, AP, BBC"
                value={sources}
                onChange={(e) => setSources(e.target.value)}
                className="border-slate-300"
              />

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={indianSelected}
                  onChange={() => {
                    const newValue = !indianSelected;
                    setIndianSelected(newValue);
                    setSources(buildSources(newValue, worldSelected));
                  }}
                  className="h-4 w-4 accent-slate-900"
                />
                <span className="text-sm">Indian</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={worldSelected}
                  onChange={() => {
                    const newValue = !worldSelected;
                    setWorldSelected(newValue);
                    setSources(buildSources(indianSelected, newValue));
                  }}
                  className="h-4 w-4 accent-slate-900"
                />
                <span className="text-sm">World</span>
              </label>

              <div className="flex gap-2">
                <Button
                  onClick={() => setStep("regions")}
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-100"
                >
                  Back
                </Button>
                <Button
                  onClick={() => setStep("notifications")}
                  className="flex-1 bg-slate-900 text-white hover:bg-slate-800"
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {/* Notifications Step */}
          {step === "notifications" && (
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Notification frequency
                </h2>
                <p className="text-xs text-slate-600">
                  How often should we update you?
                </p>
              </div>
              <div className="space-y-2">
                {(["off", "daily", "hourly"] as const).map((freq) => (
                  <div
                    key={freq}
                    onClick={() => setNotificationFreq(freq)}
                    className={`cursor-pointer rounded-lg border-2 p-3 transition-all ${
                      notificationFreq === freq
                        ? "border-slate-900 bg-slate-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <p className="font-medium text-slate-900 capitalize">
                      {freq}
                    </p>
                    <p className="text-xs text-slate-600">
                      {freq === "off" && "Never"}
                      {freq === "daily" && "Once per day"}
                      {freq === "hourly" && "Every hour"}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => setStep("sources")}
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-100"
                >
                  Back
                </Button>
                <Button
                  onClick={() => setStep("preview")}
                  className="flex-1 bg-slate-900 text-white hover:bg-slate-800"
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {/* Preview Step */}
          {step === "preview" && (
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Your personalized feed
                </h2>
                <p className="text-xs text-slate-600">
                  Here&apos;s a preview of what you&apos;ll see
                </p>
              </div>

              <div className="space-y-2 rounded-lg bg-slate-50 p-3">
                {previewHeadlines.map((headline, idx) => (
                  <div
                    key={idx}
                    className="border-b border-slate-200 pb-2 last:border-0"
                  >
                    <p className="text-sm font-medium text-slate-900">
                      {headline}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {selectedTopics.slice(0, 2).map((topic) => (
                        <Badge
                          key={topic}
                          variant="secondary"
                          className="bg-slate-200 text-xs text-slate-700"
                        >
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-blue-50 p-3">
                <div className="flex gap-2">
                  <Zap className="h-4 w-4 shrink-0 text-blue-600" />
                  <div>
                    <p className="text-xs font-medium text-blue-900">
                      Ready to go!
                    </p>
                    <p className="text-xs text-blue-700">
                      Your preferences are set. Start exploring your
                      personalized feed.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => setStep("notifications")}
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-100"
                >
                  Back
                </Button>
                <Button
                  disabled={savingPref}
                  onClick={handleComplete}
                  className="flex-1 gap-2 bg-slate-900 text-white hover:bg-slate-800"
                >
                  <Newspaper className="h-4 w-4" />
                  {savingPref ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    "Save & Start Reading"
                  )}
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Summary Footer */}
        <div className="mt-4 text-center text-xs text-slate-600">
          {selectedTopics.length > 0 && (
            <p>
              {selectedTopics.length} topic
              {selectedTopics.length !== 1 ? "s" : ""} •{" "}
              {selectedRegions.length} region
              {selectedRegions.length !== 1 ? "s" : ""} selected
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
