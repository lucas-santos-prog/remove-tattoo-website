import ServicesBannerSection from "@/components/layout/sections/ServicesBannerSection";
import ServicesCTASection from "@/components/layout/sections/ServicesCTASection";
import ServicesFAQSection from "@/components/layout/sections/ServicesFAQSection";
import ServicesGridSection from "@/components/layout/sections/ServicesGridSection";
import ServicesProcessSection from "@/components/layout/sections/ServicesProcessSection";

export default function ServicesPage() {
  return (
    <>
      <ServicesBannerSection />
      <ServicesGridSection />
      <ServicesProcessSection />
      <ServicesFAQSection />
      <ServicesCTASection />
    </>
  )
}
