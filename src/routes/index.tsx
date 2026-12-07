import { createFileRoute } from "@tanstack/react-router";
import { LanguageProvider } from "@/components/site/Language";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Partners from "@/components/site/Partners";
import Services from "@/components/site/Services";
import PreviousWorks from "@/components/site/PreviousWorks";
import WhyUs from "@/components/site/WhyUs";
import TeamMembers from "@/components/site/TeamMembers";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import AnimatedMain from "@/components/site/AnimatedMain";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CodifyTech — Digital Solutions & Professional Trainings" },
      {
        name: "description",
        content:
          "Purposeful websites, software, digital growth and hands-on professional trainings. Meet CodifyTech at New Buspark, Nepalgunj.",
      },
      { property: "og:title", content: "CodifyTech — Digital Solutions & Professional Trainings" },
      {
        property: "og:description",
        content:
          "Decode your tech problem into solutions. Software, digital growth and professional trainings from Nepalgunj, Nepal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return (
    <LanguageProvider>
      <Navbar />
      <AnimatedMain>
        <Hero />
        <Partners />
        <Services />
        <PreviousWorks />
        <WhyUs />
        <TeamMembers />
        <Contact />
      </AnimatedMain>
      <Footer />
    </LanguageProvider>
  );
}
