import NavBar from "@/component/NavBar";
import Blog from "@/component/sections/Blog";
import CTA from "@/component/sections/CTA";
import Clients from "@/component/sections/Clients";
import Community from "@/component/sections/Community";
import ContentBlock from "@/component/sections/ContentBlock";
import Customers from "@/component/sections/Customers";
import Footer from "@/component/sections/Footer";
import Hero from "@/component/sections/Hero";
import Stats from "@/component/sections/Stats";
import homeData from "@/data/home.json";
import type { HomeData } from "@/data/types";

const data = homeData as HomeData;

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <NavBar data={data.navbar} />
      <main className="flex-1">
        <Hero data={data.hero} />
        <Clients data={data.clients} />
        <Community data={data.community} />
        <ContentBlock data={data.pixelgrade} />
        <Stats data={data.stats} />
        <ContentBlock data={data.footerDesign} />
        <Customers data={data.customers} />
        <Blog data={data.blog} />
        <CTA data={data.cta} />
      </main>
      <Footer data={data.footer} />
    </div>
  );
}
