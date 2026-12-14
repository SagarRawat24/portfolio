'use client'

import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Footer from "@/components/footer";
import InteractiveDots from "@/components/interactive-dots";
import Snowfall from "@/components/snowfall";

export default function Home() {
  return (
    <div>
      <Snowfall />
      <Navbar />
      <div className="mx-auto max-w-2xl px-4 pt-5 sm:px-6">
        <InteractiveDots className="h-[100px] w-full overflow-hidden rounded-sm sm:h-[120px]" />
      </div>
      <Hero />
      <Footer/>
    </div>

  );
}
