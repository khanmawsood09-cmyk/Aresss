"use client";

import Navbar from "@/components/navbar";

const services = [
  {
    title: "Marketing Services",
    description:
      "From branding to digital marketing, our Marketing Services help your business grow by engaging the right audience through strategy and creativity. We offer tailored solutions using SEO, social media, content, and design to boost visibility and drive real results.",
  },
  {
    title: "IT Support",
    description:
      "Solution Enterprise offers Interview Support with highly qualified and experienced professionals across all technologies, with a guaranteed success rate. We also provide support for tasks, projects, software customization, and web development across all technologies.",
  },
  {
    title: "Technical & Engineering Services",
    description:
      "We deliver reliable technical and engineering solutions, including manpower supply, HVAC consulting, electrical maintenance, industrial mechanical services, and facility management.",
  },
  {
    title: "Health & Mediation Support",
    description:
      "We provide compassionate health and mediation support services, promoting well-being and resolving conflicts with care, confidentiality, and professionalism.",
  },
  {
    title: "Music Studio Services",
    description:
      "Our platform offers professional Music Studio Services, providing top-quality equipment and sound engineering to bring your creative projects to life — professionally.",
  },
];

const ServicesPage = () => {
  return (
    <div className="w-full bg-black/[0.96] antialiased bg-grid-white/[0.02] min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-10 md:pt-20 pb-16 text-white">
        <h1 className="text-4xl md:text-6xl font-semibold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-300">
          Our Services
        </h1>
        <p className="mt-6 text-lg text-neutral-300 text-center max-w-3xl mx-auto">
          Explore how Solution Enterprise supports your growth through Marketing, IT Support,
          Technical &amp; Engineering, Health &amp; Mediation, and Music Studio services.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="border border-white/10 rounded-2xl p-6 bg-gradient-to-b from-white/5 to-transparent"
            >
              <h2 className="text-xl md:text-2xl font-semibold mb-3 text-white">
                {service.title}
              </h2>
              <p className="text-sm md:text-base text-neutral-200 mb-4">
                {service.description}
              </p>
              <button className="text-sm px-4 py-2 rounded-full border border-emerald-400 text-emerald-300 hover:bg-emerald-400/10 transition-colors">
                Read More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;










