import React from "react";
import { CyberpunkBeastCard } from "../../components/common/Card";
import { GGNavbar } from "../../components/layouts/Navbar";
import RigShowcase from "./Hero";
import Badge from "../../components/common/Badge";
import CyberDeckCategories from "./Categories";
import HeroSection from "./Top";
import BeltMarquee from "./Belt";
import GGStoreFooter from "./Footer";
import WhyGGStore from "./WhyGG";

function Home() {
  return (
    <section className="home w-full min-w-0 space-y-10  ">
      <GGNavbar />
      <div className="grid w-full min-w-0 grid-cols-1 items-center gap-10 text-white md:gap-12 lg:grid-cols-2 xl:gap-8 max-w-450 mx-auto px-4">
        <div className="min-w-0 ">
          <HeroSection />
        </div>
        <div className="min-w-0">
          <RigShowcase />
        </div>
      </div>
      <BeltMarquee />
      <section className="max-w-460 mx-auto px-4 sm:px-6">
        <CyberDeckCategories />
      </section>

      <article className="mx-auto grid w-full max-w-450 grid-cols-2 gap-3 p-4 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
        <CyberpunkBeastCard />
        <CyberpunkBeastCard />
        <CyberpunkBeastCard />
        <CyberpunkBeastCard />
        <CyberpunkBeastCard />
      </article>
      <WhyGGStore />
      <GGStoreFooter />
    </section>
  );
}

export default Home;
