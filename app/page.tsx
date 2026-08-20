import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { Extras } from "@/components/Extras";
import Pricing from "@/components/Pricing";
import FeaturedProjects from "@/components/FeaturedProjects";


export default function Home() {
  return (
    <div> 
      <Navbar />
      <Hero />
      <Services />
      <Extras />
      <Pricing />
      <FeaturedProjects />
    </div>
  );
}
