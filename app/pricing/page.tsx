"use client";

import { useState } from "react";

import Link from "next/link";

import { PiCheckCircleFill } from "react-icons/pi";

import Navbar from "@/components/navbar";

const plans = [
  {
    index: 0,
    name: "Interview Support – Basic",
    price: "From US $XXX / Interview",
    features: [
      "Proxy / technical interview support for common tech stacks",
      "Fluent English-speaking senior resources",
      "Guidance before and after interview",
      "Flexible timezones coverage",
    ],
    style:
      " rounded-3xl  py-10 bg-clip-text text-transparent bg-gradient-to-b from-neutral-300 to-neutral-50",
    description:
      "Ideal for individual professionals needing dependable interview support for specific roles or technologies.",
    button: "Contact on WhatsApp",
  },
  {
    index: 1,
    name: "Interview Support – Advanced",
    price: "From US $XXX / Month",
    features: [
      "Ongoing interview & assessment support",
      "Multiple mock interviews and preparation",
      "Job / task support in agreed technologies",
      "Priority scheduling across timezones",
      "Dedicated communication channel",
    ],
    style:
      " rounded-3xl  py-10 bg-clip-text text-transparent bg-gradient-to-b from-neutral-300 to-neutral-50",
    description:
      "Best for professionals and consultants who need continuous support across multiple interview processes and projects.",
    button: "Contact on WhatsApp",
  },
  {
    index: 2,
    name: "Enterprise / Company Support",
    feature: "Contact Us",
    price: "Custom – Let’s Talk!",
    features: [
      "Technical interviews conducted by senior experts",
      "Job / task support for your internal teams",
      "Assessment & certification exam support",
      "Coverage for multiple tech stacks & timezones",
      "Dedicated account coordinator",
      "Flexible engagement model",
    ],
    style:
      " h-full rounded-3xl py-10 flex flex-col  bg-clip-text text-transparent bg-gradient-to-b from-neutral-300 to-neutral-50  ",
    description:
      "Perfect for organizations and startups that need a reliable partner to run technical interviews and support their teams globally.",
    button: "Contact Us",
  },
];

const Pricing = () => {
  return ( 
    <div className="w-full  md:items-center md:justify-center
     bg-black/[0.96] antialiased 
     bg-grid-white/[0.02] relative overflow-hidden">

<Navbar />

<div className="flex items-center justify-center flex-col   ">
          <div className="text-5xl pb-10 md:pb-20 text-slate-300 px-6 text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-500 bg-opacity-50">
            Flexible Plans <br /> For Interview & Tech Support
          </div>
          <div className="grid md:grid-cols-3 gap-6 px-6 md:w-4/5 2xl:w-3/4 cursor-pointer pb-20  items-start ">
            {plans.map((plan, index) => (
              <div
                key={plan.name}
                className="h-full flex flex-col justify-between border rounded-3xl px-6  "
              >
                <div className={plan.style}>
                  <div className="text-4xl flex  items-center font-medium">
                    {plan.name}
                    {/* render feature tag only for enterprise tab*/}
                    {plan.feature === "Contact Us" && (
                      <div className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full ml-4 items-center ">
                        Contact Us
                      </div>
                    )}
                  </div>
                  <div className="text-3xl pt-6 ">{plan.price}</div>
                  <div className="py-6">{plan.description}</div>

                  <ul>
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-lg  py-2 flex space-x-2 items-center"
                      >
                        {/* render checkmark only for enterprise tab*/}
                        {plan.feature === "Contact Us" ? (
                          <PiCheckCircleFill className="text-blue-400 mr-2 text-xl" />
                        ) : (
                          <PiCheckCircleFill className="text-green-600 mr-2 text-xl" />
                        )}

                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  {index === 0 && (
                    <Link
                      href="https://wa.me/917802070041"
                      className="rounded-3xl my-4  py-2 text-white w-full mx-auto items-center flex justify-center bg-gradient-to-r from-emerald-500 to-blue-300"
                    >
                      Contact on WhatsApp
                    </Link>
                  )}
                    {index === 1 && (
                      <Link
                        href="https://wa.me/917802070041"  
                        className="rounded-3xl my-4  py-2 text-white w-full mx-auto items-center flex justify-center bg-gradient-to-r from-emerald-500 to-blue-300" 
                      >
                        Contact on WhatsApp
                        </Link>
                    )}
                    {index === 2 && (

                          <Link
                          href="/contact"
                          className="rounded-3xl my-4  py-2 text-white w-full mx-auto items-center flex justify-center bg-gradient-to-r from-purple-500 to-blue-300"
                        >
                          Contact Us
                        </Link>
                    )}  
                </div>
              </div>
            ))}
          </div>
        </div>

  </div>
  )
};

export default Pricing;
