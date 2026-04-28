
import Hero from "@/components/sections/Hero";
import ProfileSection from "@/components/sections/ProfileSection";
import AcademicPrograms from "@/components/sections/AcademicPrograms";
import NewsSection from "@/components/sections/NewsSection";
import EventsSection from "@/components/sections/EventsSection";
import AdmissionsSection from "@/components/sections/AdmissionsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      <Hero />
      <ProfileSection />
      <AcademicPrograms />
      <NewsSection />
      <EventsSection />
      <AdmissionsSection />
      <ContactSection />
    </div>
  );
}
