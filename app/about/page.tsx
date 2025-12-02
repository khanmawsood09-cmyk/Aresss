"use client";

import Navbar from "@/components/navbar";
import WebsiteDesign from "../website-design";
import Testimonials from "../testimonials";

const AboutPage = () => {
  return (
    <div className="w-full bg-black/[0.96] antialiased bg-grid-white/[0.02] min-h-screen">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 pt-10 md:pt-20 pb-16 text-white">
        <h1 className="text-4xl md:text-6xl font-semibold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-300">
          About Solution Enterprise
        </h1>
        <p className="mt-6 text-lg text-neutral-300 text-center max-w-3xl mx-auto">
          Solution Enterprise is a global services partner providing Technical &amp; Engineering
          Services, Interview &amp; IT Support, and Marketing Services. We help organizations and
          professionals grow by solving real operational, technical, and visibility challenges.
        </p>

        <div className="mt-12">
          <WebsiteDesign />
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3 text-sm text-neutral-300">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <h2 className="text-lg font-semibold text-white mb-2">Technical &amp; Engineering</h2>
            <p>
              From manpower supply and HVAC consulting to electrical and mechanical maintenance,
              we support plants, facilities, and industrial operations with dependable engineering
              services.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <h2 className="text-lg font-semibold text-white mb-2">Interview &amp; IT Support</h2>
            <p>
              Our experts provide interview support, task and project assistance, and software and
              web development across all technologies, helping clients deliver confidently.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <h2 className="text-lg font-semibold text-white mb-2">Marketing &amp; Growth</h2>
            <p>
              With branding, SEO, content, and digital campaigns, we position your business in
              front of the right audience and turn attention into leads and long-term growth.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Testimonials />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;










