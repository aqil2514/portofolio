import { ParticleContainer } from "../layouts/containers/ParticlesContainer";
import { HomeHero } from "@/featured/Home/sorotan/HomeHero";
import { RetailkuSpotlight } from "@/featured/Home/sorotan/RetailkuSpotlight";
import { OtherProjects } from "@/featured/Home/sorotan/OtherProjects";
import { Principles } from "@/featured/Home/sorotan/Principles";
import { McpAndContact } from "@/featured/Home/sorotan/McpAndContact";

/**
 * Home model "Sorotan": nama di tengah, lalu Retailku disorot besar,
 * proyek lain (kartu yang sama dengan katalog), prinsip, MCP dan kontak.
 */
export default function HomeTemplate() {
  return (
    <div className="relative overflow-x-clip text-white">
      <ParticleContainer />
      <HomeHero />
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pb-24 sm:px-6 lg:px-10">
        <RetailkuSpotlight />
        <OtherProjects />
        <Principles />
        <McpAndContact />
      </div>
    </div>
  );
}
