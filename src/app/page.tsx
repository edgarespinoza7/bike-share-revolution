import Hero from "@/components/story/Hero";
import Timeline from "@/components/story/Timeline";
import Growth from "@/components/story/Growth";
import CitiesChart from "@/components/story/CitiesChart";
import Impacts from "@/components/story/Impacts";
import BikeVsCar from "@/components/story/BikeVsCar";
import Health from "@/components/story/Health";
import SearchCity from "@/components/story/SearchCity";
import ExplorerSection from "@/components/story/ExplorerSection";
import Footer from "@/components/Footer";
import { getBikeNetworks } from "@/lib/api";
import { MapInteractionProvider } from "@/context/MapInteractionContext";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why Cities Ride — CycleMap",
  description:
    "Bike-sharing isn't just a transport option — it's a quiet urban revolution that is good for the planet, for public health, and for cities as places to live.",
};

export default async function StoryPage() {
  const networks = await getBikeNetworks();

  return (
    <MapInteractionProvider>
      <main>
      <Hero />
      <Timeline />
      <Growth />
      <CitiesChart />
      <Impacts />
      <BikeVsCar />
      <Health />
      <SearchCity networks={networks} />
      <ExplorerSection networks={networks} />
      <Footer />
      </main>
    </MapInteractionProvider>
  );
}
