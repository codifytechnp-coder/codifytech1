import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/site-content";
import { useLanguage } from "./Language";
import { ProjectPreview } from "./ProjectPreview";
export default function PreviousWorks() {
  const { t } = useLanguage();
  return (
    <section id="work" className="work-section">
      <div className="container section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">03 / {t("PREVIOUS WORKS", "अघिल्ला कामहरू")}</div>
            <h2>
              {t("A few things we’ve", "हामीले बनाएका")}
              <br />
              {t("brought to life.", "केही अनुभवहरू।")}
            </h2>
          </div>
          <p>
            {t(
              "Thoughtful design. Solid engineering. A glimpse of the experiences we love creating.",
              "सोचपूर्ण डिजाइन र बलियो निर्माण। हामीले सिर्जना गर्ने अनुभवको एक झलक।",
            )}
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((p) => (
            <Link
              to="/projects/$slug"
              params={{ slug: p.slug }}
              key={p.slug}
              className="project-item tactile"
            >
              <ProjectPreview kind={p.kind} />
              <div className="project-title">
                <h3>{p.name}</h3>
                <ArrowUpRight size={20} />
              </div>
              <p>{t(p.category, p.npCategory)}</p>
            </Link>
          ))}
        </div>
        <div className="work-bottom">
          <span>{t("Selected concept projects", "छनोट गरिएका नमुना परियोजना")}</span>
          <a href="#contact">
            {t("Your project could be next", "अब तपाईंको परियोजना")}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
