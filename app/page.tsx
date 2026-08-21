import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Extras } from "@/components/Extras";
import Pricing from "@/components/Pricing";
import FeaturedProjects from "@/components/FeaturedProjects";
import Testimonials from "@/components/Testimonials";
import Partners from "@/components/Partners";
import FeaturedBlog from "@/components/FeaturedBlog";



export default function Home() {
  return (
    <div> 
      <Hero />
      <Services />
      <Extras />
      <Pricing />
      <FeaturedProjects />
      <Testimonials />
      <Partners />
      <FeaturedBlog />
    </div>
  );
}
