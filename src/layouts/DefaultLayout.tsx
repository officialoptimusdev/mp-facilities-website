"use client";

import React, { type ReactNode } from "react";
import Navbar from "@src/components/Navbar";
import Footer from "@src/components/Footer";

export default function DefaultLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#ECEFF3] text-[#21252f] pb-20 lg:pb-0 selection:bg-[#0f57fb] selection:text-white">
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}
