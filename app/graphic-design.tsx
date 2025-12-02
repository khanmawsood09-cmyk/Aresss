'use client'

import dynamic from "next/dynamic";
import { ThreeDCardExample } from "./snippets/3d-card-snippet";
const EvervaultCardSnippet = dynamic(() => import("./snippets/evervault-card-snippet").then(mod => ({ default: mod.EvervaultCardSnippet })), { ssr: false });

const GraphicDesign = () => {
    return ( <div>
       <div className=" p-4   mx-auto relative z-10  w-full pt-20 md:pt-32">
      <div className="text-4xl md:pb-8 md:text-7xl text-center bg-clip-text text-transparent bg-gradient-to-b from-purple-500 to-sky-200 bg-opacity-50">
        Interview & Proxy Support <br />
      </div>

      <p className="mt-4 text-lg font-normal  text-neutral-300 max-w-xl text-center mx-auto">
        Our senior technical experts (9 to 17+ years of experience) confidently handle proxy and technical interviews in almost all technologies and timezones, ensuring 90–100% interview cracking support with fluent English communication.
      </p>
      <p className="mt-4 text-base font-normal  text-neutral-300 max-w-2xl text-center mx-auto">
        We collaborate with companies and professionals worldwide to conduct interviews, support assessments, and close technical requirements efficiently, with free demo and training options available through Solution Enterprise.
      </p>
      <div className="items-center md:flex justify-center md:mx-auto md:space-x-10">
      <div className="px-10 md:px-0 animate-fade-in">
           <ThreeDCardExample />
            </div>

            <div className="px-10 md:px-0 animate-fade-in">
           <EvervaultCardSnippet />
            </div>

      </div>

        </div>
    </div>  );
}
 
export default GraphicDesign;