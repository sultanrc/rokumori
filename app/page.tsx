import CollectionsSection from "@/components/collections";
import HeroCarousel from "@/components/hero";
import LookbookSection from "@/components/lookbook";
import PunchlineSection from "@/components/punchline";
import SiteFooter from "@/components/footer";
import SiteHeader from "@/components/navbar";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroCarousel />
        <PunchlineSection />
        <CollectionsSection />
        <LookbookSection />
      </main>
      <SiteFooter />
    </>
  );
}
