"use client";

import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

export function InfiniteMovingCardsDemo() {
  return (
    <div className="pb-40 rounded-md flex flex-col antialiased my-4 dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
      <InfiniteMovingCards
        items={testimonials}
        direction="right"
        speed="slow"
      />
    </div>
  );
}

const testimonials = [
  {
    quote:
      "Interview support with Solution Enterprise gave me the confidence and guidance I needed to crack multiple high-level technical rounds.",
    name: "Senior Software Engineer",
    title: "Placed via Interview Support",
  },
  {
    quote:
      "Their proxy interview experts handle complex conversations with clients in fluent English and deep technical understanding.",
    name: "Delivery Manager",
    title: "IT Consulting Partner",
  },
  {
    quote:
      "The job and task support services helped our team deliver critical projects on time across different timezones.",
    name: "Project Lead",
    title: "Global Enterprise",
  },
  {
    quote:
      "From resume preparation to profile marketing and training, Solution Enterprise supported my entire career journey.",
    name: "Full Stack Developer",
    title: "International Client Engagement",
  },
  {
    quote:
      "Their certification exam support with 100% passing guarantee made a big difference in achieving my professional goals.",
    name: "Cloud Engineer",
    title: "Certified with Support",
  },
];
