'use client'

import { useRef } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/navbar";
import SliderOne from "@/components/ui/slider";
import Link from "next/link";

// Lazy load components below the fold for better performance
const WebsiteDesign = dynamic(() => import("./website-design"), { ssr: true });
const GraphicDesign = dynamic(() => import("./graphic-design"), { ssr: true });
const ShopifyStores = dynamic(() => import("./shopify-stores"), { ssr: true });
const Brands = dynamic(() => import("./brands"), { ssr: true });
const Services = dynamic(() => import("./services"), { ssr: true });
const Testimonials = dynamic(() => import("./testimonials"), { ssr: true });
const FAQS = dynamic(() => import("./faq"), { ssr: true });
const InfiniteMovingCardsDemo = dynamic(() => import("./snippets/infinite-moving-card-snippet").then(mod => ({ default: mod.InfiniteMovingCardsDemo })), { 
  ssr: false,
  loading: () => <div className="pb-40 my-4 h-32" />
});
const Spotlight = dynamic(() => import("@/components/ui/spotlight").then(mod => ({ default: mod.Spotlight })), { 
  ssr: false,
  loading: () => null
});

export default function Home() {
  const websiteDesignRef = useRef<HTMLDivElement>(null);
  const graphicDesignRef = useRef<HTMLDivElement>(null);
  const shopifyStoresRef = useRef<HTMLDivElement>(null);
  const brandsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Navbar />

      <Spotlight className="hidden md:flex md:-top-80 left-80 opacity-30" fill="white" />
      <div className="p-4 mx-auto relative z-10 w-full pt-10 md:pt-20 px-2">
        <div className="flex flex-col items-center gap-6">
          <div className="text-4xl md:text-6xl px-6 text-center  bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to bg-neutral-400 bg-opacity-50">
            Engineering, Interview &amp; Marketing Solutions
          </div>
        </div>
        <p className="mt-4 text-lg font-normal  text-neutral-300 max-w-2xl text-center mx-auto px-4">
          We deliver reliable technical and engineering solutions, guaranteed interview and IT support across all technologies, and marketing services that boost visibility, leads, and business growth.
        </p>

        <Link
          href={"/contact"}
          className="cursor-pointer flex items-center justify-center border rounded-full w-48 p-2 mx-auto my-6 text-white transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-sky-200 hover:border-transparent hover:text-white"
        >
          Book a consultation
        </Link>

        <div className="w-full pt-20">
          <SliderOne />
        </div>
        <div id="about" ref={websiteDesignRef}>
          <WebsiteDesign />
        </div>
        <div id="interview-support" ref={graphicDesignRef}>
          <GraphicDesign />
        </div>
        <div id="job-support" ref={shopifyStoresRef}>
          <ShopifyStores />
        </div>
        <div id="clients" ref={brandsRef}>
          <Brands />
        </div>
        <div id="services" ref={servicesRef}>
        <Services />
        </div>
        <Testimonials />
        <InfiniteMovingCardsDemo />
        <FAQS />
      </div>
    </div>
  );
}
