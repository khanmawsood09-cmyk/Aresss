
import { Analytics } from '@vercel/analytics/react';

import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const font = Poppins(
  { subsets: ["latin"],
    weight: '400'
}
  );

export const metadata: Metadata = {
  title: "Solution Enterprise – Interview & Technical Support",
  description: "Proxy and technical interviews, job and task support, certification exam support, and IT services by Solution Enterprise with fluent English-speaking experts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body 
        suppressHydrationWarning={true}
        className={font.className}
      >
        <Analytics />
        <div className="min-h-screen flex flex-col">
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t border-neutral-800 bg-black text-neutral-400 text-sm">
            <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-6">
              <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-neutral-900 flex items-center justify-center border border-neutral-700">
                    <span className="text-xs font-semibold text-neutral-100">SE</span>
                  </div>
                  <div className="space-y-1 text-center md:text-left">
                    <p className="text-neutral-100 font-semibold text-base">
                      Solution Enterprise
                    </p>
                    <p className="text-xs md:text-sm text-neutral-400">
                      Technical &amp; Engineering · Interview &amp; IT Support · Marketing Services
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto justify-center md:justify-end text-xs md:text-sm">
                  <div className="space-y-1 text-center sm:text-left">
                    <p className="text-neutral-300 font-medium">Contact</p>
                    <p>
                      Website:{" "}
                      <a href="https://solutionenterprise.co" className="underline">
                        solutionenterprise.co
                      </a>
                    </p>
                    <p>
                      WhatsApp:{" "}
                      <a href="https://wa.me/917802070041" className="underline">
                        +91 78020 70041
                      </a>
                    </p>
                    <p>
                      Email:{" "}
                      <a href="mailto:admin@solutionenterprise.in" className="underline">
                        admin@solutionenterprise.in
                      </a>
                    </p>
                  </div>

                  <div className="space-y-1 text-center sm:text-left">
                    <p className="text-neutral-300 font-medium">Locations</p>
                    <p>Ahmedabad, Gujarat – India</p>
                    <p>Hyderabad, Telangana – India</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-neutral-800 pt-4 text-center text-[11px] md:text-xs text-neutral-500">
                © {new Date().getFullYear()} Solution Enterprise. All rights reserved.
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
