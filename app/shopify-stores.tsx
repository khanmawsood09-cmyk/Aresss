"use client";

import Image from "next/image";

const stores = [
  {
    image: "/images/shop-2.jpeg",
    quote:
      "Their proxy interview experts with 10+ years of experience guided us through complex assessments and ensured smooth communication with clients.",
    name: "Founder, IT Consulting Firm",
  },
  {
    image: "/images/s-2.webp",
    quote:
      "From interview support to ongoing job and task support, their team has been a reliable partner across timezones.",
    name: "Senior Consultant, Global Enterprise",
  },
];

const ShopifyStores = () => {
  return (
    <section
      className=" mt-10 md:py-10 bg-[#f6f5f4] w-full
    rounded-3xl
  
  "
    >
      <div className=" p-4   mx-auto relative z-10  w-full ">
        <div className="text-4xl py-10 md:pb-8 md:text-7xl text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 to-neutral-500 bg-opacity-50">
          Technical &amp; Engineering Services <br />
        </div>

        <p className="mt-4 text-lg font-normal  text-neutral-800 max-w-2xl text-center mx-auto">
          We deliver reliable technical and engineering solutions, including manpower supply, HVAC consulting, electrical maintenance, industrial mechanical services, and facility management — with on-ground support centres in Ahmedabad (Gujarat) and Hyderabad.
        </p>
        <div className="md:flex items-center justify-center  px-10 ">
          {stores.map((store, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center mt-10 md:w-2/3 mx-auto"
            >
              <div className="flex flex-col items-center justify-center ">
                <Image
                  src={store.image}
                  alt="shopify store"
                  width={400}
                  height={400}
                  className="rounded-lg mx-auto"
                  loading="lazy"
                />
                <p className="text-neutral-800 font-bold text-lg mt-4 text-center ">
                  &quot;{store.quote}&quot;
                </p>
                <p className="text-neutral-800 font-bold text-lg mt-4">
                  {" "}
                  - {store.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopifyStores;
