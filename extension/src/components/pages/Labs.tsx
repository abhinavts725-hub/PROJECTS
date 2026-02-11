"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import LabNews from "./LabNews";

const TOPICS = [
  "Tech",
  "AI & Machine Learning",
  "Cybersecurity",
  "Gadgets",
  "Software Development",
  "Startups",
  "--",
  "Data Science",
  "Cloud Computing",
  "Blockchain",
  "Cryptocurrency",
  "Mobile Technology",
  "Gaming",
  "VR & AR",
  "Biotech",
  "--",
  "Finance",
  "Stock Market",
  "Global Economy",
  "Banking",
  "Real Estate",
  "Personal Finance",
  "Business Strategy",
  "--",
  "Sports",
  "Football",
  "Cricket",
  "Basketball",
  "Tennis",
  "Olympics",
  "--",
  "Politics",
  "Government Policies",
  "Elections",
  "Geopolitics",
  "--",
  "Science",
  "Space Exploration",
  "Astronomy",
  "Biology",
  "Climate Change",
  "--",
  "Health",
  "Nutrition",
  "Medical Research",
  "Mental Health",
  "--",
  "Lifestyle",
  "Travel",
  "Food & Cooking",
  "Fashion",
  "--",
  "Entertainment",
  "Movies",
  "TV Shows",
  "Streaming",
  "Music",
  "--",
  "Education",
  "Career Development",
  "Jobs & Hiring",
  "--",
  "Automotive",
  "AI Ethics",
  "Innovation",
  "World News",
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

export default function SimplePreferences() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) => {
      const updated = prev.includes(topic)
        ? prev.filter((t) => t !== topic)
        : [...prev, topic];

      setSubmitted(true);
      return updated;
    });
  };

  const toggleRegion = (region: string) => {
    setSelectedRegions((prev) => {
      const updated = prev.includes(region)
        ? prev.filter((r) => r !== region)
        : [...prev, region];

      setSubmitted(true);
      return updated;
    });
  };

  return (
    <div className="grid grid-cols-2">
      <div className="min-h-screen p-6 pt-28 bg-background text-foreground">
        <div className="mx-auto max-w-lg">
          <Card className="border-0 bg-card p-6 shadow-md space-y-6 border-border">
            {/* TOPICS */}
            <div className="space-y-2">
              <h2 className="font-semibold text-lg text-card-foreground">
                Select Topics
              </h2>
              <p className="text-xs text-muted-foreground">Choose any</p>

              <div className="flex flex-wrap gap-2">
                {TOPICS.map((topic, idx) =>
                  topic === "--" ? (
                    <Separator
                      key={`region-sep-${idx}`}
                      className="my-2 w-full"
                    />
                  ) : (
                    <Badge
                      key={topic}
                      variant={
                        selectedTopics.includes(topic) ? "default" : "outline"
                      }
                      className={`cursor-pointer transition-all ${
                        selectedTopics.includes(topic)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border text-card-foreground hover:border-primary"
                      } text-xs`}
                      onClick={() => toggleTopic(topic)}
                    >
                      {topic}
                    </Badge>
                  )
                )}
              </div>
            </div>

            {/* <Separator /> */}

            {/* REGIONS */}
            <div className="space-y-2">
              <h2 className="font-semibold text-lg text-card-foreground">
                Select Regions
              </h2>
              <p className="text-xs text-muted-foreground">Choose any</p>

              <div className="flex flex-wrap gap-2">
                {REGIONS.map((region, idx) =>
                  region === "--" ? (
                    <Separator
                      key={`region-sep-${idx}`}
                      className="my-2 w-full"
                    />
                  ) : (
                    <Badge
                      key={region}
                      variant={
                        selectedRegions.includes(region) ? "default" : "outline"
                      }
                      className={`cursor-pointer transition-all ${
                        selectedRegions.includes(region)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border text-card-foreground hover:border-primary"
                      } text-xs`}
                      onClick={() => toggleRegion(region)}
                    >
                      {region}
                    </Badge>
                  )
                )}
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <div className="space-y-2">
              <Button
                variant="outline"
                className="w-full border-border text-card-foreground hover:bg-muted"
                onClick={() => {
                  setSelectedTopics([]);
                  setSelectedRegions([]);
                  setSubmitted(false);
                }}
              >
                Clear All
              </Button>
            </div>
          </Card>
        </div>
      </div>
      <ScrollArea className="h-screen pt-28 z-0">
        {submitted && (
          <LabNews
            topics={[...selectedRegions, ...selectedTopics]}
            key={[...selectedRegions, ...selectedTopics].toString()}
          />
        )}
      </ScrollArea>
    </div>
  );
}
