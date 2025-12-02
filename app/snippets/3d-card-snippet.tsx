"use client";

import Image from "next/image";
import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

export function ThreeDCardExample() {
  return (
    <CardContainer className="inter-var">
      <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
        <CardItem
          translateZ="50"
          className="text-xl font-bold text-neutral-600 dark:text-white"
        >
          We Are Solution Enterprise Company IT solutions
        </CardItem>
        <CardItem translateZ="100" className="w-full mt-4">
          <Image
            src="/logo/logo.svg"
            height="500"
            width="500"
            className="h-60 w-full object-contain rounded-xl group-hover/card:shadow-xl"
            alt="Solution Enterprise Logo"
            priority
          />
        </CardItem>
      </CardBody>
    </CardContainer>
  );
}
