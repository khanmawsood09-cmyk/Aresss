"use client";

import Link from "next/link";

const testimonials = [
  {
    quote:
      "Working with Solution Enterprise was an outstanding experience for our organization. Their customized digital solutions improved our outreach and efficiency, and their support continued even after launch.",
    name: "Sandeep Jain",
    role: "General Manager, Mission Fatima",
    link: {
      label: "www.missionfatima.org",
      href: "https://www.missionfatima.org",
    },
  },
  {
    quote:
      "They delivered deep technical consulting for our industrial utilities, optimizing HVAC systems and reducing energy costs across our textile operations.",
    name: "Venus Denim",
    role: "Manufacturing & Utilities",
    contact: "admin@venusdenim.co",
  },
  {
    quote:
      "Their IT services are outstanding. 24/7 support, fast resolutions, and seamless upgrades have kept our systems running smoothly.",
    name: "Hacknotech",
    role: "Technology & IT Services",
    link: {
      label: "www.hacknotech.com",
      href: "https://www.hacknotech.com",
    },
  },
  {
    quote:
      "Their digital marketing strategy boosted our online presence and lead generation, while their business development playbook unlocked 30% revenue growth.",
    name: "Abhay Benarji",
    role: "Managing Director, Index Industries",
    contact: "bhaiandbhaiindustries@gmail.com",
    link: {
      label: "www.indexindustries.com",
      href: "https://www.indexindustries.com",
    },
  },
];

const Testimonials = () => {
  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <div className="text-center space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">
          Testimonials
        </p>
        <h2 className="text-4xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-emerald-200 to-blue-200">
          Trusted by Global Partners
        </h2>
        <p className="text-neutral-300 max-w-3xl mx-auto">
          NGOs, manufacturers, technology teams, and business leaders rely on Solution
          Enterprise for dependable interview support, technical consulting, and growth-focused digital services.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.name}
            className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 backdrop-blur"
          >
            <p className="text-lg text-neutral-100 leading-relaxed mb-6">
              “{testimonial.quote}”
            </p>
            <div className="text-sm text-neutral-300 space-y-1">
              <p className="font-semibold text-white">{testimonial.name}</p>
              <p>{testimonial.role}</p>
              {testimonial.contact && (
                <p>
                  <a
                    href={`mailto:${testimonial.contact}`}
                    className="underline text-emerald-300"
                  >
                    {testimonial.contact}
                  </a>
                </p>
              )}
              {testimonial.link && (
                <p>
                  <Link
                    href={testimonial.link.href}
                    className="underline text-emerald-300"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {testimonial.link.label}
                  </Link>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;










