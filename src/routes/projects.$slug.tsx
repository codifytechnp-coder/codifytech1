import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject } from "@/lib/site-content";
import { LanguageProvider, useLanguage } from "@/components/site/Language";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { ProjectPreview } from "@/components/site/ProjectPreview";
import { Button } from "@/components/ui/button";
import AnimatedMain from "@/components/site/AnimatedMain";
export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Project"} — CodifyTech` },
      { name: "description", content: loaderData?.description ?? "Explore a CodifyTech project." },
      { property: "og:title", content: `${loaderData?.name ?? "Project"} — CodifyTech` },
      {
        property: "og:description",
        content: loaderData?.description ?? "Explore a CodifyTech project.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <LanguageProvider>
      <ProjectPage />
    </LanguageProvider>
  ),
});
function ProjectPage() {
  const p = Route.useLoaderData();
  const { t } = useLanguage();
  return (
    <>
      <Navbar />
      <AnimatedMain key={p.slug} className="container project-page">
        <a className="text-action" href="/#work">
          <ArrowLeft size={16} />
          {t("Back to previous works", "अघिल्ला कामहरूमा फर्कनुहोस्")}
        </a>
        <div className="eyebrow">{t("CONCEPT PROJECT", "नमुना परियोजना")}</div>
        <h1>{p.name}</h1>
        <p>{t(p.description, p.npDescription)}</p>
        <span className="project-category">{t(p.category, p.npCategory)}</span>
        <ProjectPreview kind={p.kind} />
        <div className="project-page-bottom">
          <p>
            {t(
              "An illustrative project concept. Final project details and links will be added here.",
              "यो नमुना परियोजना हो। वास्तविक परियोजनाको विवरण र लिङ्क यहाँ थपिनेछ।",
            )}
          </p>
          <Button asChild variant="hero" size="lg">
            <a href={p.url || "/#contact"}>
              {t("Create something like this", "यस्तै अनुभव बनाऔँ")}
              <ArrowUpRight />
            </a>
          </Button>
        </div>
      </AnimatedMain>
      <Footer />
    </>
  );
}
