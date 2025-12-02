'use client';

import Image from "next/image";

const WebsiteDesign = () => {
  return (
    <section className="text-white py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-5xl lg:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-purple-500 to-sky-200 leading-tight">
            Why Trust <br /> Solution Enterprise?
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="w-full md:w-1/2 flex justify-center">
            <Image
              src="/images/image-business.jpeg"
              alt="Engineering, interview and marketing collaboration"
              width={520}
              height={360}
              className="w-full max-w-md rounded-2xl object-cover"
              priority
            />
          </div>

          <div className="w-full md:w-1/2 space-y-4 md:space-y-5 text-center md:text-left">
            <p className="text-base md:text-lg text-neutral-300">
              We are a team of experienced professionals combining engineering, IT, and marketing
              expertise to support your business end to end.
            </p>
            <p className="text-sm md:text-base text-neutral-300 leading-relaxed">
              Our <span className="font-semibold text-white">Technical &amp; Engineering Services</span> keep your
              operations running reliably with manpower supply, HVAC consulting, electrical
              maintenance, industrial mechanical services, and facility management.
            </p>
            <p className="text-sm md:text-base text-neutral-300 leading-relaxed">
              Our <span className="font-semibold text-white">Interview &amp; IT Support</span> helps you deliver and
              hire with confidence across all technologies through interview support, task and
              project help, software customization, and web development.
            </p>
            <p className="text-sm md:text-base text-neutral-300 leading-relaxed">
              Our <span className="font-semibold text-white">Marketing Services</span> use SEO, social media,
              content, and design to boost visibility, generate leads, and drive measurable
              business growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebsiteDesign;