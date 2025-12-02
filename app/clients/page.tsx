"use client";

import Navbar from "@/components/navbar";
import Brands from "../brands";
import Testimonials from "../testimonials";

const ClientsPage = () => {
  return (
    <div className="w-full bg-black/[0.96] antialiased bg-grid-white/[0.02] min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-10 md:pt-20 pb-16 text-white">
        <h1 className="text-4xl md:text-6xl font-semibold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-300">
          Our Clients &amp; Partners
        </h1>
        <p className="mt-6 text-lg text-neutral-300 text-center max-w-3xl mx-auto">
          Solution Enterprise works with NGOs, manufacturers, technology companies, and creative
          brands worldwide — providing engineering, interview, IT, and marketing support tailored
          to each client.
        </p>

        <div className="mt-10">
          <Brands />
        </div>

        <div className="mt-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-center bg-clip-text text-transparent bg-gradient-to-b from-emerald-200 to-blue-200">
            Client Testimonials
          </h2>
          <p className="mt-3 text-neutral-300 text-center max-w-2xl mx-auto">
            Hear from NGOs, industrial units, IT companies, and business leaders who trust
            Solution Enterprise for engineering, interview, IT, and marketing support.
          </p>
          <Testimonials />
        </div>
      </div>
    </div>
  );
};

export default ClientsPage;





