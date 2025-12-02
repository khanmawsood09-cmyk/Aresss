"use client";

import Slider from "react-slick";
import Image from "next/image";
import { useState, useEffect } from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SliderOne = () => {
  const [mounted, setMounted] = useState(false);
  const [slidesToShow, setSlidesToShow] = useState(3);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSlidesToShow(3);
      } else if (window.innerWidth >= 768) {
        setSlidesToShow(1.67);
      } else {
        setSlidesToShow(1);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const settings = {
    arrows: false,
    infinite: true,
    slidesToShow: slidesToShow,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    cssEase: "ease-in-out",
    className: "w-full mx-auto cursor-pointer center-mode",
  };

  if (!mounted) {
    return (
      <div className="w-full h-64 flex items-center justify-center">
        <div className="text-neutral-400">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <Slider {...settings}>
        <>
          <div className="rounded-md px-2 md:p-10 flex items-center justify-center">
            <Image
              src="/logo/102578705.png"
              alt="Solution Enterprise"
              width={480}
              height={480}
              className="rounded-2xl object-contain bg-black"
              loading="lazy"
            />
          </div>
        </>

        <>
          <div className="rounded-md px-2 md:p-10">
            <Image
              src="/images/image-business.jpeg"
              alt="Technical & engineering services"
              width={500}
              height={500}
              className="rounded-2xl"
              loading="lazy"
            />
          </div>
        </>

        <>
          <div className="rounded-md px-2 md:p-10">
            <Image
              src="/images/sales.webp"
              alt="Marketing and business growth"
              width={500}
              height={500}
              className="rounded-2xl"
              loading="lazy"
            />
          </div>
        </>
      </Slider>
    </div>
  );
};

export default SliderOne;
